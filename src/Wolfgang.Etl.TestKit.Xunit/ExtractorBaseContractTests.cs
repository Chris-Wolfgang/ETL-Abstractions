using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions;
using Xunit;

namespace Wolfgang.Etl.TestKit.Xunit;

/// <summary>
/// Abstract base class providing xUnit contract tests for any type that inherits
/// from <see cref="ExtractorBase{TSource,TProgress}"/>.
/// </summary>
/// <typeparam name="TSut">
/// The type under test. Must inherit from
/// <see cref="ExtractorBase{TItem, TProgress}"/>.
/// </typeparam>
/// <typeparam name="TItem">The type of item the extractor yields.</typeparam>
/// <typeparam name="TProgress">The type of the progress report.</typeparam>
/// <remarks>
/// <para>
/// Inherit from this class to get a comprehensive suite of contract tests covering all
/// public behaviour defined by <see cref="ExtractorBase{TSource, TProgress}"/>:
/// </para>
/// <list type="bullet">
///   <item><description>All four <c>ExtractAsync</c> overloads yield the expected items.</description></item>
///   <item><description>Cancellation is honoured on all cancellable overloads.</description></item>
///   <item><description><c>CurrentItemCount</c> is incremented as items are yielded.</description></item>
///   <item><description><c>ReportingInterval</c> rejects values less than 1.</description></item>
///   <item><description><c>MaximumItemCount</c> stops extraction at the specified limit.</description></item>
///   <item><description><c>MaximumItemCount</c> rejects values less than 1.</description></item>
///   <item><description><c>SkipItemCount</c> rejects values less than 0.</description></item>
///   <item><description>Progress callbacks fire at least once per extraction.</description></item>
///   <item><description><c>CreateProgressReport</c> reflects <c>CurrentItemCount</c>.</description></item>
/// </list>
/// <para>
/// You are responsible for implementing <c>MaximumItemCount</c> behaviour in
/// your <c>ExtractWorkerAsync</c> override. The contract tests for
/// <see cref="ExtractorBase{TSource, TProgress}.MaximumItemCount"/> will only pass if
/// your extractor checks that property and stops yielding when the limit is reached.
/// </para>
/// </remarks>
/// <example>
/// <code>
/// public class MyExtractorContractTests
///     : ExtractorBaseContractTests&lt;MyExtractor, MyRecord, MyProgress&gt;
/// {
///     protected override MyExtractor CreateSut(int itemCount, int maximumItemCount, int skipItemCount, int reportingInterval) =>
///         new MyExtractor("path/to/test-data.csv", itemCount, new MyExtractorOptions
///         {
///             MaximumItemCount = maximumItemCount,
///             SkipItemCount = skipItemCount,
///             ReportingInterval = reportingInterval,
///         });
///
///     protected override IReadOnlyList&lt;MyRecord&gt; CreateExpectedItems() =>
///         new List&lt;MyRecord&gt; { new("a"), new("b"), new("c"), new("d"), new("e") };
/// }
/// </code>
/// </example>
public abstract class ExtractorBaseContractTests<TSut, TItem, TProgress>
    where TSut : ExtractorBase<TItem, TProgress>
    where TItem : notnull
    where TProgress : notnull
{
    // ------------------------------------------------------------------
    // Factory methods
    // ------------------------------------------------------------------

    /// <summary>
    /// Creates the system under test configured to yield exactly <paramref name="itemCount"/> items.
    /// The items yielded must match the first <paramref name="itemCount"/> items returned by
    /// <see cref="CreateExpectedItems"/>.
    /// </summary>
    /// <param name="itemCount">The number of items the SUT should yield. Pass 0 for an empty source.</param>
    /// <param name="maximumItemCount">The value to configure the SUT's <c>MaximumItemCount</c> with.</param>
    /// <param name="skipItemCount">The value to configure the SUT's <c>SkipItemCount</c> with.</param>
    /// <param name="reportingInterval">The value to configure the SUT's <c>ReportingInterval</c> with.</param>
    /// <remarks>
    /// The three configuration values are init-only on the base stage, so the contract tests cannot assign them
    /// after construction; pass each one straight through to the options record (or object initializer) the SUT is
    /// built with, without validating it — the tests that probe the guards pass out-of-range values deliberately
    /// and expect the construction itself to throw <see cref="ArgumentOutOfRangeException"/>.
    /// </remarks>
    protected abstract TSut CreateSut(int itemCount, int maximumItemCount, int skipItemCount, int reportingInterval);

    /// <summary>
    /// Creates the system under test configured to yield exactly <paramref name="itemCount"/> items with the
    /// base-class defaults for <c>MaximumItemCount</c>, <c>SkipItemCount</c> and <c>ReportingInterval</c>.
    /// Convenience over <see cref="CreateSut(int, int, int, int)"/> for derived test classes.
    /// </summary>
    /// <param name="itemCount">The number of items the SUT should yield. Pass 0 for an empty source.</param>
    protected TSut CreateSut(int itemCount) => CreateSut(itemCount, DefaultMaximumItemCount, DefaultSkipItemCount, DefaultReportingInterval);

    private const int DefaultMaximumItemCount = int.MaxValue;
    private const int DefaultSkipItemCount = 0;
    private const int DefaultReportingInterval = 1_000;

    /// <summary>Creates the SUT with one item per expected item.</summary>
    private TSut CreateSut() => CreateSut(CreateExpectedItems().Count);

    /// <summary>Creates the SUT with one item per expected item and the given base configuration.</summary>
    private TSut CreateConfiguredSut(int maximumItemCount = DefaultMaximumItemCount, int skipItemCount = DefaultSkipItemCount, int reportingInterval = DefaultReportingInterval) =>
        CreateSut(CreateExpectedItems().Count, maximumItemCount, skipItemCount, reportingInterval);

    /// <summary>Creates the SUT with an empty source.</summary>
    private TSut CreateSutWithNoItems() => CreateSut(0);

    /// <summary>
    /// Returns the expected items that the SUT should yield when created with
    /// <see cref="CreateSut(int, int, int, int)"/>. Must return at least 3 items; the tests create the SUT with exactly this many.
    /// The first <c>itemCount</c> items from this list are the expected output
    /// when <c>CreateSut(itemCount)</c> is called.
    /// </summary>
    protected abstract IReadOnlyList<TItem> CreateExpectedItems();

    /// <summary>
    /// <b>Deprecated.</b> The contract now drives progress timing via
    /// <see cref="ManualProgressTimerCore"/> and <c>WithManualProgressTimer</c>, which need no
    /// per-component timer plumbing — so overriding this is no longer required. Retained for source
    /// compatibility with existing overrides; remove your override (and the component's
    /// <c>IProgressTimer</c>-injection ctor) and it will be dropped in a future major version.
    /// </summary>
    /// <param name="timer">Unused by the contract.</param>
    /// <returns>A new instance of <typeparamref name="TSut"/> (in existing overrides only).</returns>
    /// <exception cref="NotSupportedException">
    /// Always, if the base (non-overridden) implementation is invoked — the contract no longer calls it.
    /// </exception>
    protected virtual TSut CreateSutWithTimer(IProgressTimer timer) =>
        throw new NotSupportedException
        (
            "CreateSutWithTimer is no longer used by the contract; progress timing is driven via " +
            "ManualProgressTimerCore + WithManualProgressTimer. Remove this override."
        );




    // ------------------------------------------------------------------
    // ExtractAsync() — basic extraction
    // ------------------------------------------------------------------

    /// <summary>
    /// Verifies that <c>ExtractAsync()</c> returns a non-null sequence.
    /// </summary>
    [Fact]
    public void ExtractAsync_returns_non_null_sequence()
    {
        var sut = CreateSut();
        var result = sut.ExtractAsync();
        Assert.NotNull(result);
    }



    /// <summary>
    /// Verifies that <c>ExtractAsync()</c> yields all expected items in order.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_yields_all_expected_items_in_order_Async()
    {
        var sut = CreateSut();
        var expected = CreateExpectedItems();

        var actual = await sut.ExtractAsync().ToListAsync().ConfigureAwait(false);

        Assert.Equal(expected, actual);
    }



    /// <summary>
    /// Verifies that <c>ExtractAsync()</c> yields an empty sequence without error
    /// when the source contains no items.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_with_empty_source_yields_no_items_Async()
    {
        var sut = CreateSutWithNoItems();

        var actual = await sut.ExtractAsync().ToListAsync().ConfigureAwait(false);

        Assert.Empty(actual);
    }



    /// <summary>
    /// Verifies that <c>CurrentItemCount</c> equals the number of items yielded
    /// after a full extraction via <c>ExtractAsync()</c>.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_increments_CurrentItemCount_for_each_item_Async()
    {
        var sut = CreateSut();
        var expected = CreateExpectedItems();

        await sut.ExtractAsync().ToListAsync().ConfigureAwait(false);

        Assert.Equal(expected.Count, sut.CurrentItemCount);
    }



    /// <summary>
    /// Verifies that <c>CurrentItemCount</c> reflects the exact number of items
    /// yielded so far at every step of enumeration: it is <c>0</c> before the
    /// first item is pulled and equals <c>k</c> immediately after the k-th item
    /// is yielded.
    /// </summary>
    /// <remarks>
    /// This is a stronger guarantee than
    /// <see cref="ExtractAsync_increments_CurrentItemCount_for_each_item_Async"/>,
    /// which only checks the final total. Enumerating one item at a time catches
    /// implementations that increment the counter at the wrong point relative to
    /// <c>yield return</c> (for example incrementing twice, or never updating the
    /// count until the sequence is fully drained).
    /// </remarks>
    [Fact]
    public async Task ExtractAsync_CurrentItemCount_tracks_each_yielded_item_Async()
    {
        var sut = CreateSut();
        var expected = CreateExpectedItems();
        Assert.True(expected.Count >= 1, "CreateExpectedItems() must return at least 1 item.");

        var enumerator = sut.ExtractAsync().GetAsyncEnumerator();
        await using var enumeratorDisposal = enumerator.ConfigureAwait(false);

        Assert.Equal(0, sut.CurrentItemCount);

        var count = 0;
        while (await enumerator.MoveNextAsync().ConfigureAwait(false))
        {
            count++;
            Assert.Equal(count, sut.CurrentItemCount);
        }

        Assert.Equal(expected.Count, sut.CurrentItemCount);
    }



    // ------------------------------------------------------------------
    // ExtractAsync(CancellationToken) — cancellation
    // ------------------------------------------------------------------

    /// <summary>
    /// Verifies that <c>ExtractAsync(CancellationToken)</c> yields all expected items
    /// when passed <see cref="CancellationToken.None"/>.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_with_token_yields_all_expected_items_Async()
    {
        var sut = CreateSut();
        var expected = CreateExpectedItems();

        var actual = await sut.ExtractAsync(CancellationToken.None).ToListAsync().ConfigureAwait(false);

        Assert.Equal(expected, actual);
    }



    /// <summary>
    /// Verifies that <c>ExtractAsync(CancellationToken)</c> yields an empty sequence
    /// without error when the source contains no items.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_with_token_and_empty_source_yields_no_items_Async()
    {
        var sut = CreateSutWithNoItems();

        var actual = await sut.ExtractAsync(CancellationToken.None).ToListAsync().ConfigureAwait(false);

        Assert.Empty(actual);
    }



    /// <summary>
    /// Verifies that <c>ExtractAsync(CancellationToken)</c> throws
    /// <see cref="OperationCanceledException"/> and stops yielding when the token is cancelled.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_with_token_stops_when_token_is_cancelled_Async()
    {
        var sut = CreateSut();
        var expected = CreateExpectedItems();
        Assert.True(expected.Count >= 3, "CreateExpectedItems() must return at least 3 items.");

        using var cts = new CancellationTokenSource();
        var received = new List<TItem>();

        await Assert.ThrowsAnyAsync<OperationCanceledException>(async () =>
        {
            await foreach (var item in sut.ExtractAsync(cts.Token).ConfigureAwait(false))
            {
                received.Add(item);
                if (received.Count == 1)
                {
#if NET8_0_OR_GREATER
                    await cts.CancelAsync().ConfigureAwait(false);
#else
                    cts.Cancel();
#endif
                }
            }
        }).ConfigureAwait(false);

        Assert.Single(received);
    }



    /// <summary>
    /// Verifies that <c>ExtractAsync(CancellationToken)</c> throws
    /// <see cref="OperationCanceledException"/> immediately when passed an already-cancelled token.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_with_already_cancelled_token_throws_OperationCanceledException_Async()
    {
        var sut = CreateSut();
        using var cts = new CancellationTokenSource();
#if NET8_0_OR_GREATER
        await cts.CancelAsync().ConfigureAwait(false);
#else
        cts.Cancel();
#endif

        var received = new List<TItem>();
        await Assert.ThrowsAnyAsync<OperationCanceledException>(async () =>
        {
            await foreach (var item in sut.ExtractAsync(cts.Token).ConfigureAwait(false))
            {
                received.Add(item);
            }
        }).ConfigureAwait(false);

        Assert.Empty(received);
    }



    // ------------------------------------------------------------------
    // ExtractAsync(IProgress<TProgress>) — progress only
    // ------------------------------------------------------------------

    /// <summary>
    /// Verifies that <c>ExtractAsync(IProgress&lt;TProgress&gt;)</c> throws
    /// <see cref="ArgumentNullException"/> when <c>progress</c> is <see langword="null"/>.
    /// </summary>
    [Fact]
    public void ExtractAsync_with_null_progress_throws_ArgumentNullException()
    {
        var sut = CreateSut();

        var ex = Assert.Throws<ArgumentNullException>(() =>
        {
            _ = sut.ExtractAsync(null!);
        });

        Assert.Equal("progress", ex.ParamName);
    }

    /// <summary>
    /// Verifies that <c>ExtractAsync(IProgress&lt;TProgress&gt;)</c> yields all expected
    /// items when a valid progress instance is supplied.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_with_progress_yields_all_expected_items_Async()
    {
        var sut = CreateSut();
        var expected = CreateExpectedItems();
        var progress = new SynchronousProgress<TProgress>(_ => { });

        var actual = await sut.ExtractAsync(progress).ToListAsync().ConfigureAwait(false);

        Assert.Equal(expected, actual);
    }



    /// <summary>
    /// Verifies that <c>ExtractAsync(IProgress&lt;TProgress&gt;)</c> yields an empty
    /// sequence without error when the source contains no items.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_with_progress_and_empty_source_yields_no_items_Async()
    {
        var sut = CreateSutWithNoItems();
        var progress = new SynchronousProgress<TProgress>(_ => { });

        var actual = await sut.ExtractAsync(progress).ToListAsync().ConfigureAwait(false);

        Assert.Empty(actual);
    }



    /// <summary>
    /// Verifies that <c>ExtractAsync(IProgress&lt;TProgress&gt;)</c> invokes the progress
    /// callback when the <see cref="IProgressTimer"/> fires.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_with_progress_invokes_callback_when_timer_fires_Async()
    {
        var timer = new ManualProgressTimerCore();
        var sut = CreateSut();
        sut.WithManualProgressTimer(timer);
        var callbacks = 0;
        var progress = new SynchronousProgress<TProgress>(_ => callbacks++);

        var enumerator = sut.ExtractAsync(progress).GetAsyncEnumerator();
        await using var enumeratorDisposal = enumerator.ConfigureAwait(false);
        await enumerator.MoveNextAsync().ConfigureAwait(false);
        var callbacksBeforeTick = callbacks;
        timer.Tick();
        Assert.Equal(callbacksBeforeTick + 1, callbacks); // Counted, not Assert.NotNull: a value-type TProgress is never null (#1445).
    }



    /// <summary>
    /// Verifies that <c>ExtractAsync(IProgress&lt;TProgress&gt;)</c> invokes the progress
    /// callback at least once during extraction when using a <see cref="SynchronousProgress{T}"/>.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_with_progress_invokes_callback_at_least_once_Async()
    {
        var sut = CreateSut();
        var callbackCount = 0;
        var progress = new SynchronousProgress<TProgress>(_ => callbackCount++);

        await sut.ExtractAsync(progress).ToListAsync().ConfigureAwait(false);

        Assert.True(callbackCount >= 1);
    }



    /// <summary>
    /// Verifies that <c>ExtractAsync(IProgress&lt;TProgress&gt;)</c> invokes the progress
    /// callback at least once even when the source is empty.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_with_progress_and_empty_source_invokes_callback_at_least_once_Async()
    {
        var sut = CreateSutWithNoItems();
        var callbackCount = 0;
        var progress = new SynchronousProgress<TProgress>(_ => callbackCount++);

        await sut.ExtractAsync(progress).ToListAsync().ConfigureAwait(false);

        Assert.True(callbackCount >= 1);
    }



    // ------------------------------------------------------------------
    // ExtractAsync(IProgress<TProgress>, CancellationToken)
    // ------------------------------------------------------------------

    /// <summary>
    /// Verifies that <c>ExtractAsync(IProgress&lt;TProgress&gt;, CancellationToken)</c>
    /// throws <see cref="ArgumentNullException"/> when <c>progress</c> is
    /// <see langword="null"/>.
    /// </summary>
    [Fact]
    public void ExtractAsync_with_null_progress_and_token_throws_ArgumentNullException()
    {
        var sut = CreateSut();

        var ex = Assert.Throws<ArgumentNullException>(() =>
        {
            _ = sut.ExtractAsync(null!, CancellationToken.None);
        });

        Assert.Equal("progress", ex.ParamName);
    }

    /// <summary>
    /// Verifies that <c>ExtractAsync(IProgress&lt;TProgress&gt;, CancellationToken)</c>
    /// yields all expected items when supplied valid arguments.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_with_progress_and_token_yields_all_expected_items_Async()
    {
        var sut = CreateSut();
        var expected = CreateExpectedItems();
        var progress = new SynchronousProgress<TProgress>(_ => { });

        var actual = await sut.ExtractAsync(progress, CancellationToken.None).ToListAsync().ConfigureAwait(false);

        Assert.Equal(expected, actual);
    }



    /// <summary>
    /// Verifies that <c>ExtractAsync(IProgress&lt;TProgress&gt;, CancellationToken)</c>
    /// yields an empty sequence without error when the source contains no items.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_with_progress_and_token_and_empty_source_yields_no_items_Async()
    {
        var sut = CreateSutWithNoItems();
        var progress = new SynchronousProgress<TProgress>(_ => { });

        var actual = await sut.ExtractAsync(progress, CancellationToken.None).ToListAsync().ConfigureAwait(false);

        Assert.Empty(actual);
    }



    /// <summary>
    /// Verifies that <c>ExtractAsync(IProgress&lt;TProgress&gt;, CancellationToken)</c>
    /// throws <see cref="OperationCanceledException"/> and stops yielding when the token
    /// is cancelled mid-sequence.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_with_progress_and_cancelled_token_stops_enumeration_Async()
    {
        var sut = CreateSut();
        var expected = CreateExpectedItems();
        Assert.True(expected.Count >= 3, "CreateExpectedItems() must return at least 3 items.");

        using var cts = new CancellationTokenSource();
        var received = new List<TItem>();
        var progress = new SynchronousProgress<TProgress>(_ => { });

        await Assert.ThrowsAnyAsync<OperationCanceledException>(async () =>
        {
            await foreach (var item in sut.ExtractAsync(progress, cts.Token).ConfigureAwait(false))
            {
                received.Add(item);
                if (received.Count == 1)
                {
#if NET8_0_OR_GREATER
                    await cts.CancelAsync().ConfigureAwait(false);
#else
                    cts.Cancel();
#endif
                }
            }
        }).ConfigureAwait(false);

        Assert.Single(received);
    }

    /// <summary>
    /// Verifies that <c>ExtractAsync(IProgress&lt;TProgress&gt;, CancellationToken)</c>
    /// invokes the progress callback when the <see cref="IProgressTimer"/> fires.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_with_progress_and_token_invokes_callback_when_timer_fires_Async()
    {
        var timer = new ManualProgressTimerCore();
        var sut = CreateSut();
        sut.WithManualProgressTimer(timer);
        var callbacks = 0;
        var progress = new SynchronousProgress<TProgress>(_ => callbacks++);

        var enumerator = sut.ExtractAsync(progress, CancellationToken.None).GetAsyncEnumerator();
        await using var enumeratorDisposal = enumerator.ConfigureAwait(false);
        await enumerator.MoveNextAsync().ConfigureAwait(false);
        var callbacksBeforeTick = callbacks;
        timer.Tick();
        Assert.Equal(callbacksBeforeTick + 1, callbacks); // Counted, not Assert.NotNull: a value-type TProgress is never null (#1445).
    }



    /// <summary>
    /// Verifies that <c>ExtractAsync(IProgress&lt;TProgress&gt;, CancellationToken)</c>
    /// invokes the progress callback at least once during extraction when using a
    /// <see cref="SynchronousProgress{T}"/>.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_with_progress_and_token_invokes_callback_at_least_once_Async()
    {
        var sut = CreateSut();
        var callbackCount = 0;
        var progress = new SynchronousProgress<TProgress>(_ => callbackCount++);

        await sut.ExtractAsync(progress, CancellationToken.None).ToListAsync().ConfigureAwait(false);

        Assert.True(callbackCount >= 1);
    }



    /// <summary>
    /// Verifies that <c>ExtractAsync(IProgress&lt;TProgress&gt;, CancellationToken)</c>
    /// invokes the progress callback at least once even when the source is empty.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_with_progress_and_token_and_empty_source_invokes_callback_at_least_once_Async()
    {
        var sut = CreateSutWithNoItems();
        var callbackCount = 0;
        var progress = new SynchronousProgress<TProgress>(_ => callbackCount++);

        await sut.ExtractAsync(progress, CancellationToken.None).ToListAsync().ConfigureAwait(false);

        Assert.True(callbackCount >= 1);
    }



    // ------------------------------------------------------------------
    // ReportingInterval
    // ------------------------------------------------------------------

    /// <summary>
    /// Verifies that <c>ReportingInterval</c> defaults to 1000.
    /// </summary>
    [Fact]
    public void ReportingInterval_defaults_to_1000()
    {
        var sut = CreateSut();
        Assert.Equal(1_000, sut.ReportingInterval);
    }

    /// <summary>
    /// Verifies that configuring <c>ReportingInterval</c> to a positive value succeeds.
    /// </summary>
    [Fact]
    public void ReportingInterval_can_be_configured_with_a_positive_value()
    {
        var sut = CreateConfiguredSut(reportingInterval: 1);
        Assert.Equal(1, sut.ReportingInterval);
    }

    /// <summary>
    /// Verifies that configuring <c>ReportingInterval</c> to zero throws
    /// <see cref="ArgumentOutOfRangeException"/>.
    /// </summary>
    [Fact]
    public void ReportingInterval_configured_to_zero_throws_ArgumentOutOfRangeException()
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => CreateConfiguredSut(reportingInterval: 0));
    }

    /// <summary>
    /// Verifies that configuring <c>ReportingInterval</c> to a negative value throws
    /// <see cref="ArgumentOutOfRangeException"/>.
    /// </summary>
    [Fact]
    public void ReportingInterval_configured_to_negative_throws_ArgumentOutOfRangeException()
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => CreateConfiguredSut(reportingInterval: -1));
    }



    // ------------------------------------------------------------------
    // MaximumItemCount
    // ------------------------------------------------------------------

    /// <summary>
    /// Verifies that <c>MaximumItemCount</c> defaults to <see cref="int.MaxValue"/>.
    /// </summary>
    [Fact]
    public void MaximumItemCount_defaults_to_int_MaxValue()
    {
        var sut = CreateSut();
        Assert.Equal(int.MaxValue, sut.MaximumItemCount);
    }

    /// <summary>
    /// Verifies that configuring <c>MaximumItemCount</c> to a positive value succeeds.
    /// </summary>
    [Fact]
    public void MaximumItemCount_can_be_configured_with_a_positive_value()
    {
        var sut = CreateConfiguredSut(maximumItemCount: 10);
        Assert.Equal(10, sut.MaximumItemCount);
    }

    /// <summary>
    /// Verifies that configuring <c>MaximumItemCount</c> to zero throws
    /// <see cref="ArgumentOutOfRangeException"/>.
    /// </summary>
    [Fact]
    public void MaximumItemCount_configured_to_zero_throws_ArgumentOutOfRangeException()
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => CreateConfiguredSut(maximumItemCount: 0));
    }

    /// <summary>
    /// Verifies that configuring <c>MaximumItemCount</c> to a negative value throws
    /// <see cref="ArgumentOutOfRangeException"/>.
    /// </summary>
    [Fact]
    public void MaximumItemCount_configured_to_negative_throws_ArgumentOutOfRangeException()
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => CreateConfiguredSut(maximumItemCount: -1));
    }

    /// <summary>
    /// Verifies that the extractor stops yielding items once <c>MaximumItemCount</c>
    /// is reached, returning fewer items than the full sequence.
    /// </summary>
    /// <remarks>
    /// This test only passes if your <c>ExtractWorkerAsync</c> implementation checks
    /// <see cref="ExtractorBase{TSource, TProgress}.MaximumItemCount"/> and stops
    /// yielding when the limit is reached.
    /// </remarks>
    [Fact]
    public async Task ExtractAsync_stops_at_MaximumItemCount_Async()
    {
        var expected = CreateExpectedItems();
        Assert.True(expected.Count >= 3, "CreateExpectedItems() must return at least 3 items.");

        var sut = CreateConfiguredSut(maximumItemCount: 1);

        var actual = await sut.ExtractAsync().ToListAsync().ConfigureAwait(false);

        Assert.Single(actual);
        Assert.Equal(expected[0], actual[0]);
    }

    /// <summary>
    /// Verifies that when <c>MaximumItemCount</c> is set to a value equal to or greater
    /// than the total number of items, all items are still yielded.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_yields_all_items_when_MaximumItemCount_exceeds_sequence_length_Async()
    {
        var expected = CreateExpectedItems();
        var sut = CreateConfiguredSut(maximumItemCount: expected.Count + 100);

        var actual = await sut.ExtractAsync().ToListAsync().ConfigureAwait(false);

        Assert.Equal(expected, actual);
    }



    // ------------------------------------------------------------------
    // SkipItemCount
    // ------------------------------------------------------------------

    /// <summary>
    /// Verifies that <c>SkipItemCount</c> defaults to zero.
    /// </summary>
    [Fact]
    public void SkipItemCount_defaults_to_zero()
    {
        var sut = CreateSut();
        Assert.Equal(0, sut.SkipItemCount);
    }

    /// <summary>
    /// Verifies that configuring <c>SkipItemCount</c> to a positive value succeeds.
    /// </summary>
    [Fact]
    public void SkipItemCount_can_be_configured_with_a_positive_value()
    {
        var sut = CreateConfiguredSut(skipItemCount: 5);
        Assert.Equal(5, sut.SkipItemCount);
    }

    /// <summary>
    /// Verifies that configuring <c>SkipItemCount</c> to a negative value throws
    /// <see cref="ArgumentOutOfRangeException"/>.
    /// </summary>
    [Fact]
    public void SkipItemCount_configured_to_negative_throws_ArgumentOutOfRangeException()
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => CreateConfiguredSut(skipItemCount: -1));
    }

    /// <summary>
    /// Verifies that <c>SkipItemCount</c> causes the extractor to skip the first
    /// N items and only yield items after the skip budget is exhausted.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_skips_items_up_to_SkipItemCount_Async()
    {
        var expected = CreateExpectedItems();
        Assert.True(expected.Count >= 3, "CreateExpectedItems() must return at least 3 items.");

        var sut = CreateConfiguredSut(skipItemCount: 1);

        var actual = await sut.ExtractAsync().ToListAsync().ConfigureAwait(false);

        Assert.Equal(expected.Count - 1, actual.Count);
        Assert.Equal(expected[1], actual[0]);
        Assert.Equal(1, sut.CurrentSkippedItemCount);
    }

    /// <summary>
    /// Verifies that <c>CurrentItemCount</c> is zero on a freshly created extractor, before any
    /// extraction has run.
    /// </summary>
    [Fact]
    public void CurrentItemCount_defaults_to_zero()
    {
        var sut = CreateSut();

        Assert.Equal(0, sut.CurrentItemCount);
    }

    /// <summary>
    /// Verifies that <c>CurrentSkippedItemCount</c> is zero on a freshly created extractor, before
    /// any extraction has run.
    /// </summary>
    [Fact]
    public void CurrentSkippedItemCount_defaults_to_zero()
    {
        var sut = CreateSut();

        Assert.Equal(0, sut.CurrentSkippedItemCount);
    }

    /// <summary>
    /// Verifies that <c>CurrentSkippedItemCount</c> reflects the exact number of items skipped by
    /// <c>SkipItemCount</c> after a run.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_CurrentSkippedItemCount_reflects_the_number_of_items_skipped_Async()
    {
        var expected = CreateExpectedItems();
        Assert.True(expected.Count >= 3, "CreateExpectedItems() must return at least 3 items.");

        var sut = CreateConfiguredSut(skipItemCount: 2);

        await sut.ExtractAsync().ToListAsync().ConfigureAwait(false);

        Assert.Equal(2, sut.CurrentSkippedItemCount);
    }

    /// <summary>
    /// Verifies that <c>CurrentErrorItemCount</c> is zero on a freshly created extractor, before
    /// any item has failed (Abstractions 0.18.0 error hook).
    /// </summary>
    [Fact]
    public void CurrentErrorItemCount_defaults_to_zero()
    {
        var sut = CreateSut();

        Assert.Equal(0, sut.CurrentErrorItemCount);
    }



    // ------------------------------------------------------------------
    // No over-read (issue #49)
    // ------------------------------------------------------------------

    /// <summary>
    /// Override to enable the "no over-read" tests for an extractor that reads from an
    /// injectable in-memory sequence. Return an extractor that draws its items from
    /// <paramref name="source"/>, or <see langword="null"/> (the default) to skip those tests —
    /// appropriate for an extractor whose source is a connection or handle that cannot be a
    /// caller-supplied sequence.
    /// </summary>
    /// <param name="source">The sequence the returned extractor must read from.</param>
    /// <param name="maximumItemCount">The value to configure the returned extractor's <c>MaximumItemCount</c> with.</param>
    protected virtual TSut? CreateSutOverSource(IEnumerable<TItem> source, int maximumItemCount = int.MaxValue) => default;

    /// <summary>
    /// Verifies that once <c>MaximumItemCount</c> is reached the extractor stops pulling from its
    /// source rather than draining it — at most M+1 reads (the +1 discovers the limit). Skipped
    /// unless <see cref="CreateSutOverSource"/> is overridden.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_does_not_over_read_past_MaximumItemCount_Async()
    {
        var counter = new PullCounter();
        var sut = CreateSutOverSource(counter.CountSync(ContractSources.AtLeast(CreateExpectedItems(), ContractSources.StopReadingSourceLength)), maximumItemCount: 3);
        if (sut is null)
        {
            return;
        }

        await sut.ExtractAsync().ToListAsync().ConfigureAwait(false);

        Assert.True(counter.Count <= 4, $"Expected at most 4 upstream reads, saw {counter.Count}.");
    }

    // Cancel() runs synchronously to cancel mid-enumeration; CancelAsync is net8.0+ only and
    // this base targets net462+.
