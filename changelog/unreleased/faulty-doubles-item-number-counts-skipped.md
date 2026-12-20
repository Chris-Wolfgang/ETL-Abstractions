type: fix

`ItemErrorContext.ItemNumber` is documented as the position in the stage's input counting the items skipped by `SkipItemCount`, and the TestKit `Faulty*` doubles now report it that way (they used to restart the count after the skipped items).
