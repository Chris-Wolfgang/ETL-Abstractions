type: internal

The Native AOT check now runs the unit test suites of Abstractions, TestKit and ErrorPolicies as native binaries, replacing the hand-written AotSmoke console app; Abstractions and ErrorPolicies expose their internals to the new `Tests.Aot` assemblies for that.
