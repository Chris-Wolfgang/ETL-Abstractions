using System;
using System.Collections.Generic;
using System.Linq;
using System.Runtime.CompilerServices;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions.Tests.Unit.Models;
using Xunit;

namespace Wolfgang.Etl.Abstractions.Tests.Unit.BaseClassTests;

/// <summary>
/// The bulk <c>IncrementCurrentItemCount(int)</c> / <c>IncrementCurrentSkippedItemCount(int)</c> overloads (#475):
/// one interlocked add instead of <c>count</c> calls, for stages whose source skips or batches for them.
/// </summary>
public sealed class BulkIncrementTests
{
    private sealed class CountingExtractor : ExtractorBase<int, EtlProgress>
    {
        public DateTimeOffset? Started => StartedAt;

        public void AddItems(int count) => IncrementCurrentItemCount(count);

        public void AddSkipped(int count) => IncrementCurrentSkippedItemCount(count);

        protected override async IAsyncEnumerable<int> ExtractWorkerAsync([EnumeratorCancellation] CancellationToken token)
        {
            await Task.CompletedTask.ConfigureAwait(false);
            yield break;
        }

        protected override EtlProgress CreateProgressReport() => new(CurrentItemCount);
    }

    private sealed class CountingLoader : LoaderBase<int, EtlProgress>
    {
        public DateTimeOffset? Started => StartedAt;

        public void AddItems(int count) => IncrementCurrentItemCount(count);

        public void AddSkipped(int count) => IncrementCurrentSkippedItemCount(count);

        protected override Task LoadWorkerAsync(IAsyncEnumerable<int> items, CancellationToken token) => Task.CompletedTask;

        protected override EtlProgress CreateProgressReport() => new(CurrentItemCount);
    }

    private sealed class CountingTransformer : TransformerBase<int, int, EtlProgress>
    {
        public DateTimeOffset? Started => StartedAt;

        public void AddItems(int count) => IncrementCurrentItemCount(count);

        public void AddSkipped(int count) => IncrementCurrentSkippedItemCount(count);

        protected override async IAsyncEnumerable<int> TransformWorkerAsync(IAsyncEnumerable<int> items, [EnumeratorCancellation] CancellationToken token)
        {
            await Task.CompletedTask.ConfigureAwait(false);
            yield break;
        }

        protected override EtlProgress CreateProgressReport() => new(CurrentItemCount);
    }



    [Fact]
    public void IncrementCurrentItemCount_with_count_adds_the_count_in_one_step()
    {
        using var sut = new CountingExtractor();

        sut.AddItems(250);
        sut.AddItems(3);

        Assert.Equal(253, sut.CurrentItemCount);
    }



    [Fact]
    public void IncrementCurrentSkippedItemCount_with_count_adds_the_count_in_one_step()
    {
        using var sut = new CountingExtractor();

        sut.AddSkipped(10_000);

        Assert.Equal(10_000, sut.CurrentSkippedItemCount);
        Assert.Equal(0, sut.CurrentItemCount);
    }



    [Fact]
    public void Bulk_increment_with_zero_is_a_no_op_on_every_base()
    {
        using var extractor = new CountingExtractor();
        using var loader = new CountingLoader();
        using var transformer = new CountingTransformer();

        extractor.AddItems(0);
        extractor.AddSkipped(0);
        loader.AddItems(0);
        loader.AddSkipped(0);
        transformer.AddItems(0);
        transformer.AddSkipped(0);

        Assert.Equal(0, extractor.CurrentItemCount + extractor.CurrentSkippedItemCount);
        Assert.Equal(0, loader.CurrentItemCount + loader.CurrentSkippedItemCount);
        Assert.Equal(0, transformer.CurrentItemCount + transformer.CurrentSkippedItemCount);
    }



    [Fact]
    public void Bulk_increment_on_the_loader_and_transformer_bases_adds_the_count()
    {
        using var loader = new CountingLoader();
        using var transformer = new CountingTransformer();

        loader.AddItems(7);
        loader.AddSkipped(2);
        transformer.AddItems(11);
        transformer.AddSkipped(4);

        Assert.Equal((7, 2), (loader.CurrentItemCount, loader.CurrentSkippedItemCount));
        Assert.Equal((11, 4), (transformer.CurrentItemCount, transformer.CurrentSkippedItemCount));
    }



    [Fact]
    public void Bulk_increment_with_a_negative_count_throws_ArgumentOutOfRangeException_naming_count()
    {
        using var extractor = new CountingExtractor();
        using var loader = new CountingLoader();
        using var transformer = new CountingTransformer();

        Assert.Equal("count", ParamNameOfOutOfRange(extractor, static s => s.AddItems(-1)));
        Assert.Equal("count", ParamNameOfOutOfRange(extractor, static s => s.AddSkipped(-1)));
        Assert.Equal("count", ParamNameOfOutOfRange(loader, static s => s.AddItems(-1)));
        Assert.Equal("count", ParamNameOfOutOfRange(loader, static s => s.AddSkipped(-1)));
        Assert.Equal("count", ParamNameOfOutOfRange(transformer, static s => s.AddItems(-1)));
        Assert.Equal("count", ParamNameOfOutOfRange(transformer, static s => s.AddSkipped(-1)));
        Assert.Equal(0, extractor.CurrentItemCount + extractor.CurrentSkippedItemCount);
    }



