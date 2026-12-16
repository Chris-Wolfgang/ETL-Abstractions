type: fix

A TestKit double disposed before its run builds the injected progress timer no longer wires the timer's tick handler, so a tick after `Dispose` no longer reaches the progress sink.
