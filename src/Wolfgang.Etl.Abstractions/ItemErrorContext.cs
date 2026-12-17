using System;

namespace Wolfgang.Etl.Abstractions;

/// <summary>
/// Describes a single item that failed to process. It is passed to a stage's <c>OnItemError</c>
/// policy so the policy can record the failure (a "dead letter") and decide whether to
/// <see cref="ItemErrorAction.Skip"/> the item or <see cref="ItemErrorAction.Abort"/> the run.
/// </summary>
public sealed class ItemErrorContext
{
    /// <summary>
    /// Initialises a new <see cref="ItemErrorContext"/>.
    /// </summary>
    /// <param name="itemNumber">The 1-based ordinal of the failed item within the current run.</param>
    /// <param name="exception">The exception the item raised.</param>
    /// <param name="rawContent">
    /// An optional, lazily-evaluated accessor for the item's raw source text (a line, a fixed-width
    /// record, an XML element). It is a delegate rather than a value so a stage that would have to
    /// buffer or reconstruct the raw content pays that cost only if the policy actually reads it.
    /// It must stay valid for the lifetime of the context, not just for the policy call: a dead-letter
    /// policy keeps the context and may read it after the stage has moved on or been disposed. Capture
    /// an immutable copy of what it needs (the line's text, not a reader or a reused buffer).
    /// </param>
    /// <exception cref="ArgumentNullException"><paramref name="exception"/> is <see langword="null"/>.</exception>
    public ItemErrorContext(long itemNumber, Exception exception, Func<string?>? rawContent = null)
    {
        ItemNumber = itemNumber;
        Exception = exception ?? throw new ArgumentNullException(nameof(exception));
        RawContent = rawContent;
    }

    /// <summary>
    /// The 1-based position of the failed item in the stage's input for the current run, counting the items skipped by <c>SkipItemCount</c> (a stage that reads text may report its line or record number instead).
    /// </summary>
    public long ItemNumber { get; }

    /// <summary>
    /// The exception the item raised.
    /// </summary>
    public Exception Exception { get; }

    /// <summary>
    /// An optional, lazily-evaluated accessor for the item's raw source text, or
    /// <see langword="null"/> if the stage does not supply one. Invoke it to obtain the text.
    /// </summary>
    /// <remarks>
    /// The delegate is valid for the lifetime of the context: a stage that supplies one captures an
    /// immutable copy of the raw text, so a policy that stores the context (for example
    /// <c>ItemErrorPolicy.SkipAndDeadLetter</c>) can invoke it later, after the run has ended.
    /// </remarks>
    public Func<string?>? RawContent { get; }
}