    /// <summary>
    /// Runs <paramref name="call"/> on <paramref name="stage"/> and returns the
    /// <see cref="ArgumentException.ParamName"/> of the <see cref="ArgumentOutOfRangeException"/> it throws.
    /// The stage is passed in rather than captured, so no lambda closes over a <c>using</c> variable.
    /// </summary>
    private static string? ParamNameOfOutOfRange<TStage>(TStage stage, Action<TStage> call) =>
        Assert.Throws<ArgumentOutOfRangeException>(() => call(stage)).ParamName;



    [Fact]
    public void Bulk_increment_is_atomic_under_concurrent_callers()
    {
        using var sut = new CountingExtractor();

        // Parallel.For runs every iteration to completion before returning, so the captured `sut` is
        // still alive for the whole lambda; the disposed-closure inspection cannot see that.
        Parallel.For(0, 64, _ =>
        {
            for (var i = 0; i < 100; i++)
            {
                // ReSharper disable once AccessToDisposedClosure
                sut.AddItems(3);
                // ReSharper disable once AccessToDisposedClosure
                sut.AddSkipped(2);
            }
        });

        Assert.Equal(64 * 100 * 3, sut.CurrentItemCount);
        Assert.Equal(64 * 100 * 2, sut.CurrentSkippedItemCount);
    }


    [Fact]
    public async Task Bulk_increments_made_before_a_run_are_cleared_when_the_run_starts()
    {
        using var extractor = new CountingExtractor();
        using var loader = new CountingLoader();
        using var transformer = new CountingTransformer();
        var reports = 0;
        var progress = new SynchronousProgress<EtlProgress>(_ => reports++);

        extractor.AddItems(5);
        extractor.AddSkipped(5);
        loader.AddItems(5);
        loader.AddSkipped(5);
        transformer.AddItems(5);
        transformer.AddSkipped(5);

        // Each run resets the counters at start, so counts added beforehand do not leak into the run's totals.
        _ = await extractor.ExtractAsync(progress).ToListAsync();
        await loader.LoadAsync(AsyncEnumerable.Empty<int>(), progress);
        _ = await transformer.TransformAsync(AsyncEnumerable.Empty<int>(), progress).ToListAsync();

        Assert.Equal(0, extractor.CurrentItemCount + extractor.CurrentSkippedItemCount);
        Assert.Equal(0, loader.CurrentItemCount + loader.CurrentSkippedItemCount);
        Assert.Equal(0, transformer.CurrentItemCount + transformer.CurrentSkippedItemCount);
        Assert.True(reports >= 3, $"each stage reports at least once at completion; saw {reports}");
    }


    // The bulk overloads must mark the run as started exactly like the single-item ones do (the
    // progress report's StartedAt / Elapsed derive from it); one test per base per overload.

    [Fact]
    public void ExtractorBase_bulk_item_increment_records_the_run_start()
    {
        using var sut = new CountingExtractor();
        Assert.Null(sut.Started);

        sut.AddItems(2);

        Assert.NotNull(sut.Started);
    }


    [Fact]
    public void ExtractorBase_bulk_skipped_increment_records_the_run_start()
    {
        using var sut = new CountingExtractor();
        Assert.Null(sut.Started);

        sut.AddSkipped(2);

        Assert.NotNull(sut.Started);
    }


    [Fact]
    public void LoaderBase_bulk_item_increment_records_the_run_start()
    {
        using var sut = new CountingLoader();
        Assert.Null(sut.Started);

        sut.AddItems(2);

        Assert.NotNull(sut.Started);
    }


    [Fact]
    public void LoaderBase_bulk_skipped_increment_records_the_run_start()
    {
        using var sut = new CountingLoader();
        Assert.Null(sut.Started);

        sut.AddSkipped(2);

        Assert.NotNull(sut.Started);
    }


    [Fact]
    public void TransformerBase_bulk_item_increment_records_the_run_start()
    {
        using var sut = new CountingTransformer();
        Assert.Null(sut.Started);

        sut.AddItems(2);

        Assert.NotNull(sut.Started);
    }


    [Fact]
    public void TransformerBase_bulk_skipped_increment_records_the_run_start()
    {
        using var sut = new CountingTransformer();
        Assert.Null(sut.Started);

        sut.AddSkipped(2);

        Assert.NotNull(sut.Started);
    }
}
