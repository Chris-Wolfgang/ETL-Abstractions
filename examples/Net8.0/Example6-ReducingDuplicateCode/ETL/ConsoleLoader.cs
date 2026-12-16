using System.Runtime.CompilerServices;
using Wolfgang.Etl.Abstractions;

namespace Example6_ReducingDuplicateCode.ETL;

internal class ConsoleLoader : ILoadWithProgressAndCancellationAsync<string, EtlProgress>
{


    private int _progressInterval = 1_000;

    /// <summary>
    /// The number of milliseconds between progress updates.
    /// </summary>
    /// <exception cref="ArgumentOutOfRangeException">Value cannot be less than 1.</exception>
    public int ProgressInterval
    {
        get => _progressInterval;
        set
        {
            if (value < 1)
            {
                throw new ArgumentOutOfRangeException(nameof(value), "Progress interval must be greater than 0.");
            }
            _progressInterval = value;
        }
    }



    public Task LoadAsync(IAsyncEnumerable<string> items)
    {
        ArgumentNullException.ThrowIfNull(items);

        return WorkerAsync(items, progress: null, CancellationToken.None);
    }



    public Task LoadAsync(IAsyncEnumerable<string> items, CancellationToken token)
    {

        ArgumentNullException.ThrowIfNull(items);

        return WorkerAsync(items, progress: null, token);
    }



    public Task LoadAsync(IAsyncEnumerable<string> items, IProgress<EtlProgress> progress)
    {
        ArgumentNullException.ThrowIfNull(items);
        ArgumentNullException.ThrowIfNull(progress);

        return WorkerAsync(items, progress, CancellationToken.None);
    }



    public Task LoadAsync(IAsyncEnumerable<string> items, IProgress<EtlProgress> progress, CancellationToken token)
    {
        ArgumentNullException.ThrowIfNull(items);
        ArgumentNullException.ThrowIfNull(progress);

        return WorkerAsync(items, progress, token);
    }



    private async Task WorkerAsync
    (
        IAsyncEnumerable<string> items,
        IProgress<EtlProgress>? progress,
        CancellationToken token
    )
    {
        ArgumentNullException.ThrowIfNull(items);

        Console.WriteLine($"{ConsoleColors.Green}Loading{ConsoleColors.Reset} data to console asynchronously...\n");

        // A box, not a local: the timer callback and the loop then share one object and no captured
        // local is written from two scopes.
        var count = new StrongBox<int>();
        var timer = new Timer
        (
            _ => progress?.Report(new EtlProgress(Volatile.Read(ref count.Value))),
            state: null,
            TimeSpan.Zero,
            TimeSpan.FromMilliseconds(_progressInterval) // Use the configured progress interval
        );

        try
        {
            await foreach (var item in items.WithCancellation(token))
            {
                token.ThrowIfCancellationRequested();

                Console.WriteLine($"Loading item: {item}\n");
                await Task.Delay(50, token).ConfigureAwait(false); // Simulate some delay for loading
                Interlocked.Increment(ref count.Value);

            }
        }
        finally
        {
            // Stop the timer and wait for any in-flight callback before the final report, so no
            // periodic report can arrive after it.
            await timer.DisposeAsync().ConfigureAwait(false);
        }

        progress?.Report(new EtlProgress(Volatile.Read(ref count.Value))); // Report final count


        Console.WriteLine($"{ConsoleColors.Green}Loading{ConsoleColors.Reset} completed.\n");
    }


}
