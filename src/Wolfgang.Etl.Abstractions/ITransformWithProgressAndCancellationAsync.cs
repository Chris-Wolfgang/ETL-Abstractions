using System;
using System.Collections.Generic;
using System.Threading;


namespace Wolfgang.Etl.Abstractions;

/// <summary>
/// Defines an asynchronous transformer interface for transforming data of type <typeparamref name="TSource"/> to <typeparamref name="TDestination"/>.
/// A class implementing this interface is intended to be the second step in an
/// ETL (Extract, Transform, Load) process.
/// </summary>
/// <typeparam name="TSource">Represents a single item from the source of the ETL</typeparam>
/// <typeparam name="TDestination">Represents a single item to be sent to the destination of the ETL</typeparam>
/// <typeparam name="TProgress">The value of the updated progress</typeparam>
/// <remarks>
/// The transformer is responsible for transforming data from source type to the destination type.
/// The transformation may involve converting data types, filtering, aggregating, and mapping data.
/// The transformer should be resilient and capable of handling any exceptions that may occur. The
/// data is provided as an asynchronous stream of type TSource, and returned as an asynchronous
/// stream of type TDestination allowing for efficient processing by the loader component.
/// Ideally, the transformer should do all the transformation of the data, including but not limited to
/// deserializing a string of JSON from a web service call and binding it to a specific type TDestination, or
/// serializing an object of type TSource to a string of JSON before passing it to the loader.
/// </remarks>
public interface ITransformWithProgressAndCancellationAsync<in TSource, out TDestination, out TProgress> :
    ITransformWithCancellationAsync<TSource, TDestination>,
    ITransformWithProgressAsync<TSource, TDestination, TProgress>
    where TSource : notnull where TDestination : notnull where TProgress : notnull
{
    /// <summary>
    /// Asynchronously transforms data of type <typeparamref name="TSource"/> to <typeparamref name="TDestination"/>.
    /// </summary>
    /// <param name="items">An asynchronous sequence of TSource items to be transformed.</param>
    /// <param name="progress">A provider for progress updates. A run that completes reports to it at least once, even over an empty source, because the run ends with a final report.</param>
    /// <param name="token">A CancellationToken to observe while waiting for the task to complete.</param>
    /// <returns>
    /// IAsyncEnumerable&lt;TDestination&gt; - The sequence is empty when no data is available; a failure surfaces as an exception during enumeration.
    /// </returns>
    /// <remarks>
    /// The transformer should be able to handle cancellation requests gracefully.
    /// If the caller doesn't plan on cancelling the transformation, they can pass CancellationToken.None.
    /// </remarks>
    /// <exception cref="ArgumentNullException">The value of items or progress is null. Thrown when the method is called, before the sequence is enumerated.</exception>
    IAsyncEnumerable<TDestination> TransformAsync
    (
        IAsyncEnumerable<TSource> items,
        IProgress<TProgress> progress,
        CancellationToken token
    );
}
