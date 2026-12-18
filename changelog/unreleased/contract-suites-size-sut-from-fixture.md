type: fix

The loader and transformer contract suites now create the system under test for as many items as they feed it (the fixture count, or 0 for the empty-source tests) instead of always 5.
