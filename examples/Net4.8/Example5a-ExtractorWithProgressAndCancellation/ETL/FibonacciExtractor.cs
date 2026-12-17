using System;
using System.Collections.Generic;
using System.Runtime.CompilerServices;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions;

namespace Example5a_ExtractorWithProgressAndCancellation.ETL;

internal class FibonacciExtractor : IExtractWithProgressAndCancellationAsync<int, EtlProgress>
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



    public async IAsyncEnumerable<int> ExtractAsync()
    {
        Console.WriteLine($"{ConsoleColors.Green}Extracting{ConsoleColors.Reset} Fibonacci numbers asynchronously...\n");

        var current = 1;
        var previous = 0;
        for (var x = 0; x < 10; ++x)
        {
            Console.WriteLine($"Extracting Fibonacci number {x + 1}: {current}");
            yield return current;
            var temp = current;
            current += previous;
            previous = temp;
            await Task.Delay(100); // Simulate asynchronous operation
        }

        Console.WriteLine($"{ConsoleColors.Green}Extraction{ConsoleColors.Reset} completed.\n");
    }



    public async IAsyncEnumerable<int> ExtractAsync([EnumeratorCancellation] CancellationToken token)
    {
        Console.WriteLine($"{ConsoleColors.Green}Extracting{ConsoleColors.Reset} Fibonacci numbers asynchronously...\n");

        var current = 1;
        var previous = 0;
        for (var x = 0; x < 10; ++x)
        {
            // Throw exception if cancellation is requested
            // See Example3-WithGracefulCancellation for a more graceful cancellation approach
            token.ThrowIfCancellationRequested();

            Console.WriteLine($"Extracting Fibonacci number {x + 1}: {current}");
            yield return current;
            var temp = current;
            current += previous;
            previous = temp;
            await Task.Delay(100, token); // Simulate asynchronous operation
        }

        Console.WriteLine($"{ConsoleColors.Green}Extraction{ConsoleColors.Reset} completed.\n");
    }



    public IAsyncEnumerable<int> ExtractAsync(IProgress<EtlProgress> progress)
    {
        // Checked here, not in the iterator: an iterator body does not run until the first
        // MoveNextAsync, so a null argument would otherwise surface at the first await foreach.
        if (progress == null)
        {
            throw new ArgumentNullException(nameof(progress));
        }

        return ExtractWithProgressAsync(progress);
    }



    public IAsyncEnumerable<int> ExtractAsync(IProgress<EtlProgress> progress, CancellationToken token)
    {
        // Checked here, not in the iterator: an iterator body does not run until the first
        // MoveNextAsync, so a null argument would otherwise surface at the first await foreach.
        if (progress == null)
        {
            throw new ArgumentNullException(nameof(progress));
        }

        return ExtractWithProgressAndCancellationAsync(progress, token);
    }



    private async IAsyncEnumerable<int> ExtractWithProgressAsync(IProgress<EtlProgress> progress)
    {
        Console.WriteLine($"{ConsoleColors.Green}Extracting{ConsoleColors.Reset} Fibonacci numbers asynchronously...\n");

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
            var current = 1;
            var previous = 0;
            for (var x = 0; x < 10; ++x)
            {
                Console.WriteLine($"Extracting Fibonacci number {x + 1}: {current}");
                yield return current;
                Interlocked.Increment(ref count.Value);

                var temp = current;
                current += previous;
                previous = temp;
                await Task.Delay(100); // Simulate asynchronous operation
            }
        }
        finally
        {
            // Stop the timer and wait for any in-flight callback before the final report, so no
            // periodic report can arrive after it. Dispose() alone does not wait for callbacks.
            timer.Change(Timeout.Infinite, Timeout.Infinite);
            using (var done = new ManualResetEvent(initialState: false))
            {
                timer.Dispose(done);
                done.WaitOne();
            }
        }

        progress.Report(new EtlProgress(Volatile.Read(ref count.Value))); // Report final count

        Console.WriteLine($"{ConsoleColors.Green}Extraction{ConsoleColors.Reset} completed.\n");
    }



    private async IAsyncEnumerable<int> ExtractWithProgressAndCancellationAsync(IProgress<EtlProgress> progress, [EnumeratorCancellation] CancellationToken token)
    {
        Console.WriteLine($"{ConsoleColors.Green}Extracting{ConsoleColors.Reset} Fibonacci numbers asynchronously...\n");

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
            var current = 1;
            var previous = 0;
            for (var x = 0; x < 10; ++x)
            {
                // You can either throw an exception if cancellation is requested 
                // by calling token.ThrowIfCancellationRequested() at this point,

                // or gracefully handle it.
                if (token.IsCancellationRequested)
                {
                    Console.WriteLine($"{ConsoleColors.Red}Extraction cancelled{ConsoleColors.Reset}.");
                    yield break;
                }

                Console.WriteLine($"Extracting Fibonacci number {x + 1}: {current}");
                yield return current;
                Interlocked.Increment(ref count.Value);

                var temp = current;
                current += previous;
                previous = temp;
                await Task.Delay(100, CancellationToken.None); // Simulate asynchronous operation
            }
        }
        finally
        {
            // Stop the timer and wait for any in-flight callback before the final report, so no
            // periodic report can arrive after it. Dispose() alone does not wait for callbacks.
            timer.Change(Timeout.Infinite, Timeout.Infinite);
            using (var done = new ManualResetEvent(initialState: false))
            {
                timer.Dispose(done);
                done.WaitOne();
            }
        }

        progress.Report(new EtlProgress(Volatile.Read(ref count.Value))); // Report final count

        Console.WriteLine($"{ConsoleColors.Green}Extraction{ConsoleColors.Reset} completed.\n");
    }
}
