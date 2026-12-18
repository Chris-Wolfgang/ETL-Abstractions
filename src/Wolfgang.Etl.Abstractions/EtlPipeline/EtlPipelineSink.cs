using System;
using System.Collections.Generic;
using System.Runtime.CompilerServices;
using System.Threading;
using System.Threading.Tasks;


namespace Wolfgang.Etl.Abstractions;

/// <summary>
/// Internal <see cref="IEtlPipelineSink"/> that feeds the composed record stream into a
/// <see cref="LoaderBase{TDestination, TProgress}"/>, counting delivered records and reporting
/// <see cref="EtlPipelineProgress"/> along the way.
/// </summary>
internal sealed class EtlPipelineSink<T, TProgress> : IEtlPipelineSink
    where T : notnull
    where TProgress : notnull
{
    private readonly Func<EtlRunState, CancellationToken, IAsyncEnumerable<T>> _factory;
    private readonly LoaderBase<T, TProgress> _loader;
    private readonly IProgress<TProgress>? _loaderProgress;



    internal EtlPipelineSink
    (
        Func<EtlRunState, CancellationToken, IAsyncEnumerable<T>> factory,
        LoaderBase<T, TProgress> loader,
        IProgress<TProgress>? loaderProgress = null
    )
    {
        _factory = factory;
        _loader = loader;
        _loaderProgress = loaderProgress;
    }



    /// <inheritdoc/>
    public async Task RunAsync(IProgress<EtlPipelineProgress>? progress = null, CancellationToken token = default)
    {
        var state = new EtlRunState();

        // Surface the loader's error-item count into the snapshot too, summed with the source and any
        // transformer error counts so the pipeline total reflects every stage, not just the source.
        state.AddErrorCountReader(() => _loader.CurrentErrorItemCount);

        // LoadedItemCount is the loader's own count of loaded records, so the pipeline's snapshot and
        // the loader's progress always agree, whatever the loader skipped or stopped short of.
        state.SetLoadedCountReader(() => _loader.CurrentItemCount);

        var runFailed = false;

        try
        {
            // Composed inside the try: the factory calls each stage right away, and a stage that throws
            // there (already disposed, an eager Through delegate) must still get the final report (#1432).
            var stream = ReportInFlight(_factory(state, token), state, progress, token);

            if (_loaderProgress is null)
            {
                await _loader.LoadAsync(stream, token).ConfigureAwait(false);
            }
            else
            {
                await _loader.LoadAsync(stream, _loaderProgress, token).ConfigureAwait(false);
            }
        }
        catch
        {
            runFailed = true;
            throw;
        }
        finally
        {
            // In-flight snapshots are throttled, so the last one can trail the real counts. Send the
            // exact counts however the run ended — a failed or cancelled run is when they matter most.
            // On such a run the report must not replace the run's exception.
            if (progress is not null)
            {
                FinalProgressReport.Send(progress, state.Snapshot, runFailed);
            }
        }
    }



    private static async IAsyncEnumerable<T> ReportInFlight
    (
        IAsyncEnumerable<T> stream,
        EtlRunState state,
        IProgress<EtlPipelineProgress>? progress,
        [EnumeratorCancellation] CancellationToken token
    )
    {
        await foreach (var item in stream.ConfigureAwait(false))
        {
            // Stryker disable once Statement: equivalent in every reachable path — the pipeline head
            // (EtlPipelineImpl.CountExtracted) always runs the same ThrowIfCancellationRequested one
            // layer up (it is the sole source of this sink's stream), so removing this defence-in-depth
            // check cannot change observable cancellation behaviour. The head guard itself IS tested
            // directly — see EtlPipelineTests.AsAsyncEnumerable_honours_cancellation_at_the_head.
            token.ThrowIfCancellationRequested();

            // Throttled (#735): one snapshot for the first record, then at most one per
            // EtlRunState.ProgressReportInterval. RunAsync reports the exact final snapshot.
            if (progress is not null && state.IsProgressReportDue())
            {
                progress.Report(state.Snapshot());
            }

            yield return item;
        }
    }
}
