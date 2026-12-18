type: docs

`ManualProgressTimerCore.Tick()` and the TestKit README now say that an exception thrown inside a tick (by the report, the sink or a failed assertion) is swallowed, so tests should assert after `Tick()` returns.
