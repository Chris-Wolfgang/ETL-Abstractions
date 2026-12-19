using System;
using System.Collections.Generic;
using System.Linq;
using System.Runtime.CompilerServices;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Coyote;
using Microsoft.Coyote.Specifications;
using Microsoft.Coyote.SystematicTesting;
using Wolfgang.Etl.Abstractions;
using Xunit;

namespace Wolfgang.Etl.TestKit.Tests.Concurrency;

/// <summary>
/// Systematic concurrency tests (#126) using Microsoft Coyote. Each test hands a
/// racy scenario to Coyote's <see cref="TestingEngine"/>, which replays it under
/// many controlled thread interleavings and fails if any schedule violates the
/// invariant — surfacing races that a single-run test would miss because it only
/// ever observes one schedule.
/// </summary>
/// <remarks>
/// The scenarios use only the public API and exercise the concurrency the doubles
/// must tolerate (the exact shapes called out in the issue): a cancellation token
/// cancelled while an enumeration is in flight, and a <c>Dispose</c> racing an
/// in-flight enumeration. For Coyote to control the Task schedule, this assembly
/// is rewritten by <c>coyote rewrite</c> in the concurrency workflow; run
/// un-rewritten it still executes but explores far fewer schedules.
/// </remarks>
public sealed class ConcurrencyTests
{
    private const int Iterations = 500;
    private const int ItemCount = 8;

    // Schedules, across one RunSystematic call, whose enumeration ended mid-stream
    // (0 < observed < ItemCount). Proves the explored interleavings reach inside the
    // enumeration rather than only before or after it (#1459).
    private static int _midStreamOutcomes;

    // True while the current thread is inside a RaisableTimer.RaiseElapsed that began after
    // Dispose had returned, so the progress callback can tell such a tick's report from the
    // run's own final report and from a tick that was already in flight.
    [ThreadStatic]
    private static bool _tickStartedAfterDispose;

    [Fact]
    public void Cancellation_during_enumeration_is_race_safe()
    {
        RunSystematic(CancellationScenario);
    }



    [Fact]
    public void Dispose_racing_enumeration_is_race_safe()
    {
        RunSystematic(DisposeDuringEnumerationScenario);
    }



    [Fact]
    public void Progress_timer_tick_racing_Dispose_is_race_safe()
    {
        RunSystematic(TickRacingDisposeScenario, requireMidStream: false);
    }



    // The races' extremes, pinned deterministically so every outcome the
    // scenarios accept is exercised on every run, whichever side wins the race.

    [Fact]
    public async Task DrainAsync_when_never_cancelled_or_disposed_yields_every_item()
    {
        using var extractor = new TestExtractor<int>(Enumerable.Range(0, ItemCount));

        var (observed, fault) = await DrainAsync(() => extractor.ExtractAsync());

        Assert.Null(fault);
        Assert.Equal(ItemCount, observed);
    }



    [Fact]
    public async Task DrainAsync_when_cancelled_before_enumeration_reports_OperationCanceledException()
    {
        using var cts = new CancellationTokenSource();
        using var extractor = new TestExtractor<int>(Enumerable.Range(0, ItemCount));
        cts.Cancel();

        var (observed, fault) = await DrainAsync(() => extractor.ExtractAsync(cts.Token));

        Assert.IsAssignableFrom<OperationCanceledException>(fault);
        Assert.Equal(0, observed);
    }



    [Fact]
    public async Task DrainAsync_when_disposed_before_enumeration_reports_ObjectDisposedException()
    {
        var extractor = new TestExtractor<int>(Enumerable.Range(0, ItemCount));
        extractor.Dispose();

        var (observed, fault) = await DrainAsync(() => extractor.ExtractAsync());

        Assert.IsType<ObjectDisposedException>(fault);
        Assert.Equal(0, observed);
    }



