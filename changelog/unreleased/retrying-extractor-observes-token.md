type: fix

`RetryingExtractor` now observes cancellation while it yields its buffered items, and its docs say that its counters run ahead of delivery because of the buffering.
