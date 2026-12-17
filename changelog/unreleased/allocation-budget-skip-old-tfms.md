type: fix

`AllocationBudgetContractTests` now reports its budget test as skipped on the package's `net462`, `net481` and `netstandard2.0` builds, where the allocation counter does not exist, instead of passing without measuring.
