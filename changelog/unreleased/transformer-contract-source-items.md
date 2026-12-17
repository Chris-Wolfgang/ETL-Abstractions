type: feature

The TestKit.Xunit transformer contract suites gain a virtual `CreateSourceItems()` (default: `CreateExpectedItems()`), so a transformer that changes its items can run them: the source is fed in and the output is compared with the expected items.
