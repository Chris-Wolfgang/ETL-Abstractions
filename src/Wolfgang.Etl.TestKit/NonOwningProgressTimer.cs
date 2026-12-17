using System;
using Wolfgang.Etl.Abstractions;

namespace Wolfgang.Etl.TestKit;

/// <summary>
/// Hands a caller-owned (injected) <see cref="IProgressTimer"/> to a stage without handing over its
/// lifetime. The base stages dispose the timer that <c>CreateProgressTimer</c> returns at the end of
/// every run; disposing this wrapper only stops the inner timer, so the same injected timer keeps
/// working when the double is run again (#1444).
/// </summary>
internal sealed class NonOwningProgressTimer : IProgressTimer
{
    private readonly IProgressTimer _inner;



    /// <summary>
    /// Initialises a new <see cref="NonOwningProgressTimer"/> over <paramref name="inner"/>.
    /// </summary>
    /// <param name="inner">The caller-owned timer.</param>
    internal NonOwningProgressTimer(IProgressTimer inner) => _inner = inner;



    /// <inheritdoc/>
    public event Action? Elapsed
    {
        add => _inner.Elapsed += value;
        remove => _inner.Elapsed -= value;
    }



    /// <inheritdoc/>
    public void Start(int intervalMilliseconds) => _inner.Start(intervalMilliseconds);



    /// <inheritdoc/>
    public void StopTimer() => _inner.StopTimer();



    /// <summary>
    /// Stops the inner timer but leaves it undisposed: the caller that injected it owns it.
    /// </summary>
    public void Dispose() => _inner.StopTimer();
}
