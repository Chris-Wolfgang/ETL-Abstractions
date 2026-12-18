using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions;

namespace Wolfgang.Etl.TestKit;

/// <summary>
/// A simple in-memory loader for use in tests, examples, and benchmarks.
/// Iterates all items from the source stream and, when constructed with
/// <c>collectItems: true</c>, makes them available via <see cref="GetCollectedItems"/>
/// after the load completes.
/// </summary>
/// <typeparam name="T">The type of item to load.</typeparam>
/// <remarks>
/// <para>
/// When <c>collectItems</c> is <see langword="false"/>, the loader still
/// enumerates every item so that benchmarks measure realistic throughput across
/// the full pipeline, but nothing is stored. <see cref="GetCollectedItems"/>
/// returns <see langword="null"/> in this mode.
/// </para>
/// <para>
/// When <c>collectItems</c> is <see langword="true"/>, items are accumulated in
/// an internal buffer throughout the load. <see cref="GetCollectedItems"/> returns
/// a snapshot of that buffer at the moment it is called — callers may call it
/// mid-load to inspect items received so far, or post-load for the full result.
/// Each new <c>LoadAsync</c> call clears the buffer before it begins.
/// </para>
/// <para>
/// Set <see cref="LoaderBase{TDestination,TProgress}.SkipItemCount"/> to skip the first
/// N items before loading. Set
/// <see cref="LoaderBase{TDestination,TProgress}.MaximumItemCount"/> to stop after
/// loading that many items.
/// </para>
/// </remarks>
/// <example>
/// <code>
/// // Test scenario — collect and assert after load:
/// var loader = new TestLoader&lt;MyRecord&gt;(collectItems: true);
/// await loader.LoadAsync(extractor.ExtractAsync());
/// var results = loader.GetCollectedItems();
/// Assert.Equal(expected, results);
///
/// // Benchmark scenario — measure throughput without storing items:
/// var loader = new TestLoader&lt;MyRecord&gt;(collectItems: false);
/// await loader.LoadAsync(extractor.ExtractAsync());
/// // loader.GetCollectedItems() returns null in this mode
/// </code>
/// </example>
public class TestLoader<T> : LoaderBase<T, Report>
    where T : notnull
{
    // ------------------------------------------------------------------
    // Fields
    // ------------------------------------------------------------------

    private readonly bool _collectItems;
    private ConcurrentQueue<T> _buffer = new ConcurrentQueue<T>();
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
    /// Initializes a new <see cref="TestLoader{T}"/>.
    /// </summary>
    /// <param name="collectItems">
    /// When <see langword="true"/>, items are accumulated in an internal buffer
    /// during each load operation and made available via <see cref="GetCollectedItems"/>.
    /// When <see langword="false"/>, items are enumerated but not stored —
    /// <see cref="GetCollectedItems"/> returns <see langword="null"/>.
    /// </param>
    public TestLoader(bool collectItems) : this(collectItems, options: null)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="TestLoader{T}"/> as <see cref="TestLoader{T}(bool)"/> does, with the
    /// base-stage configuration (<c>ReportingInterval</c>, <c>MaximumItemCount</c>, <c>SkipItemCount</c>,
    /// <c>ErrorPolicy</c>) taken from <paramref name="options"/> (ADR-0009).
    /// </summary>
    /// <param name="collectItems">
    /// When <see langword="true"/>, items are accumulated in an internal buffer
    /// during each load operation and made available via <see cref="GetCollectedItems"/>.
    /// When <see langword="false"/>, items are enumerated but not stored —
    /// <see cref="GetCollectedItems"/> returns <see langword="null"/>.
    /// </param>
    /// <param name="options">The base-stage configuration; <see langword="null"/> keeps the defaults.</param>
    public TestLoader(bool collectItems, LoaderOptions? options) : base(options)
    {
        _collectItems = collectItems;
    }



    /// <summary>
    /// Initializes a new <see cref="TestLoader{T}"/> with the supplied
    /// <see cref="IProgressTimer"/> to drive progress callbacks.
    /// </summary>
    /// <param name="collectItems">
    /// When <see langword="true"/>, loaded items are accumulated and accessible
    /// via <see cref="GetCollectedItems"/>.
    /// </param>
    /// <param name="timer">
    /// The timer used to drive progress callbacks. Inject a
    /// <c>ManualProgressTimer</c> in tests to fire callbacks on demand.
    /// </param>
    /// <exception cref="ArgumentNullException">
    /// <paramref name="timer"/> is <see langword="null"/>.
    /// </exception>
    protected TestLoader(bool collectItems, IProgressTimer timer) : this(collectItems, timer, options: null)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="TestLoader{T}"/> as <see cref="TestLoader{T}(bool, IProgressTimer)"/> does, with the
    /// base-stage configuration (<c>ReportingInterval</c>, <c>MaximumItemCount</c>, <c>SkipItemCount</c>,
    /// <c>ErrorPolicy</c>) taken from <paramref name="options"/> (ADR-0009).
    /// </summary>
    /// <param name="collectItems">
    /// When <see langword="true"/>, loaded items are accumulated and accessible
    /// via <see cref="GetCollectedItems"/>.
    /// </param>
    /// <param name="timer">
    /// The timer used to drive progress callbacks. Inject a
    /// <c>ManualProgressTimer</c> in tests to fire callbacks on demand.
    /// </param>
    /// <param name="options">The base-stage configuration; <see langword="null"/> keeps the defaults.</param>
    protected TestLoader(bool collectItems, IProgressTimer timer, LoaderOptions? options) : base(options)
    {
        _collectItems  = collectItems;
        _progressTimer = timer ?? throw new ArgumentNullException(nameof(timer));
    }



    // ------------------------------------------------------------------
    // Public API
    // ------------------------------------------------------------------

    /// <summary>
    /// Returns a snapshot of the items collected so far, or <see langword="null"/>
    /// if the loader was constructed with <c>collectItems: false</c>.
    /// </summary>
    /// <remarks>
    /// The snapshot is taken at the moment this method is called. It may be called
    /// mid-load to inspect items received so far, or post-load for the complete result.
    /// Each new <c>LoadAsync</c> call clears the internal buffer before enumeration
    /// begins, so a post-load call always reflects the most recent run only.
    /// </remarks>
    /// <returns>
    /// A <see cref="IReadOnlyList{T}"/> containing a point-in-time copy of the
    /// collected items, or <see langword="null"/> when collection is disabled.
    /// </returns>
    public IReadOnlyList<T>? GetCollectedItems() =>
        _collectItems
            ? _buffer.ToArray()
            : null;



    /// <summary>
    /// Gets or sets a value indicating whether the loader runs in dry-run mode.
    /// </summary>
    /// <value>
    /// When <see langword="true"/>, the loader still enumerates the full source and
    /// advances its progress counters, but skips its side effect — items are not added
    /// to the collection buffer, so <see cref="GetCollectedItems"/> reports nothing was
    /// loaded. Defaults to <see langword="false"/>.
    /// </value>
    public bool IsDryRun { get; set; }



    // ------------------------------------------------------------------
    // LoaderBase overrides
    // ------------------------------------------------------------------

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
        // Stryker disable once Logical : equivalent. `_elapsedHandler` is non-null only when
        // `_progressTimer` is non-null, so the extra states an `&&`->`||` flip would enter execute
        // only `_progressTimer.Elapsed -= null` (a harmless no-op) or differ solely on the
        // untestable finalizer (disposing == false) path — no observable behaviour changes.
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
        new(CurrentItemCount, StartedAt, Elapsed);



    /// <inheritdoc/>
    protected override async Task LoadWorkerAsync
    (
        IAsyncEnumerable<T> items,
        CancellationToken token
    )
    {
        token.ThrowIfCancellationRequested();

        Volatile.Write(ref _buffer, new ConcurrentQueue<T>());

        try
        {
            // Stryker disable once Boolean : ConfigureAwait(false) vs (true) is equivalent under the test host.
            await foreach (var item in items.WithCancellation(token).ConfigureAwait(false))
            {
                token.ThrowIfCancellationRequested();

                if (CurrentSkippedItemCount < SkipItemCount)
                {
                    IncrementCurrentSkippedItemCount();
                    continue;
                }

                if (_collectItems && !IsDryRun)
                {
                    _buffer.Enqueue(item);
                }

                IncrementCurrentItemCount();

                // Checked after counting, before asking the source for another item: a stage limited to
                // MaximumItemCount items reads exactly that many and leaves the next one unread.
                if (CurrentItemCount >= MaximumItemCount)
                {
                    break;
                }
            }
        }
        finally
        {
            _progressTimer?.StopTimer();
        }
    }
}
