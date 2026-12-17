using System;
using System.Collections.Generic;
using System.Runtime.CompilerServices;
using System.Runtime.ExceptionServices;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions;

namespace Wolfgang.Etl.TestKit;

/// <summary>
/// An extractor double that throws a transient fault on its first <c>failFirstAttempts</c> worker
/// invocations and then succeeds, driven through a retry override of the
/// <see cref="Wolfgang.Etl.Abstractions"/> 0.20 <c>WrapWorkerExecution</c> resilience seam. It both
/// demonstrates how to build stream-level retry on a stage and serves as the reference component
/// exercised by <c>RetryContractTests</c> (in <c>Wolfgang.Etl.TestKit.Xunit</c>).
/// </summary>
/// <typeparam name="T">The type of item to extract. Must be <c>notnull</c>.</typeparam>
/// <remarks>
/// <para>
/// Each retry re-invokes the worker from the start (stream-level resilience, per the base contract).
/// Because the transient fault is thrown at the <em>start</em> of the worker — before any item is
/// yielded — a retried attempt never double-yields. After <c>failFirstAttempts</c> failures the
/// worker yields every item; if the retry budget (<c>maxAttempts</c>) is exhausted first, the last
/// fault propagates. <see cref="AttemptCount"/> records how many worker invocations occurred.
/// </para>
/// <para>
/// The retry is fully <b>buffered</b>: each attempt is drained into a list, and items are yielded
/// only after an attempt completes without a fault. That keeps a failed attempt from leaking partial
/// output, which is what a test double needs, but it holds the whole stream in memory and delays the
/// first item until the worker finishes. A production retry over a large or unbounded source should
/// instead stream items and make the downstream idempotent (or retry from a checkpoint).
/// </para><para>Because of the buffering, the per-run counters (<c>CurrentItemCount</c> and the progress report) run ahead of delivery: they already include every buffered item when the first one is yielded. A cancellation is observed before each buffered item is yielded.</para>
/// </remarks>
/// <example>
/// <code>
/// // Fails twice, then succeeds on the third attempt (budget of 5):
/// var extractor = new RetryingExtractor&lt;int&gt;(Enumerable.Range(0, 10), failFirstAttempts: 2, maxAttempts: 5);
/// await foreach (var _ in extractor.ExtractAsync()) { }   // succeeds; extractor.AttemptCount == 3
/// </code>
/// </example>
public class RetryingExtractor<T> : ExtractorBase<T, Report>
    where T : notnull
{
    // ------------------------------------------------------------------
    // Fields
    // ------------------------------------------------------------------

    private readonly IEnumerable<T> _items;
    private readonly int _failFirstAttempts;
    private readonly int _maxAttempts;
    private int _attemptCount;



    // ------------------------------------------------------------------
    // Constructor
    // ------------------------------------------------------------------

    /// <summary>
    /// Initializes a new <see cref="RetryingExtractor{T}"/>.
    /// </summary>
    /// <param name="items">The items to extract once a worker invocation succeeds.</param>
    /// <param name="failFirstAttempts">
    /// The number of leading worker invocations that throw a transient fault before one succeeds.
    /// Use a value ≥ <paramref name="maxAttempts"/> to model a permanent fault.
    /// </param>
    /// <param name="maxAttempts">The maximum number of worker invocations (initial try plus retries).</param>
    /// <exception cref="ArgumentNullException"><paramref name="items"/> is <see langword="null"/>.</exception>
    /// <exception cref="ArgumentOutOfRangeException">
    /// <paramref name="failFirstAttempts"/> is negative, or <paramref name="maxAttempts"/> is less than 1.
    /// </exception>
    public RetryingExtractor(IEnumerable<T> items, int failFirstAttempts, int maxAttempts) : this(items, failFirstAttempts, maxAttempts, options: null)
    {
    }



    /// <summary>
    /// Initializes a new <see cref="RetryingExtractor{T}"/> as <see cref="RetryingExtractor{T}(IEnumerable{T}, int, int)"/> does, with the
    /// base-stage configuration (<c>ReportingInterval</c>, <c>MaximumItemCount</c>, <c>SkipItemCount</c>,
    /// <c>ErrorPolicy</c>) taken from <paramref name="options"/> (ADR-0009).
    /// </summary>
    /// <param name="items">The items to extract once a worker invocation succeeds.</param>
    /// <param name="failFirstAttempts">
    /// The number of leading worker invocations that throw a transient fault before one succeeds.
    /// Use a value ≥ <paramref name="maxAttempts"/> to model a permanent fault.
    /// </param>
    /// <param name="maxAttempts">The maximum number of worker invocations (initial try plus retries).</param>
    /// <param name="options">The base-stage configuration; <see langword="null"/> keeps the defaults.</param>
    public RetryingExtractor(IEnumerable<T> items, int failFirstAttempts, int maxAttempts, ExtractorOptions? options) : base(options)
    {
        _items = items ?? throw new ArgumentNullException(nameof(items));

        if (failFirstAttempts < 0)
        {
            throw new ArgumentOutOfRangeException(nameof(failFirstAttempts), failFirstAttempts, "Must not be negative.");
        }

        if (maxAttempts < 1)
        {
            throw new ArgumentOutOfRangeException(nameof(maxAttempts), maxAttempts, "Must be at least 1.");
        }

        _failFirstAttempts = failFirstAttempts;
        _maxAttempts       = maxAttempts;
    }



    // ------------------------------------------------------------------
    // Public API
    // ------------------------------------------------------------------

    /// <summary>Gets the number of worker invocations (attempts) made by the most recent run. It resets when a new run starts.</summary>
    public int AttemptCount => _attemptCount;



    // ------------------------------------------------------------------
    // ExtractorBase overrides
    // ------------------------------------------------------------------

    /// <inheritdoc/>
    protected override Report CreateProgressReport() =>
        new(CurrentItemCount, StartedAt, Elapsed, (_items as ICollection<T>)?.Count);



    /// <inheritdoc/>
    protected override async IAsyncEnumerable<T> ExtractWorkerAsync
    (
        [EnumeratorCancellation] CancellationToken token
    )
    {
        var attempt = Interlocked.Increment(ref _attemptCount);

        token.ThrowIfCancellationRequested();

        // Keeps the iterator async without capturing the caller's SynchronizationContext, which
        // Task.Yield() would do (it cannot take ConfigureAwait(false)).
        // Stryker disable once Statement,Boolean : the await completes synchronously; removing it changes
        // no observable behaviour, so the statement-removal mutant is equivalent and unkillable.
        await Task.CompletedTask.ConfigureAwait(false);

        if (attempt <= _failFirstAttempts)
        {
            throw new InvalidOperationException($"Transient fault on attempt {attempt}.");
        }

        foreach (var item in _items)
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



    /// <summary>
    /// Retries the worker up to <c>maxAttempts</c> times: each attempt re-invokes
    /// <paramref name="workerFactory"/> to produce a fresh stream, and a failed attempt is retried
    /// until the budget is exhausted, at which point the last fault propagates. Cancellation is never
    /// retried.
    /// </summary>
    /// <param name="workerFactory">A factory producing a fresh worker stream for the supplied token.</param>
    /// <param name="token">A token to observe.</param>
    /// <returns>The retried stream of extracted items.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="workerFactory"/> is <see langword="null"/>.</exception>
    protected override IAsyncEnumerable<T> WrapWorkerExecution
    (
        Func<CancellationToken, IAsyncEnumerable<T>> workerFactory,
        CancellationToken token
    )
    {
        if (workerFactory is null)
        {
            throw new ArgumentNullException(nameof(workerFactory));
        }

        // Per run, like the base stage's own counters: a re-run of the same instance starts again
        // at attempt 1 and injects its transient faults again.
        Interlocked.Exchange(ref _attemptCount, 0);

        // Split so the null check runs eagerly at call time rather than being
        // deferred to the first MoveNextAsync of the iterator (S4456).
        return WrapWorkerExecutionCore(workerFactory, token);
    }



    private async IAsyncEnumerable<T> WrapWorkerExecutionCore
    (
        Func<CancellationToken, IAsyncEnumerable<T>> workerFactory,
        [EnumeratorCancellation] CancellationToken token
    )
    {
        // The constructor guarantees _maxAttempts >= 1, so the last attempt always ends the loop
        // by yielding or by rethrowing; the loop condition only states the bound.
        for (var attempt = 1; attempt <= _maxAttempts; attempt++)
        {
            var buffer = new List<T>();
            var failure = await BufferAttemptAsync(workerFactory, buffer, token).ConfigureAwait(false);

            if (failure is null)
            {
                foreach (var item in buffer)
                {
                    token.ThrowIfCancellationRequested();   // the only place a mid-replay cancel is seen (#1446)
                    yield return item;
                }

                yield break;
            }

            if (attempt == _maxAttempts)
            {
                failure.Throw();
            }
        }
    }



    // Runs one worker attempt to completion, appending its items to buffer. Returns the captured
    // fault when the worker throws (anything but cancellation), or null when it finished cleanly.
    private static async Task<ExceptionDispatchInfo?> BufferAttemptAsync
    (
        Func<CancellationToken, IAsyncEnumerable<T>> workerFactory,
        List<T> buffer,
        CancellationToken token
    )
    {
        var enumerator = workerFactory(token).GetAsyncEnumerator(token);
        try
        {
            while (true)
            {
                try
                {
                    // Stryker disable once Boolean : ConfigureAwait(false) vs (true) is equivalent under the test host.
                    if (!await enumerator.MoveNextAsync().ConfigureAwait(false))
                    {
                        return null;
                    }
                }
                catch (OperationCanceledException)
                {
                    throw;
                }
#pragma warning disable CA1031 // a test double deliberately captures any worker fault to drive retry
                catch (Exception ex)
                {
                    return ExceptionDispatchInfo.Capture(ex);
                }
#pragma warning restore CA1031

                buffer.Add(enumerator.Current);
            }
        }
        // Stryker disable once Block : the iterator has always completed by the time this finally runs, so
        // disposing a compiler-generated enumerator is a no-op and dropping the block is unobservable (#434).
        finally
        {
            // Stryker disable once Statement,Boolean : same for the statement itself; the ConfigureAwait flag
            // is likewise unobservable under the test host (#434).
            await enumerator.DisposeAsync().ConfigureAwait(false);
        }
    }
}
