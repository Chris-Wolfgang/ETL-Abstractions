using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions.Tests.Unit.BaseClassTests;
using Xunit;

namespace Wolfgang.Etl.Abstractions.Tests.Unit.EtlPipelineTests;

/// <summary>
/// The final pipeline report is promised however the run ends, including a stage that throws while
/// the pipeline is being composed (#1432).
/// </summary>
public sealed class EtlPipelineSinkComposeFailureTests
{
    [Fact]
    public async Task RunAsync_sends_a_final_report_when_the_extractor_is_already_disposed()
    {
        var extractor = new SeededExtractor<int>(new[] { 1, 2, 3 });
        extractor.Dispose();
        var reports = new List<EtlPipelineProgress>();
        var progress = new SynchronousProgress<EtlPipelineProgress>(reports.Add);

        await Assert.ThrowsAsync<ObjectDisposedException>
        (
            () => EtlPipeline
                .Create()
                .From(extractor)
                .To(new CollectingLoader<int>())
                .RunAsync(progress)
        );

        var report = Assert.Single(reports);
        Assert.Equal(0, report.ExtractedItemCount);
    }
}
