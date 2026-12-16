using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions;
using Xunit;

namespace Wolfgang.Etl.TestKit.Tests.Unit;

// #1458: a double disposed after its run was requested but before the run built its progress
// timer must not wire the injected timer's tick handler, or ticks reach the progress sink
// after Dispose has returned.
public class TickAfterDisposeTests
{
    public static TheoryData<string> LazyDoubles => new() { "TestExtractor", "FaultyExtractor", "TestTransformer", "FaultyTransformer" };



    [Theory]
    [MemberData(nameof(LazyDoubles))]
    public async Task A_tick_after_Dispose_does_not_reach_the_progress_sink(string kind)
    {
        var timer = new CountingProgressTimer();
        var reports = 0;
        var progress = new CallbackProgress(() => reports++);
        var (sut, run) = Create(kind, timer, progress);

        sut.Dispose();

        var enumerator = run.GetAsyncEnumerator();
        try
        {
            try
            {
                await enumerator.MoveNextAsync();
            }
            catch (ObjectDisposedException)
            {
                // Either outcome is allowed for the run itself; the tick is what is under test.
            }

            var before = reports;
            timer.Fire();

            Assert.Equal(before, reports);
            Assert.Equal(0, timer.SubscriberCount);
        }
        finally
        {
            await enumerator.DisposeAsync();
        }
    }



    public static TheoryData<string> AllDoubles => new() { "TestExtractor", "FaultyExtractor", "TestTransformer", "FaultyTransformer", "TestLoader", "FaultyLoader" };



    // A timer whose Elapsed removal is lost stands in for a subscription that raced Dispose:
    // the handler stays attached, so it has to check for itself that the double was disposed.
    [Theory]
    [MemberData(nameof(AllDoubles))]
    public async Task A_handler_still_attached_after_Dispose_does_not_report(string kind)
    {
        var timer = new StickyTimer();
        var reports = 0;
        var progress = new CallbackProgress(() => reports++);

        IDisposable sut;
        if (string.Equals(kind, "TestLoader", StringComparison.Ordinal) || string.Equals(kind, "FaultyLoader", StringComparison.Ordinal))
        {
            var loader = string.Equals(kind, "TestLoader", StringComparison.Ordinal)
                ? (LoaderBase<int, Report>)new TimedTestLoader(timer)
                : new TimedFaultyLoader(timer);
            await loader.LoadAsync(new[] { 1, 2, 3 }.ToAsyncEnumerable(), progress);
            sut = loader;
        }
        else
        {
            var (stage, run) = Create(kind, timer, progress);
            await foreach (var _ in run)
            {
            }

            sut = stage;
        }

        Assert.Equal(1, timer.SubscriberCount);
        sut.Dispose();

        var before = reports;
        timer.Fire();

        Assert.Equal(before, reports);
    }



    private static (IDisposable Sut, IAsyncEnumerable<int> Run) Create(string kind, IProgressTimer timer, IProgress<Report> progress)
    {
        var items = new[] { 1, 2, 3 };
        switch (kind)
        {
            case "TestExtractor":
            {
                var sut = new TimedTestExtractor(items, timer);
                return (sut, sut.ExtractAsync(progress));
            }

            case "FaultyExtractor":
            {
                var sut = new TimedFaultyExtractor(items, timer);
                return (sut, sut.ExtractAsync(progress));
            }

            case "TestTransformer":
            {
                var sut = new TimedTestTransformer(timer);
                return (sut, sut.TransformAsync(items.ToAsyncEnumerable(), progress));
            }

            default:
            {
                var sut = new TimedFaultyTransformer(timer);
                return (sut, sut.TransformAsync(items.ToAsyncEnumerable(), progress));
            }
        }
    }



    private sealed class CallbackProgress : IProgress<Report>
    {
        private readonly Action _onReport;

        public CallbackProgress(Action onReport) => _onReport = onReport;

        public void Report(Report value) => _onReport();
    }



    private sealed class StickyTimer : IProgressTimer
    {
        private Action? _handlers;

        public event Action? Elapsed
        {
            add => _handlers += value;
            remove
            {
                // Lost on purpose: the subscription outlives Dispose.
            }
        }

        public int SubscriberCount => _handlers?.GetInvocationList().Length ?? 0;

        public void Fire() => _handlers?.Invoke();

        public void Start(int intervalMilliseconds)
        {
        }

        public void StopTimer()
        {
        }

        public void Dispose()
        {
        }
    }



    private sealed class TimedTestLoader : TestLoader<int>
    {
        public TimedTestLoader(IProgressTimer timer) : base(collectItems: false, timer) { }
    }



    private sealed class TimedFaultyLoader : FaultyLoader<int>
    {
        public TimedFaultyLoader(IProgressTimer timer) : base(collectItems: false, timer) { }
    }



    private sealed class TimedTestExtractor : TestExtractor<int>
    {
        public TimedTestExtractor(IEnumerable<int> items, IProgressTimer timer) : base(items, timer) { }
    }



    private sealed class TimedFaultyExtractor : FaultyExtractor<int>
    {
        public TimedFaultyExtractor(IEnumerable<int> items, IProgressTimer timer) : base(items, timer) { }
    }



    private sealed class TimedTestTransformer : TestTransformer<int>
    {
        public TimedTestTransformer(IProgressTimer timer) : base(timer) { }
    }



    private sealed class TimedFaultyTransformer : FaultyTransformer<int>
    {
        public TimedFaultyTransformer(IProgressTimer timer) : base(timer) { }
    }
}
