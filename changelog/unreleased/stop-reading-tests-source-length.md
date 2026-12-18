type: fix

The TestKit.Xunit "stops reading on cancellation" and "does not over-read past MaximumItemCount" contract tests now repeat the fixture items to at least 8, so they can fail for a stage with a short fixture.