    // A cancellation arriving concurrently with enumeration must surface as a
    // clean OperationCanceledException (or simply complete) — never a torn state,
    // an unexpected exception type, or a hang.
    private static async Task CancellationScenario()
    {
        using var cts = new CancellationTokenSource();
        var extractor = new TestExtractor<int>(Enumerable.Range(0, ItemCount));

        var token = cts.Token;

        // Both tasks are awaited before extractor.Dispose() below, so the captured extractor is still
        // alive whenever the closure runs; the disposed-closure inspection cannot see that.
        // ReSharper disable once AccessToDisposedClosure
        var enumerate = Task.Run(() => DrainAsync(() => extractor.ExtractAsync(token)));
        var cancel = Task.Run(cts.Cancel);

        await Task.WhenAll(enumerate, cancel);
        extractor.Dispose();

        var (observed, fault) = await enumerate;
        CountMidStream(observed);
        Specification.Assert
        (
            fault is null or OperationCanceledException,
            "Cancellation surfaced as an unexpected exception: {0}",
            fault
        );
    }



    // Dispose racing an in-flight enumeration must either let the enumeration
    // finish or surface ObjectDisposedException — never any other exception.
    private static async Task DisposeDuringEnumerationScenario()
    {
        var extractor = new TestExtractor<int>(Enumerable.Range(0, ItemCount));

        var seen = new StrongBox<int>();

        var enumerate = Task.Run(() => DrainAsync(() => extractor.ExtractAsync(), seen));
        var dispose = Task.Run
        (
            () =>
            {
                // A Dispose mid-run does not stop the enumeration (it may finish), so the
                // mid-stream evidence here is where the enumeration was when Dispose ran.
                CountMidStream(Volatile.Read(ref seen.Value));
                extractor.Dispose();
            }
        );

        await Task.WhenAll(enumerate, dispose);

        var fault = (await enumerate).Fault;
        Specification.Assert
        (
            fault is null or ObjectDisposedException,
            "Dispose racing enumeration surfaced an unexpected exception: {0}",
            fault
        );
    }



    // An injected progress timer ticking while the extractor is disposed mid-run (#1458): the
    // race the project's csproj names. Dispose unsubscribes the tick handler, so once Dispose
    // has returned a tick that starts must not reach the progress callback; and neither the run nor the
    // ticks may surface anything but ObjectDisposedException.
    private static async Task TickRacingDisposeScenario()
    {
        var timer = new RaisableTimer();

        // Started up front, as the base CreateProgressTimer does; FaultyExtractor returns an
        // injected timer as it is.
        timer.Start(intervalMilliseconds: 1);
        var extractor = new TimerInjectedExtractor(Enumerable.Range(0, ItemCount), timer);
        var disposed = new StrongBox<bool>();
        var reportsAfterDispose = new StrongBox<int>();
        var progress = new CallbackProgress
        (
            () => Interlocked.Add(ref reportsAfterDispose.Value, _tickStartedAfterDispose ? 1 : 0)
        );

        var enumerate = Task.Run(() => DrainAsync(() => extractor.ExtractAsync(progress)));

        // The tick task needs only the raise action, not the timer that is disposed after Task.WhenAll.
        Action raiseElapsed = timer.RaiseElapsed;
        var tick = Task.Run
        (
            async () =>
            {
                for (var i = 0; i < 3; i++)
                {
                    // A tick already in flight when Dispose runs may still finish its report (the
                    // event invocation list was read first); only a tick that starts after
                    // Dispose returned must find no handler.
                    _tickStartedAfterDispose = Volatile.Read(ref disposed.Value);
                    try
                    {
                        raiseElapsed();
                    }
                    finally
                    {
                        _tickStartedAfterDispose = false;
                    }

                    await Task.Yield();
                }
            }
        );
        var dispose = Task.Run
        (
            () =>
            {
                extractor.Dispose();
                Volatile.Write(ref disposed.Value, true);
            }
        );

        await Task.WhenAll(enumerate, tick, dispose);

        // Disposed only once every task that captured it has finished.
        timer.Dispose();

        var fault = (await enumerate).Fault;
        Specification.Assert
        (
            fault is null or ObjectDisposedException,
            "Dispose racing a progress-timer tick surfaced an unexpected exception: {0}",
            fault
        );
        Specification.Assert
        (
            Volatile.Read(ref reportsAfterDispose.Value) == 0,
            "A progress-timer tick reached the progress callback after Dispose had returned."
        );
    }



