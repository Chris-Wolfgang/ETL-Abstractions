using System;
using System.Collections.Generic;
using System.Runtime.CompilerServices;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions;

namespace Wolfgang.Etl.TestKit;

/// <summary>
/// A pass-through transformer for use in tests, examples, and benchmarks.
/// Returns each item unchanged, with no transformation applied.
/// </summary>
/// <typeparam name="T">The type of item to transform.</typeparam>
/// <remarks>
/// <para>
/// Useful when a pipeline requires a transformer in the chain but the test or
/// benchmark is focused on the extractor or loader in isolation.
/// </para>
/// <para>
/// Set <see cref="TransformerBase{TSource,TDestination,TProgress}.SkipItemCount"/> to
/// skip the first N items before yielding. Set
/// <see cref="TransformerBase{TSource,TDestination,TProgress}.MaximumItemCount"/> to
/// stop after yielding that many items.
/// </para>
/// </remarks>
/// <example>
/// <code>
/// var extractor   = new TestExtractor&lt;MyRecord&gt;(items);
/// var transformer = new TestTransformer&lt;MyRecord&gt;();
/// var loader      = new TestLoader&lt;MyRecord&gt;(collectItems: true);
///
/// await loader.LoadAsync(transformer.TransformAsync(extractor.ExtractAsync()));
/// </code>
/// </example>
public class TestTransformer<T> : TransformerBase<T, T, Report>
    where T : notnull
{
    // ------------------------------------------------------------------
    // Fields
    // ------------------------------------------------------------------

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
    /// Initializes a new <see cref="TestTransformer{T}"/> using the default
    /// base-class progress timer.
    /// </summary>
    public TestTransformer() : this(options: null)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="TestTransformer{T}"/> as <see cref="TestTransformer{T}()"/> does, with the
    /// base-stage configuration (<c>ReportingInterval</c>, <c>MaximumItemCount</c>, <c>SkipItemCount</c>,
    /// <c>ErrorPolicy</c>) taken from <paramref name="options"/> (ADR-0009).
    /// </summary>
    /// <param name="options">The base-stage configuration; <see langword="null"/> keeps the defaults.</param>
    public TestTransformer(TransformerOptions? options) : base(options)
    { }



    /// <summary>
    /// Initializes a new <see cref="TestTransformer{T}"/> with the supplied
    /// <see cref="IProgressTimer"/> to drive progress callbacks.
    /// </summary>
    /// <param name="timer">
    /// The timer used to drive progress callbacks. Inject a
    /// <c>ManualProgressTimer</c> in tests to fire callbacks on demand.
    /// </param>
    /// <exception cref="ArgumentNullException">
    /// <paramref name="timer"/> is <see langword="null"/>.
    /// </exception>
    protected TestTransformer(IProgressTimer timer) : this(timer, options: null)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="TestTransformer{T}"/> as <see cref="TestTransformer{T}(IProgressTimer)"/> does, with the
    /// base-stage configuration (<c>ReportingInterval</c>, <c>MaximumItemCount</c>, <c>SkipItemCount</c>,
    /// <c>ErrorPolicy</c>) taken from <paramref name="options"/> (ADR-0009).
    /// </summary>
    /// <param name="timer">
    /// The timer used to drive progress callbacks. Inject a
    /// <c>ManualProgressTimer</c> in tests to fire callbacks on demand.
    /// </param>
    /// <param name="options">The base-stage configuration; <see langword="null"/> keeps the defaults.</param>
    protected TestTransformer(IProgressTimer timer, TransformerOptions? options) : base(options)
    {
        _progressTimer = timer ?? throw new ArgumentNullException(nameof(timer));
    }



    // ------------------------------------------------------------------
    // TransformerBase overrides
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
    protected override async IAsyncEnumerable<T> TransformWorkerAsync
    (
        IAsyncEnumerable<T> items,
        [EnumeratorCancellation] CancellationToken token
    )
    {
        token.ThrowIfCancellationRequested();

        try
        {
            // Stryker disable once Boolean : equivalent — ConfigureAwait(false) vs (true) has no
            // observable effect on the transformed sequence in these single-threaded tests.
            await foreach (var item in items.WithCancellation(token).ConfigureAwait(false))
            {
                token.ThrowIfCancellationRequested();

                if (CurrentSkippedItemCount < SkipItemCount)
                {
                    IncrementCurrentSkippedItemCount();
                    continue;
                }

                IncrementCurrentItemCount();
                yield return item;

                // Checked after counting, before asking the source for another item: a stage limited to
                // MaximumItemCount items reads exactly that many and leaves the next one unread.
                if (CurrentItemCount >= MaximumItemCount)
                {
                    yield break;
                }
            }
        }
        finally
        {
            _progressTimer?.StopTimer();
        }
    }
}
