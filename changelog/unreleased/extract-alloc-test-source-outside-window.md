type: internal

`AllocationRegressionTests.ExtractAsync_does_not_allocate_per_item` allocates its source arrays before the measured window. Building them inside it charged a fixed 4 B/item to the extractor and made the test flaky on CI runners.
