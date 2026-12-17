type: fix

TestKit doubles (`TestLoader`, `FaultyLoader`, `SnapshotTestLoader`, `RecordingMiddleware` and the `CapturedErrors` of the `Faulty*` doubles) now return a consistent snapshot when read from another thread while a run is in progress, instead of an occasional torn copy.
