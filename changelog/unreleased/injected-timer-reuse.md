type: fix

The TestKit doubles that take an injected progress timer can now be run more than once: each run reports to its own progress sink, and the base stage no longer disposes the caller-owned timer at the end of a run.
