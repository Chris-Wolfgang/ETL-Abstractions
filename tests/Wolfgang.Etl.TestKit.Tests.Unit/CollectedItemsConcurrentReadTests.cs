using System.Collections.Generic;
using System.Linq;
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

        var reads = await ReadWhileRunningAsync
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

        Assert.All
        (
            reads,
            r => Assert.Equal(r.Count, r.ConsistentPrefix)
        );
    }



    [Fact]
    public async Task SnapshotTestLoader_LoadedItems_read_from_another_thread_mid_load_is_always_a_consistent_prefix()
    {
        var source = Enumerable.Range(0, ItemCount).ToList();
        var loader = new SnapshotTestLoader<int>();

        var reads = await ReadWhileRunningAsync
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

        Assert.All
        (
            reads,
            r => Assert.Equal(r.Count, r.ConsistentPrefix)
        );
    }



    private static async Task<List<(int Count, int ConsistentPrefix)>> ReadWhileRunningAsync
    (
        System.Func<IReadOnlyList<int>> read,
        System.Func<Task> run
    )
    {
        // The loads run on the thread pool while this method reads on its own thread. Every read is
        // recorded (its length and how many leading elements hold their own index) and checked by the
        // caller, so no line here runs only when the buffers misbehave.
        var reads = new List<(int Count, int ConsistentPrefix)>();
        var running = Task.Run(run);

        do
        {
            var snapshot = read();
            var consistent = 0;
            while (consistent < snapshot.Count && snapshot[consistent] == consistent)
            {
                consistent++;
            }

            reads.Add((snapshot.Count, consistent));
        }
        while (!running.IsCompleted);

        await running;

        return reads;
    }
}
