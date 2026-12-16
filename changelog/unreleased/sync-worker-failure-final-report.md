type: fix

An extractor or transformer whose worker throws before returning its sequence now surfaces that exception even when the final progress report also throws, matching the loader.
