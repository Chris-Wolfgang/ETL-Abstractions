using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions.Tests.Unit.Models;
using Xunit;

namespace Wolfgang.Etl.Abstractions.Tests.Unit.BaseClassTests;

/// <summary>
/// A worker that throws synchronously (before it returns its sequence) must surface its own
/// exception even when the final progress report also throws (#1431). The loader has the same
/// guarantee; these cover the extractor and the transformer.
/// </summary>
public sealed class SynchronousWorkerFailureFinalReportTests
{
    [Fact]
    public async Task Extractor_with_a_synchronously_throwing_worker_and_a_throwing_report_surfaces_the_worker_exception()
    {
        var extractor = new SyncThrowingExtractor();
        var progress = new SynchronousProgress<EtlProgress>(_ => { });

        var exception = await Assert.ThrowsAsync<FileNotFoundException>
        (
            async () => await extractor.ExtractAsync(progress).ToListAsync()
        );

        Assert.Equal("worker", exception.Message);
    }



    [Fact]
    public async Task Transformer_with_a_synchronously_throwing_worker_and_a_throwing_report_surfaces_the_worker_exception()
    {
        var transformer = new SyncThrowingTransformer();
        var progress = new SynchronousProgress<EtlProgress>(_ => { });
        var items = Array.Empty<int>().ToAsyncEnumerable();

        var exception = await Assert.ThrowsAsync<FileNotFoundException>
        (
            async () => await transformer.TransformAsync(items, progress).ToListAsync()
        );

        Assert.Equal("worker", exception.Message);
    }



    private sealed class SyncThrowingExtractor : ExtractorBase<int, EtlProgress>
    {
        // Not an iterator: the exception leaves the call itself, before any enumeration.
        protected override IAsyncEnumerable<int> ExtractWorkerAsync(CancellationToken token) =>
            throw new FileNotFoundException("worker");



        protected override EtlProgress CreateProgressReport() =>
            throw new InvalidOperationException("report");
    }



    private sealed class SyncThrowingTransformer : TransformerBase<int, int, EtlProgress>
    {
        // Not an iterator: the exception leaves the call itself, before any enumeration.
        protected override IAsyncEnumerable<int> TransformWorkerAsync(IAsyncEnumerable<int> items, CancellationToken token) =>
            throw new FileNotFoundException("worker");



        protected override EtlProgress CreateProgressReport() =>
            throw new InvalidOperationException("report");
    }
}
