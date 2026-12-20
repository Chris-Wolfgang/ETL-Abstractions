using System;
using System.Collections.Generic;
using System.Threading;


namespace Wolfgang.Etl.Abstractions;

/// <summary>
/// Defines an asynchronous extractor interface for extracting data of type <typeparamref name="TSource"/>.
/// A class implementing this interface is intended to be the first step in an
/// ETL (Extract, Transform, Load) process.
/// </summary>
/// <typeparam name="TSource">Represents a single item from the source of the ETL</typeparam>
/// <typeparam name="TProgress">The value of the updated progress</typeparam>
/// <remarks>
/// The extractor is responsible for pulling data from a source, which could be a
/// database, file, API, web service or any other data source.  It is also responsible for
/// handling any exceptions that may occur during the extraction process, including
/// but not limited to network issues, data format errors, or source unavailability.
/// The extractor should be resilient and capable of retrying operations in case of
/// transient failures. The extracted data is returned as an asynchronous stream of
/// type TSource, allowing for efficient processing by the transformer and loader components
/// of the ETL pipeline. Ideally, the extractor should NOT do any transformation of the
/// data; its sole responsibility is to pull data from the source and provide it in its
/// raw form to the next step in the ETL process. However, occasionally, some minimal
/// transformation may be necessary to ensure the data is in a suitable format for further
/// processing. For example, if the data is being extracted from a CSV file the same
/// library that parses the CSV file may also bind the data to a specific type TSource. In this case
/// the pragmatic approach is to allow the extractor to perform this minimal transformation
/// </remarks>
public interface IExtractWithProgressAndCancellationAsync<out TSource, out TProgress> :
    IExtractWithCancellationAsync<TSource>,
    IExtractWithProgressAsync<TSource, TProgress>
    where TSource : notnull where TProgress : notnull
{
    /// <summary>
    /// Asynchronously extracts data of type <typeparamref name="TSource"/> from a source.
    /// </summary>
    /// <param name="progress">A provider for progress updates. A run that completes reports to it at least once, even over an empty source, because the run ends with a final report.</param>
    /// <param name="token">A CancellationToken to observe while waiting for the task to complete.</param>
    /// <returns>
    /// IAsyncEnumerable&lt;TSource&gt; - The sequence is empty when no data is available; a failure surfaces as an exception during enumeration.
    /// </returns>
    /// <remarks>
    /// The extractor should be able to handle cancellation requests gracefully.
    /// If the caller doesn't plan on cancelling the extraction, they can pass CancellationToken.None.
    /// </remarks>
    /// <exception cref="ArgumentNullException">The value of progress is null. Thrown when the method is called, before the sequence is enumerated.</exception>
    IAsyncEnumerable<TSource> ExtractAsync
    (
        IProgress<TProgress> progress,
        CancellationToken token
    );
}
