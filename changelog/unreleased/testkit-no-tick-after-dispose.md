type: fix

A TestKit double disposed while a run is building the injected progress timer no longer wires the timer's tick handler, so a tick after `Dispose` no longer reaches the progress sink. The wiring and `Dispose` now share a lock, and the run's progress sink is set before the handler is subscribed, so a tick from an injected timer that is already running can no longer hit a null sink.
