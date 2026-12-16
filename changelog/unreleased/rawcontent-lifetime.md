type: docs

`ItemErrorContext.RawContent` now documents that the delegate stays valid for the lifetime of the context, so a stage that supplies one must capture an immutable copy of the raw text.