    // Starts and enumerates to the end, returning how many items were seen and
    // what ended the enumeration (ExtractAsync itself throws when the extractor
    // is already disposed, so the call happens inside the try), so the scenarios never branch on which side of
    // the race won.
    private static async Task<(int Observed, Exception? Fault)> DrainAsync
    (
        Func<IAsyncEnumerable<int>> extract,
        StrongBox<int>? seen = null
    )
    {
        var observed = 0;
        try
        {
            await foreach (var _ in extract())
            {
                observed++;
                if (seen is not null)
                {
                    Volatile.Write(ref seen.Value, observed);
                }

                // TestExtractor completes every MoveNextAsync synchronously over an in-memory
                // source. An explicit yield per item gives the scheduler a point inside the
                // enumeration that does not depend on how the extractor completes (#1459). Afterwards
                // RunSystematic checks that some schedule really lands mid-stream.
                await Task.Yield();
            }

            return (observed, null);
        }
        catch (Exception ex)
        {
            return (observed, ex);
        }
    }



    // Runs the scenario under Coyote's TestingEngine. When the coyote workflow
    // has rewritten the assembly (COYOTE_REWRITTEN=1), Coyote controls the Task
    // schedule and explores interleavings systematically. Un-rewritten (the
    // normal PR sweep) it cannot control the schedule, so it runs in systematic
    // fuzzing mode instead, which perturbs timing without needing the rewrite.
    private static void CountMidStream(int observed)
    {
        // Branch-free, so a run in which no schedule lands mid-stream still executes every line.
        var midStream = observed > 0 && observed < ItemCount ? 1 : 0;
        Interlocked.Add(ref _midStreamOutcomes, midStream);
    }



    private static void RunSystematic(Func<Task> scenario, bool requireMidStream = true)
    {
        Interlocked.Exchange(ref _midStreamOutcomes, 0);

        var rewritten = string.Equals(Environment.GetEnvironmentVariable("COYOTE_REWRITTEN"), "1", StringComparison.Ordinal);
        var configuration = Configuration.Create()
            .WithTestingIterations(Iterations)
            .WithMaxSchedulingSteps(500)
            .WithSystematicFuzzingEnabled(!rewritten);

        using var engine = TestingEngine.Create(configuration, scenario);
        engine.Run();

        var report = engine.TestReport;
        Assert.True
        (
            report.NumOfFoundBugs == 0,
            "Coyote found a concurrency bug: " + report.BugReports.FirstOrDefault()
        );

        // Under the rewrite Coyote controls the schedule, so a scenario whose race can only
        // land before or after the enumeration explores nothing worth 500 iterations. The
        // un-rewritten fuzzing run cannot promise a mid-stream schedule, so it passes the check.
        Assert.True
        (
            !rewritten || !requireMidStream || Volatile.Read(ref _midStreamOutcomes) > 0,
            "No explored schedule ended mid-stream; the race never reached inside the enumeration."
        );
    }


    // An IProgressTimer whose ticks the scenario raises itself.
    private sealed class RaisableTimer : IProgressTimer
    {
        public event Action? Elapsed;

        public void Start(int intervalMilliseconds)
        {
        }

        public void StopTimer()
        {
        }

        public void RaiseElapsed() => Elapsed?.Invoke();

        public void Dispose()
        {
        }
    }



    // FaultyExtractor with an injected timer, through its protected test constructor: the
    // double whose Elapsed wiring and Dispose unsubscription #1458 names.
    private sealed class TimerInjectedExtractor : FaultyExtractor<int>
    {
        public TimerInjectedExtractor(IEnumerable<int> items, IProgressTimer timer)
            : base(items, timer)
        {
        }
    }



    private sealed class CallbackProgress : IProgress<Report>
    {
        private readonly Action _onReport;

        public CallbackProgress(Action onReport) => _onReport = onReport;

        public void Report(Report value) => _onReport();
    }
}