#pragma warning disable CA1849, VSTHRD103
    /// <summary>
    /// Verifies that cancelling mid-enumeration stops the extractor pulling from its source at
    /// the next check. Skipped unless <see cref="CreateSutOverSource"/> is overridden.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_stops_reading_on_cancellation_Async()
    {
        using var cts = new CancellationTokenSource();
        var counter = new PullCounter();
        var sut = CreateSutOverSource(counter.CountSync(ContractSources.AtLeast(CreateExpectedItems(), ContractSources.StopReadingSourceLength)));
        if (sut is null)
        {
            return;
        }

        var seen = 0;

        try
        {
            await foreach (var _ in sut.ExtractAsync(cts.Token).ConfigureAwait(false))
            {
                if (++seen == 3)
                {
                    cts.Cancel();
                }
            }
        }
        catch (OperationCanceledException)
        {
            // Expected: cancellation is the scenario under test; the assertion below verifies the pull count.
        }

        Assert.True(counter.Count <= 4, $"Expected at most 4 upstream reads, saw {counter.Count}.");
    }
#pragma warning restore CA1849, VSTHRD103

    /// <summary>
    /// Verifies that a pre-cancelled token short-circuits the extractor before it pulls any item
    /// from its source. Skipped unless <see cref="CreateSutOverSource"/> is overridden.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_with_a_pre_cancelled_token_reads_nothing_Async()
    {
        var token = new CancellationToken(canceled: true);
        var counter = new PullCounter();
        var sut = CreateSutOverSource(counter.CountSync(CreateExpectedItems()));
        if (sut is null)
        {
            return;
        }

        await Assert.ThrowsAnyAsync<OperationCanceledException>
        (
            () => sut.ExtractAsync(token).ToListAsync(token).AsTask()
        ).ConfigureAwait(false);

        Assert.Equal(0, counter.Count);
    }



    // ------------------------------------------------------------------
    // SkipItemCount combined with MaximumItemCount (#1441)
    // ------------------------------------------------------------------

    /// <summary>
    /// Verifies that <c>SkipItemCount</c> and <c>MaximumItemCount</c> compose: the skipped items do
    /// not count toward the maximum, so skip 1 and maximum 2 yields the second and third items.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_with_SkipItemCount_and_MaximumItemCount_skips_then_takes_the_maximum_Async()
    {
        var expected = CreateExpectedItems();
        Assert.True(expected.Count >= 3, "CreateExpectedItems() must return at least 3 items.");

        var sut = CreateConfiguredSut(maximumItemCount: 2, skipItemCount: 1);

        var actual = await sut.ExtractAsync().ToListAsync().ConfigureAwait(false);

        Assert.Equal(new[] { expected[1], expected[2] }, actual);
        Assert.Equal(2, sut.CurrentItemCount);
        Assert.Equal(1, sut.CurrentSkippedItemCount);
    }

    /// <summary>
    /// Verifies that a <c>SkipItemCount</c> equal to the number of items skips every item.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_with_SkipItemCount_equal_to_the_item_count_skips_every_item_Async()
    {
        var expected = CreateExpectedItems();
        var sut = CreateConfiguredSut(skipItemCount: expected.Count);

        var actual = await sut.ExtractAsync().ToListAsync().ConfigureAwait(false);

        Assert.Empty(actual);
        Assert.Equal(0, sut.CurrentItemCount);
        Assert.Equal(expected.Count, sut.CurrentSkippedItemCount);
    }

    /// <summary>
    /// Verifies that a <c>SkipItemCount</c> larger than the number of items skips every item and
    /// counts only the items that existed.
    /// </summary>
    [Fact]
    public async Task ExtractAsync_with_SkipItemCount_greater_than_the_item_count_skips_every_item_Async()
    {
        var expected = CreateExpectedItems();
        var sut = CreateConfiguredSut(skipItemCount: expected.Count + 5);

        var actual = await sut.ExtractAsync().ToListAsync().ConfigureAwait(false);

        Assert.Empty(actual);
        Assert.Equal(0, sut.CurrentItemCount);
        Assert.Equal(expected.Count, sut.CurrentSkippedItemCount);
    }
}
