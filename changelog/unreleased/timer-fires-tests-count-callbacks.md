type: fix

The extractor and transformer "invokes callback when timer fires" contract tests now count the progress callbacks a tick causes instead of asserting the captured report is not null, which always passed for a value-type `TProgress`.
