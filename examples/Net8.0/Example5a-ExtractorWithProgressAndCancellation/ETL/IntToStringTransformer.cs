using System.Runtime.CompilerServices;
using Wolfgang.Etl.Abstractions;

namespace Example5a_ExtractorWithProgressAndCancellation.ETL;

internal class IntToStringTransformer : ITransformWithProgressAndCancellationAsync<int, string, EtlProgress>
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



    public async IAsyncEnumerable<string> TransformAsync
        (
            IAsyncEnumerable<int> items
        )
    {
        ArgumentNullException.ThrowIfNull(items);

        Console.WriteLine($"{ConsoleColors.Green}Transforming{ConsoleColors.Reset} integers to strings asynchronously...\n");

        await foreach (var item in items)
        {
            Console.WriteLine($"Transforming integer {item} to string.");
            await Task.Delay(50); // Simulate some delay for transformation
            yield return item.ToString();
        }

        Console.WriteLine($"{ConsoleColors.Green}Transformation{ConsoleColors.Reset} completed.\n");
    }



    public async IAsyncEnumerable<string> TransformAsync
        (
            IAsyncEnumerable<int> items,
            [EnumeratorCancellation] CancellationToken token
        )
    {
        ArgumentNullException.ThrowIfNull(items);

        Console.WriteLine($"{ConsoleColors.Green}Transforming{ConsoleColors.Reset} integers to strings asynchronously...\n");

        await foreach (var item in items.WithCancellation(token))
        {
            // Throw exception if cancellation is requested
            // See Example3-WithGracefulCancellation for a more graceful cancellation approach
            token.ThrowIfCancellationRequested();

            Console.WriteLine($"Transforming integer {item} to string.");
            await Task.Delay(50, token); // Simulate some delay for transformation
            yield return item.ToString();
        }

        Console.WriteLine($"{ConsoleColors.Green}Transformation{ConsoleColors.Reset} completed.\n");
    }



    public IAsyncEnumerable<string> TransformAsync
        (
            IAsyncEnumerable<int> items,
            IProgress<EtlProgress> progress
        )
    {
        // Checked here, not in the iterator: an iterator body does not run until the first
        // MoveNextAsync, so a null argument would otherwise surface at the first await foreach.
        ArgumentNullException.ThrowIfNull(items);
        ArgumentNullException.ThrowIfNull(progress);

        return TransformWithProgressAsync(items, progress);
    }



    public IAsyncEnumerable<string> TransformAsync
    (
        IAsyncEnumerable<int> items,
        IProgress<EtlProgress> progress,
        CancellationToken token
    )
    {
        // Checked here, not in the iterator: an iterator body does not run until the first
        // MoveNextAsync, so a null argument would otherwise surface at the first await foreach.
        ArgumentNullException.ThrowIfNull(items);
        ArgumentNullException.ThrowIfNull(progress);

        return TransformWithProgressAndCancellationAsync(items, progress, token);
    }



    private async IAsyncEnumerable<string> TransformWithProgressAsync
        (
            IAsyncEnumerable<int> items,
            IProgress<EtlProgress> progress
        )
    {
        Console.WriteLine($"{ConsoleColors.Green}Transforming{ConsoleColors.Reset} integers to strings asynchronously...\n");

        // A box, not a local: the timer callback and the loop then share one object and no captured
        // local is written from two scopes.
        var count = new StrongBox<int>();
        var timer = new Timer
        (
            _ => progress.Report(new EtlProgress(Volatile.Read(ref count.Value))),
            state: null,
            TimeSpan.Zero,
            TimeSpan.FromMilliseconds(_progressInterval) // Use the configured progress interval
        );

        try
        {
            await foreach (var item in items)
            {
                Console.WriteLine($"Transforming integer {item} to string.");
                await Task.Delay(50); // Simulate some delay for transformation
                yield return item.ToString();
                Interlocked.Increment(ref count.Value);

            }
        }
        finally
        {
            // Stop the timer and wait for any in-flight callback before the final report, so no
            // periodic report can arrive after it.
            await timer.DisposeAsync();
        }

        progress.Report(new EtlProgress(Volatile.Read(ref count.Value))); // Report final count

        Console.WriteLine($"{ConsoleColors.Green}Transformation{ConsoleColors.Reset} completed.\n");
    }



    private async IAsyncEnumerable<string> TransformWithProgressAndCancellationAsync
    (
        IAsyncEnumerable<int> items,
        IProgress<EtlProgress> progress,
        [EnumeratorCancellation] CancellationToken token
    )
    {
        Console.WriteLine($"{ConsoleColors.Green}Transforming{ConsoleColors.Reset} integers to strings asynchronously...\n");

        // A box, not a local: the timer callback and the loop then share one object and no captured
        // local is written from two scopes.
        var count = new StrongBox<int>();
        var timer = new Timer
        (
            _ => progress.Report(new EtlProgress(Volatile.Read(ref count.Value))),
            state: null,
            TimeSpan.Zero,
            TimeSpan.FromMilliseconds(_progressInterval) // Use the configured progress interval
        );

        try
        {
            await foreach (var item in items)
            {
                // You can either throw an exception if cancellation is requested 
                // by calling token.ThrowIfCancellationRequested() at this point,

                // or gracefully handle it.
                if (token.IsCancellationRequested)
                {
                    Console.WriteLine($"{ConsoleColors.Red}Transformation cancelled{ConsoleColors.Reset}.");
                    yield break;
                }

                Console.WriteLine($"Transforming integer {item} to string.");
                await Task.Delay(50, CancellationToken.None); // Simulate some delay for transformation
                yield return item.ToString();
                Interlocked.Increment(ref count.Value);

            }
        }
        finally
        {
            // Stop the timer and wait for any in-flight callback before the final report, so no
            // periodic report can arrive after it.
            await timer.DisposeAsync();
        }

        progress.Report(new EtlProgress(Volatile.Read(ref count.Value))); // Report final count

        Console.WriteLine($"{ConsoleColors.Green}Transformation{ConsoleColors.Reset} completed.\n");
    }
}
