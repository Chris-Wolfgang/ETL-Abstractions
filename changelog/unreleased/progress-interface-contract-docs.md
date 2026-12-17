type: docs

The progress interfaces now state what the TestKit.Xunit interface contract suites already test: a run that completes reports progress at least once (even over an empty source), and the extract and transform overloads throw `ArgumentNullException` for a null `progress` when called, not on first enumeration.
