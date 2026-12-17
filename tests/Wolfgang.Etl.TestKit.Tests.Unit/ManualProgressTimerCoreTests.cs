using System;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions;
using Xunit;

namespace Wolfgang.Etl.TestKit.Tests.Unit;

public class ManualProgressTimerCoreTests
{
    [Fact]
    public void Tick_before_the_run_starts_throws_InvalidOperationException()
    {
        var timer = new ManualProgressTimerCore();

        Assert.Throws<InvalidOperationException>
        (
            () => timer.Tick()
        );
    }



    [Fact]
    public async Task Tick_after_the_run_starts_invokes_the_progress_callback()
    {
        var timer = new ManualProgressTimerCore();
        var sut = new TestExtractor<int>(new[] { 1, 2, 3 });
        sut.WithManualProgressTimer(timer);

        var callbackCount = 0;
        var progress = new SyncProgress<Report>(_ => callbackCount++);

        await using var enumerator = sut.ExtractAsync(progress).GetAsyncEnumerator();
        await enumerator.MoveNextAsync();   // starts the run; builds the progress timer
        timer.Tick();                                            // fires the callback exactly once

        Assert.Equal(1, callbackCount);
    }



    [Fact]
    public async Task Tick_when_the_progress_callback_throws_swallows_the_exception()
    {
        // Documents #1443: the tick runs through the stage's real progress timer, which never lets an
        // exception escape a tick, so a failing callback (or assertion) inside a tick is not seen here.
        var timer = new ManualProgressTimerCore();
        var sut = new TestExtractor<int>(new[] { 1, 2, 3 });
        sut.WithManualProgressTimer(timer);

        var callbackCount = 0;
        // Only the tick's report throws; the final report on disposal must succeed.
        var progress = new SyncProgress<Report>(_ =>
        {
            if (++callbackCount == 1)
            {
                throw new InvalidOperationException("sink failed");
            }
        });

        await using var enumerator = sut.ExtractAsync(progress).GetAsyncEnumerator();
        await enumerator.MoveNextAsync();

        var exception = Record.Exception(() => timer.Tick());

        Assert.Null(exception);
        Assert.Equal(1, callbackCount);
    }



    [Fact]
    public void WithManualProgressTimer_when_extractor_is_null_throws_ArgumentNullException()
    {
        Assert.Throws<ArgumentNullException>
        (
            () => ((ExtractorBase<int, Report>)null!).WithManualProgressTimer(new ManualProgressTimerCore())
        );
    }



    [Fact]
    public void WithManualProgressTimer_when_extractor_timer_is_null_throws_ArgumentNullException()
    {
        var sut = new TestExtractor<int>(new[] { 1 });

        Assert.Throws<ArgumentNullException>
        (
            () => sut.WithManualProgressTimer(null!)
        );
    }



    [Fact]
    public void WithManualProgressTimer_when_loader_timer_is_null_throws_ArgumentNullException()
    {
        var sut = new TestLoader<int>(collectItems: false);

        Assert.Throws<ArgumentNullException>
        (
            () => sut.WithManualProgressTimer(null!)
        );
    }



    [Fact]
    public void WithManualProgressTimer_when_transformer_timer_is_null_throws_ArgumentNullException()
    {
        var sut = new TestTransformer<int>();

        Assert.Throws<ArgumentNullException>
        (
            () => sut.WithManualProgressTimer(null!)
        );
    }



    // A synchronous IProgress<T> so a Tick's callback is observed inline (System.Progress<T> posts async).
    private sealed class SyncProgress<T> : IProgress<T>
    {
        private readonly Action<T> _callback;

        public SyncProgress(Action<T> callback) => _callback = callback;

        public void Report(T value) => _callback(value);
    }
}
