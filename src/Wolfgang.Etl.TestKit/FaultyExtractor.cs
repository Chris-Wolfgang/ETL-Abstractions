using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.Runtime.CompilerServices;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions;

namespace Wolfgang.Etl.TestKit;

/// <summary>
/// An in-memory extractor for testing error-handling paths. It yields items from an
/// <see cref="IEnumerable{T}"/> like a normal extractor, but can be configured to inject
/// deterministic faults — throwing at a given item, throwing after completion, or
/// duplicating an item — so consumers can exercise mid-stream failure, finalization
/// failure, and de-duplication logic without hand-rolling broken fakes.
/// </summary>
/// <typeparam name="T">The type of item to extract.</typeparam>
/// <remarks>
/// <para>
/// Faults are configured through the fluent <see cref="ThrowAt"/>,
/// <see cref="ThrowAfterCompletion"/>, and <see cref="DuplicateAt"/> methods, each of
/// which returns the same instance so calls can be chained. Multiple faults stack on a
/// single instance — for example <c>ThrowAt(50, ex)</c> and <c>DuplicateAt(10)</c> both
/// take effect in the same run.
/// </para>
/// <para>
/// Fault indices are zero-based and refer to the position in the emitted (post-skip)
/// sequence. A configured fault fires <em>instead of</em> the item: the failing item is not
/// yielded and is not counted in <c>CurrentItemCount</c>, whether the run then aborts or the
/// item is skipped by an error policy. When a
/// <see cref="ThrowAt"/> and a <see cref="DuplicateAt"/> are configured for the same index,
/// the throw takes precedence and the duplicate is not emitted. Calling <see cref="ThrowAt"/>
/// twice for the same index replaces the earlier exception (last-wins).
/// </para>
/// </remarks>
/// <example>
/// <code>
/// var items     = new List&lt;int&gt; { 1, 2, 3, 4, 5 };
/// var extractor = new FaultyExtractor&lt;int&gt;(items)
///     .ThrowAt(index: 3, new System.IO.IOException("disk read failure"))
///     .DuplicateAt(index: 1);
///
/// // Enumerates 1, 2, 2 (duplicate), 3, then throws IOException reaching index 3.
/// await foreach (var item in extractor.ExtractAsync()) { /* ... */ }
/// </code>
/// </example>
public class FaultyExtractor<T> : ExtractorBase<T, Report>
    where T : notnull
{
    // ------------------------------------------------------------------
    // Fields
    // ------------------------------------------------------------------

    private readonly IEnumerable<T> _items;
    private readonly Dictionary<int, Exception> _throwAt = new Dictionary<int, Exception>();
    private readonly HashSet<int> _duplicateAt = new HashSet<int>();
    private Exception? _throwAfterCompletion;
    private Func<ItemErrorContext, ItemErrorAction>? _onItemErrorPolicy;
    private ConcurrentQueue<ItemErrorContext> _capturedErrors = new ConcurrentQueue<ItemErrorContext>();
    private readonly IProgressTimer? _progressTimer;
    private bool _progressTimerWired;
    private Action? _elapsedHandler;

    // Taken by the tick-handler wiring and by Dispose, so a run that builds its progress timer
    // while the double is being disposed either wires before Dispose unsubscribes or sees the
    // flag Dispose sets; never subscribes after Dispose has returned (#1458).
    private readonly object _timerWiringGate = new();
    private IProgress<Report>? _currentProgress;



    // ------------------------------------------------------------------
    // Constructors
    // ------------------------------------------------------------------

    /// <summary>
    /// Initializes a new <see cref="FaultyExtractor{T}"/> that yields items from the
    /// specified <see cref="IEnumerable{T}"/>.
    /// </summary>
    /// <param name="items">
    /// The sequence of items to extract. The enumerable is evaluated on each extraction
    /// run, so the same extractor instance can be reused.
    /// </param>
    /// <exception cref="ArgumentNullException">
    /// <paramref name="items"/> is <see langword="null"/>.
    /// </exception>
    public FaultyExtractor(IEnumerable<T> items) : this(items, options: null)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="FaultyExtractor{T}"/> as <see cref="FaultyExtractor{T}(IEnumerable{T})"/> does, with the
    /// base-stage configuration (<c>ReportingInterval</c>, <c>MaximumItemCount</c>, <c>SkipItemCount</c>,
    /// <c>ErrorPolicy</c>) taken from <paramref name="options"/> (ADR-0009).
    /// </summary>
    /// <param name="items">
    /// The sequence of items to extract. The enumerable is evaluated on each extraction
    /// run, so the same extractor instance can be reused.
    /// </param>
    /// <param name="options">The base-stage configuration; <see langword="null"/> keeps the defaults.</param>
    public FaultyExtractor(IEnumerable<T> items, ExtractorOptions? options) : base(options)
    {
        _items = items ?? throw new ArgumentNullException(nameof(items));
    }



    /// <summary>
    /// Initializes a new <see cref="FaultyExtractor{T}"/> that yields items from the
    /// specified <see cref="IEnumerable{T}"/> and uses the supplied
    /// <see cref="IProgressTimer"/> to drive progress callbacks.
    /// </summary>
    /// <param name="items">The sequence of items to extract.</param>
    /// <param name="timer">
    /// The timer used to drive progress callbacks. Inject a
    /// <c>ManualProgressTimer</c> in tests to fire callbacks on demand.
    /// </param>
    /// <exception cref="ArgumentNullException">
    /// <paramref name="items"/> or <paramref name="timer"/> is <see langword="null"/>.
    /// </exception>
    protected FaultyExtractor(IEnumerable<T> items, IProgressTimer timer) : this(items, timer, options: null)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="FaultyExtractor{T}"/> as <see cref="FaultyExtractor{T}(IEnumerable{T}, IProgressTimer)"/> does, with the
    /// base-stage configuration (<c>ReportingInterval</c>, <c>MaximumItemCount</c>, <c>SkipItemCount</c>,
    /// <c>ErrorPolicy</c>) taken from <paramref name="options"/> (ADR-0009).
    /// </summary>
    /// <param name="items">The sequence of items to extract.</param>
    /// <param name="timer">
    /// The timer used to drive progress callbacks. Inject a
    /// <c>ManualProgressTimer</c> in tests to fire callbacks on demand.
    /// </param>
    /// <param name="options">The base-stage configuration; <see langword="null"/> keeps the defaults.</param>
    protected FaultyExtractor(IEnumerable<T> items, IProgressTimer timer, ExtractorOptions? options) : base(options)
    {
        _items         = items ?? throw new ArgumentNullException(nameof(items));
        _progressTimer = timer ?? throw new ArgumentNullException(nameof(timer));
    }



    // ------------------------------------------------------------------
    // Fluent fault configuration
    // ------------------------------------------------------------------

    /// <summary>
    /// Configures the extractor to throw <paramref name="exception"/> when it reaches the
    /// item at the specified zero-based <paramref name="index"/> in the emitted sequence.
    /// The
    /// failing item is not yielded and is not counted: <c>CurrentItemCount</c> stays at the number of
    /// items yielded before it, the same count whether the run aborts by default or through an
    /// error policy that returns <see cref="ItemErrorAction.Abort"/>.
    /// </summary>
    /// <param name="index">The zero-based index of the item to fail on.</param>
    /// <param name="exception">The exception to throw.</param>
    /// <returns>The same <see cref="FaultyExtractor{T}"/> instance, to allow chaining.</returns>
    /// <exception cref="ArgumentOutOfRangeException">
    /// <paramref name="index"/> is negative.
    /// </exception>
    /// <exception cref="ArgumentNullException">
    /// <paramref name="exception"/> is <see langword="null"/>.
    /// </exception>
    /// <example>
    /// <code>
    /// var extractor = new FaultyExtractor&lt;int&gt;(items)
    ///     .ThrowAt(50, new System.IO.IOException("disk read failure"));
    /// </code>
    /// </example>
    public FaultyExtractor<T> ThrowAt(int index, Exception exception)
    {
        if (index < 0)
        {
            throw new ArgumentOutOfRangeException(nameof(index));
        }

        _throwAt[index] = exception ?? throw new ArgumentNullException(nameof(exception));

        return this;
    }



    /// <summary>
    /// Configures the extractor to throw <paramref name="exception"/> after all items have
    /// been yielded successfully, simulating a cleanup or finalization failure.
    /// </summary>
    /// <remarks>
    /// A run that stops because <c>MaximumItemCount</c> was reached has completed too, so the
    /// exception is thrown in that case as well.
    /// </remarks>
    /// <param name="exception">The exception to throw after completion.</param>
    /// <returns>The same <see cref="FaultyExtractor{T}"/> instance, to allow chaining.</returns>
    /// <exception cref="ArgumentNullException">
    /// <paramref name="exception"/> is <see langword="null"/>.
    /// </exception>
    /// <example>
    /// <code>
    /// var extractor = new FaultyExtractor&lt;int&gt;(items)
    ///     .ThrowAfterCompletion(new System.InvalidOperationException("finalize failed"));
    /// </code>
    /// </example>
    public FaultyExtractor<T> ThrowAfterCompletion(Exception exception)
    {
        _throwAfterCompletion = exception ?? throw new ArgumentNullException(nameof(exception));

        return this;
    }



    /// <summary>
    /// Configures the extractor to yield the item at the specified zero-based
    /// <paramref name="index"/> twice. The duplicate is a real second emission and is
    /// counted, so the total number of yielded items grows by one per configured duplicate.
    /// </summary>
    /// <param name="index">The zero-based index of the item to duplicate.</param>
    /// <returns>The same <see cref="FaultyExtractor{T}"/> instance, to allow chaining.</returns>
    /// <exception cref="ArgumentOutOfRangeException">
    /// <paramref name="index"/> is negative.
    /// </exception>
    /// <example>
    /// <code>
    /// var extractor = new FaultyExtractor&lt;int&gt;(items)
    ///     .DuplicateAt(10);
    /// </code>
    /// </example>
    public FaultyExtractor<T> DuplicateAt(int index)
    {
        if (index < 0)
        {
            throw new ArgumentOutOfRangeException(nameof(index));
        }

        _duplicateAt.Add(index);

        return this;
    }



    // ------------------------------------------------------------------
    // Error-hook configuration (Abstractions 0.18.0)
    // ------------------------------------------------------------------

    /// <summary>
    /// Configures the extractor to route every injected <see cref="ThrowAt"/> fault through
    /// the base <see cref="ExtractorBase{TSource,TProgress}.HandleItemError"/> hook with a
    /// policy of <see cref="ItemErrorAction.Skip"/>, so the failing item is discarded and
    /// counted as an error (<see cref="ExtractorBase{TSource,TProgress}.CurrentErrorItemCount"/>)
    /// rather than propagating. Use this to exercise a resumable stage's skip-and-continue path.
    /// </summary>
    /// <returns>The same <see cref="FaultyExtractor{T}"/> instance, to allow chaining.</returns>
    /// <remarks>
    /// Without an error policy an injected fault propagates (fail-fast), preserving the
    /// default behaviour. The failing item is not yielded, and its
    /// <see cref="ItemErrorContext"/> is recorded in <see cref="CapturedErrors"/>.
    /// </remarks>
    /// <example>
    /// <code>
    /// var extractor = new FaultyExtractor&lt;int&gt;(items)
    ///     .ThrowAt(2, new System.FormatException("bad row"))
    ///     .SkipErrors();
    ///
    /// // Item at index 2 is skipped (counted as an error); enumeration continues. /* ... */
    /// </code>
    /// </example>
    public FaultyExtractor<T> SkipErrors()
    {
        _onItemErrorPolicy = _ => ItemErrorAction.Skip;

        return this;
    }



    /// <summary>
    /// Configures a custom per-item error policy. When an injected <see cref="ThrowAt"/> fault
    /// fires, <paramref name="policy"/> is invoked with the failing item's
    /// <see cref="ItemErrorContext"/> and decides whether to
    /// <see cref="ItemErrorAction.Skip"/> the item (counting it as an error and continuing) or
    /// <see cref="ItemErrorAction.Abort"/> the run (re-throwing).
    /// </summary>
    /// <param name="policy">The policy invoked for each failed item.</param>
    /// <returns>The same <see cref="FaultyExtractor{T}"/> instance, to allow chaining.</returns>
    /// <exception cref="ArgumentNullException">
    /// <paramref name="policy"/> is <see langword="null"/>.
    /// </exception>
    public FaultyExtractor<T> HandleErrorsWith(Func<ItemErrorContext, ItemErrorAction> policy)
    {
        _onItemErrorPolicy = policy ?? throw new ArgumentNullException(nameof(policy));

        return this;
    }



    /// <summary>
    /// The <see cref="ItemErrorContext"/> for every item whose injected fault was routed
    /// through the error hook, in the order they occurred. Empty when no error policy is
    /// configured (faults propagate) or when no fault has fired.
    /// </summary>
    /// <remarks>
    /// Per run, like the stage's counters: the list is cleared each time the worker starts, so a
    /// reused instance reports only the errors of its latest run.
    /// </remarks>
    public IReadOnlyList<ItemErrorContext> CapturedErrors => _capturedErrors.ToArray();



    // ------------------------------------------------------------------
    // ExtractorBase overrides
    // ------------------------------------------------------------------

    /// <summary>
    /// Records the failed item and applies the configured error policy. Invoked by the base
    /// <see cref="ExtractorBase{TSource,TProgress}.HandleItemError"/> when a fault is routed
    /// through the hook; falls back to the base (<see cref="ItemErrorAction.Abort"/>) when no
    /// policy is configured.
    /// </summary>
    /// <param name="context">Describes the failed item.</param>
    /// <returns>The action to take for the failed item.</returns>
    protected override ItemErrorAction OnItemError(ItemErrorContext context)
    {
        _capturedErrors.Enqueue(context);

        return _onItemErrorPolicy is not null
            ? _onItemErrorPolicy(context)
            : base.OnItemError(context);
    }



    // Applies the configured error policy to an injected fault. Returns true when the
    // failing item should be skipped: routed through the base HandleItemError hook,
    // which counts it as an error (not a processed item). Otherwise throws to abort the run.
    // The failing item is never counted as processed, with or without a policy. Without one
    // the hook is not consulted at all, so CapturedErrors stays empty on the fail-fast default.
    // True when an error policy was configured either fluently (SkipErrors / HandleErrorsWith) or
    // through the options record's ErrorPolicy; false leaves the stage on its fail-fast default.
    private bool HasErrorPolicy =>
        _onItemErrorPolicy is not null || !ReferenceEquals(ErrorPolicy, DefaultItemErrorPolicy.Abort);



    private bool HandleInjectedFault(int index, Exception exception)
    {
        if (HasErrorPolicy
            && HandleItemError(new ItemErrorContext((long)SkipItemCount + index + 1, exception)) == ItemErrorAction.Skip)
        {
            return true;
        }

        throw exception;
    }



    /// <inheritdoc/>
    protected override IProgressTimer CreateProgressTimer(IProgress<Report> progress)
    {
        if (_progressTimer is null)
        {
            return base.CreateProgressTimer(progress);
        }

        // The handler is wired once but reads the current run's sink, and the wrapper keeps the
        // base from disposing the caller's timer at the end of the run, so the double can be
        // run again with the same injected timer (#1444). The sink is set before the handler is
        // subscribed: an injected timer may already be ticking, and a tick in between would
        // read a null sink.
        _currentProgress = progress;

        lock (_timerWiringGate)
        {
            if (!_progressTimerWired)
            {
                _progressTimerWired = true;
                _elapsedHandler = () =>
                {
                    // Dispose clears _elapsedHandler. A subscription that raced Dispose can still be
                    // attached to the caller's timer, so the handler checks before reporting (#1458).
                    if (_elapsedHandler is not null)
                    {
                        _currentProgress!.Report(CreateProgressReport());
                    }
                };
                _progressTimer.Elapsed += _elapsedHandler;
            }
        }

        return new NonOwningProgressTimer(_progressTimer);
    }



    /// <summary>
    /// Unsubscribes the <see cref="IProgressTimer.Elapsed"/> handler from an injected
    /// timer. The injected timer is owned by the caller and is therefore not disposed here.
    /// </summary>
    /// <param name="disposing">
    /// <see langword="true"/> when called from <see cref="IDisposable.Dispose"/>;
    /// <see langword="false"/> when called from the finalizer.
    /// </param>
    protected override void Dispose(bool disposing)
    {
        lock (_timerWiringGate)
        {
            if (disposing && _progressTimer is not null && _elapsedHandler is not null)
            {
                _progressTimer.Elapsed -= _elapsedHandler;
                _elapsedHandler = null;
            }

            // A disposed double never wires the tick handler, even when a run that began before
            // Dispose builds its progress timer afterwards; otherwise ticks reach the run's progress
            // sink after Dispose has returned (#1458).
            _progressTimerWired = true;
        }

        base.Dispose(disposing);
    }



    /// <inheritdoc/>
    protected override Report CreateProgressReport() =>
        // When the source is a materialized collection its size is a cheap, known total, so
        // PercentComplete / EstimatedRemaining can be computed. The timing constructor
        // (Abstractions 0.18.1) sets these via plain parameters, avoiding the init-setter
        // cross-assembly modreq mismatch that broke netstandard2.0 consumers on .NET 6/7.
        new(CurrentItemCount, StartedAt, Elapsed, (_items as ICollection<T>)?.Count);



    // Runs at the start of every worker invocation: per-run state starts empty, as the base
    // counters do.
    private void BeginRun(CancellationToken token)
    {
        token.ThrowIfCancellationRequested();

        Volatile.Write(ref _capturedErrors, new ConcurrentQueue<ItemErrorContext>());
    }



    /// <inheritdoc/>
    protected override async IAsyncEnumerable<T> ExtractWorkerAsync
    (
        [EnumeratorCancellation] CancellationToken token
    )
    {
        BeginRun(token);

        // Keeps the iterator async. Not Task.Yield(): that resumes on the caller's SynchronizationContext.
        // Stryker disable once Statement,Boolean : equivalent — the await completes synchronously (#452).
        await Task.CompletedTask.ConfigureAwait(false);

        var enumerator = _items.GetEnumerator();

        try
        {
            var index = 0;

            while (enumerator.MoveNext())
            {
                token.ThrowIfCancellationRequested();

                if (CurrentSkippedItemCount < SkipItemCount)
                {
                    IncrementCurrentSkippedItemCount();
                    continue;
                }

                var item = enumerator.Current;

                if (_throwAt.TryGetValue(index, out var exception)
                    && HandleInjectedFault(index, exception))
                {
                    index++;
                    continue;
                }

                IncrementCurrentItemCount();

                yield return item;

                if (_duplicateAt.Contains(index) && CurrentItemCount < MaximumItemCount)
                {
                    IncrementCurrentItemCount();
                    yield return item;
                }

                index++;

                if (CurrentItemCount >= MaximumItemCount)
                {
                    break; // not yield break: a run cut at the limit has completed, so ThrowAfterCompletion fires
                }
            }
        }
        finally
        {
            _progressTimer?.StopTimer();
            enumerator.Dispose();
        }

        if (_throwAfterCompletion is not null)
        {
            throw _throwAfterCompletion;
        }
    }
}
