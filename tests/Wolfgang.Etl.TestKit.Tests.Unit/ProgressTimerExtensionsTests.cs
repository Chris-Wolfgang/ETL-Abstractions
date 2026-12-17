using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions;
using Xunit;

namespace Wolfgang.Etl.TestKit.Tests.Unit;

public class ProgressTimerExtensionsTests
{
    // ------------------------------------------------------------------
    // Null-argument guards not already covered elsewhere
    // (the extractor overload + the three timer-null guards live in
    //  ManualProgressTimerCoreTests).
    // ------------------------------------------------------------------

    [Fact]
    public void WithManualProgressTimer_when_loader_is_null_throws_ArgumentNullException()
    {
        Assert.Throws<ArgumentNullException>
        (
            () => ((LoaderBase<int, Report>)null!).WithManualProgressTimer(new ManualProgressTimerCore())
        );
    }



    [Fact]
    public void WithManualProgressTimer_when_transformer_is_null_throws_ArgumentNullException()
    {
        Assert.Throws<ArgumentNullException>
        (
            () => ((TransformerBase<int, int, Report>)null!).WithManualProgressTimer(new ManualProgressTimerCore())
        );
    }



    // ------------------------------------------------------------------
    // Loader / transformer overloads attach the timer and return the stage
    // ------------------------------------------------------------------

    [Fact]
    public async Task WithManualProgressTimer_loader_overload_attaches_and_returns_the_loader()
    {
        var timer = new ManualProgressTimerCore();
        var loader = new TestLoader<int>(collectItems: false);

        var returned = loader.WithManualProgressTimer(timer);

        Assert.Same(loader, returned);

        // Attached: a tick mid-run reaches the run's progress callback exactly once (#1460).
        var callbackCount = 0;
        var countAfterTick = -1;
        var progress = new SyncProgress<Report>(_ => callbackCount++);

        await loader.LoadAsync(TickingSource(timer, () => countAfterTick = callbackCount), progress);

        Assert.Equal(1, countAfterTick);
    }



    [Fact]
    public async Task WithManualProgressTimer_transformer_overload_attaches_and_returns_the_transformer()
    {
        var timer = new ManualProgressTimerCore();
        var transformer = new TestTransformer<int>();

        var returned = transformer.WithManualProgressTimer(timer);

        Assert.Same(transformer, returned);

        // Attached: a tick after the first item is pulled reaches the progress callback once (#1460).
        var callbackCount = 0;
        var progress = new SyncProgress<Report>(_ => callbackCount++);

        await using var enumerator = transformer.TransformAsync(new[] { 1, 2, 3 }.ToAsyncEnumerable(), progress).GetAsyncEnumerator();
        await enumerator.MoveNextAsync();   // starts the run; builds the progress timer
        timer.Tick();

        Assert.Equal(1, callbackCount);
    }



    // Yields 1, ticks the timer and records the callback count, then yields 2: a tick mid-run.
    private static async IAsyncEnumerable<int> TickingSource(ManualProgressTimerCore timer, Action afterTick)
    {
        yield return 1;
        await Task.Yield();
        timer.Tick();
        afterTick();
        yield return 2;
    }



    private sealed class SyncProgress<T> : IProgress<T>
    {
        private readonly Action<T> _handler;

        public SyncProgress(Action<T> handler) => _handler = handler;

        public void Report(T value) => _handler(value);
    }
}
