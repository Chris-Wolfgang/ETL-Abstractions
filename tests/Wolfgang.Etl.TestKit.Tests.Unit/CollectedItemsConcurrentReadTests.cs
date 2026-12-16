using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Xunit;

namespace Wolfgang.Etl.TestKit.Tests.Unit;

// #1448: GetCollectedItems / LoadedItems / Snapshot / Observed may be read mid-run from another thread
// (a progress callback on the timer thread). Each read must be a consistent prefix of what was loaded:
// element i is i. Before the buffers were locked, a reader could copy a slot that List<T>.Add had
// counted but not yet written, so the last element came back as default(T).
public class CollectedItemsConcurrentReadTests
{
    private const int ItemCount = 20_000;
    private const int Loads = 20;



    [Fact]
    public async Task GetCollectedItems_read_from_another_thread_mid_load_is_always_a_consistent_prefix()
    {
        var source = Enumerable.Range(0, ItemCount).ToList();
        var loader = new TestLoader<int>(collectItems: true);

        var problems = await ReadWhileRunningAsync
        (
            () => loader.GetCollectedItems()!,
            async () =>
            {
                for (var i = 0; i < Loads; i++)
                {
                    await loader.LoadAsync(new TestExtractor<int>(source).ExtractAsync());
                }
            }
        );

        Assert.Empty(problems);
    }



    [Fact]
    public async Task SnapshotTestLoader_LoadedItems_read_from_another_thread_mid_load_is_always_a_consistent_prefix()
    {
        var source = Enumerable.Range(0, ItemCount).ToList();
        var loader = new SnapshotTestLoader<int>();

        var problems = await ReadWhileRunningAsync
        (
            () => loader.LoadedItems,
            async () =>
            {
                for (var i = 0; i < Loads; i++)
                {
                    await loader.LoadAsync(new TestExtractor<int>(source).ExtractAsync());
                }
            }
        );

        Assert.Empty(problems);
    }



    private static async Task<List<string>> ReadWhileRunningAsync
    (
        System.Func<IReadOnlyList<int>> read,
        System.Func<Task> run
    )
    {
        var problems = new List<string>();
        using var done = new CancellationTokenSource();

        var reader = Task.Run
        (
            () =>
            {
                while (!done.IsCancellationRequested)
                {
                    var snapshot = read();
                    for (var i = 0; i < snapshot.Count; i++)
                    {
                        if (snapshot[i] != i)
                        {
                            problems.Add($"count={snapshot.Count}, snapshot[{i}]={snapshot[i]}");
                            break;
                        }
                    }
                }
            }
        );

        try
        {
            await run();
        }
        finally
        {
            done.Cancel();
            await reader;
        }

        return problems;
    }
}
