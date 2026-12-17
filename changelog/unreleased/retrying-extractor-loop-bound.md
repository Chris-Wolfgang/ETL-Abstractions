type: internal

`RetryingExtractor` states its attempt limit in the retry loop condition instead of looping without one, so the loop is visibly bounded.
