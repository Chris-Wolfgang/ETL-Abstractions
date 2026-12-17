type: fix

`EtlPipeline` runs now send the final `EtlPipelineProgress` report even when a stage throws while the pipeline is being composed, for example an extractor that was already disposed.
