type: fix

`ItemErrorPolicy.SkipAndDeadLetter` and `SkipDeadLetterAndLog` now reject a read-only dead-letter collection (such as an array) with `ArgumentException` when the policy is built, instead of failing on the first bad item.
