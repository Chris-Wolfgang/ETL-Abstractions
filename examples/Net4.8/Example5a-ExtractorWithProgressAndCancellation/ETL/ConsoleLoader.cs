using System;
using System.Collections.Generic;
using System.Runtime.CompilerServices;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions;

namespace Example5a_ExtractorWithProgressAndCancellation.ETL;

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



    public async Task LoadAsync(IAsyncEnumerable<string> items)
    {
        if (items == null)
        {
            throw new ArgumentNullException(nameof(items));
        }

        Console.WriteLine($"{ConsoleColors.Green}Loading{ConsoleColors.Reset} data to console asynchronously...\n");

        await foreach (var item in items)
        {
            Console.WriteLine($"Loading item: {item}\n");
            await Task.Delay(50); // Simulate some delay for loading
        }

        Console.WriteLine($"{ConsoleColors.Green}Loading{ConsoleColors.Reset} completed.\n");
    }



    public async Task LoadAsync(IAsyncEnumerable<string> items, CancellationToken token)
    {

        if (items == null)
        {
            throw new ArgumentNullException(nameof(items));
        }

        Console.WriteLine($"{ConsoleColors.Green}Loading{ConsoleColors.Reset} data to console asynchronously...\n");

        await foreach (var item in items.WithCancellation(token))
        {
            // You can either throw an exception if cancellation is requested 
            // by calling token.ThrowIfCancellationRequested() at this point,

            // or gracefully handle it.
            if (token.IsCancellationRequested)
            {
                Console.WriteLine($"{ConsoleColors.Red}Loading cancelled{ConsoleColors.Reset}.");
                return;
            }

            Console.WriteLine($"Loading item: {item}\n");
            await Task.Delay(50, CancellationToken.None); // Simulate some delay for loading
        }

        Console.WriteLine($"{ConsoleColors.Green}Loading{ConsoleColors.Reset} completed.\n");
    }



    public async Task LoadAsync(IAsyncEnumerable<string> items, IProgress<EtlProgress> progress)
    {
        if (items == null)
        {
            throw new ArgumentNullException(nameof(items));
        }

        if (progress == null)
        {
            throw new ArgumentNullException(nameof(progress));
        }

        Console.WriteLine($"{ConsoleColors.Green}Loading{ConsoleColors.Reset} data to console asynchronously...\n");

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
                Console.WriteLine($"Loading item: {item}\n");
                await Task.Delay(50); // Simulate some delay for loading
                Interlocked.Increment(ref count.Value);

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


        Console.WriteLine($"{ConsoleColors.Green}Loading{ConsoleColors.Reset} completed.\n");
    }



    public async Task LoadAsync(IAsyncEnumerable<string> items, IProgress<EtlProgress> progress, CancellationToken token)
    {
        if (items == null)
        {
            throw new ArgumentNullException(nameof(items));
        }

        if (progress == null)
        {
            throw new ArgumentNullException(nameof(progress));
        }

        Console.WriteLine($"{ConsoleColors.Green}Loading{ConsoleColors.Reset} data to console asynchronously...\n");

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
                token.ThrowIfCancellationRequested();

                Console.WriteLine($"Loading item: {item}\n");
                await Task.Delay(50, token); // Simulate some delay for loading
                Interlocked.Increment(ref count.Value);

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


        Console.WriteLine($"{ConsoleColors.Green}Loading{ConsoleColors.Reset} completed.\n");
    }

}
