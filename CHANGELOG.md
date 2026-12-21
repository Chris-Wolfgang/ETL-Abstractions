# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Release sections are assembled from `changelog/unreleased/` fragments by `scripts/changelog.ps1`. Besides the
Keep a Changelog categories, that script uses two extra headings: **Breaking changes** (listed first, for any
source- or binary-incompatible change) and **Internal** (CI, tests, build and dependency work with no
consumer-visible effect). The version links at the end of the file compare each release tag with the one
before it; add a line there when a release is cut.

## [Unreleased]

Unreleased changes are not listed here. Each one is a fragment file in
[`changelog/unreleased/`](changelog/unreleased/), assembled into a version section at release time.

## [0.30.0] - 2026-12-20

### Added

- The extractor, loader and transformer base contract suites in TestKit.Xunit add three tests each for `SkipItemCount` combined with `MaximumItemCount` and for a skip budget equal to or larger than the item count. (#1509)
- The TestKit.Xunit transformer contract suites gain a virtual `CreateSourceItems()` (default: `CreateExpectedItems()`), so a transformer that changes its items can run them: the source is fed in and the output is compared with the expected items. (#1510)

### Fixed

- `AllocationBudgetContractTests` now measures on the package's net5.0 build too (it passed without measuring there), and its docs list exactly which builds do not measure. (#1515)
- `AllocationBudgetContractTests` now reports its budget test as skipped on the package's `net462`, `net481` and `netstandard2.0` builds, where the allocation counter does not exist, instead of passing without measuring. (#1586)
- The loader and transformer contract suites now create the system under test for as many items as they feed it (the fixture count, or 0 for the empty-source tests) instead of always 5. (#1519)
- `ItemErrorPolicy.SkipAndDeadLetter` and `SkipDeadLetterAndLog` now reject a read-only dead-letter collection (such as an array) with `ArgumentException` when the policy is built, instead of failing on the first bad item. (#1506)
- `ItemErrorContext.ItemNumber` is documented as the position in the stage's input counting the items skipped by `SkipItemCount`, and the TestKit `Faulty*` doubles now report it that way (they used to restart the count after the skipped items). (#1520)
- The TestKit doubles that take an injected progress timer can now be run more than once: each run reports to its own progress sink, and the base stage no longer disposes the caller-owned timer at the end of a run. (#1512)
- `EtlPipeline` runs now send the final `EtlPipelineProgress` report even when a stage throws while the pipeline is being composed, for example an extractor that was already disposed. (#1497)
- `RetryingExtractor` now observes cancellation while it yields its buffered items, and its docs say that its counters run ahead of delivery because of the buffering. (#1514)
- The TestKit.Xunit "stops reading on cancellation" and "does not over-read past MaximumItemCount" contract tests now repeat the fixture items to at least 8, so they can fail for a stage with a short fixture. (#1508)
- An extractor or transformer whose worker throws before returning its sequence now surfaces that exception even when the final progress report also throws, matching the loader. (#1496)
- TestKit doubles (`TestLoader`, `FaultyLoader`, `SnapshotTestLoader`, `RecordingMiddleware` and the `CapturedErrors` of the `Faulty*` doubles) now return a consistent snapshot when read from another thread while a run is in progress, instead of an occasional torn copy. (#1516)
- A TestKit double disposed while a run is building the injected progress timer no longer wires the timer's tick handler, so a tick after `Dispose` no longer reaches the progress sink. The wiring and `Dispose` now share a lock, and the run's progress sink is set before the handler is subscribed, so a tick from an injected timer that is already running can no longer hit a null sink. (#1527)
- The extractor and transformer "invokes callback when timer fires" contract tests now count the progress callbacks a tick causes instead of asserting the captured report is not null, which always passed for a value-type `TProgress`. (#1513)

### Documentation

- The extract, transform and load XML docs no longer say a failed run yields an empty sequence; they say a failure surfaces as an exception. (#1505)
- The `IPipeline` remarks sample now names real stage variables, and it is compiled by the doc-example tests like every other XML-doc code block. (#1522)
- The legacy `Pipeline` builder docs now list the `InvalidOperationException` from a second `WithProgress` call and say that a stage's `WithProgress` returns a new stage, not the same one. (#1504)
- `ManualProgressTimerCore.Tick()` and the TestKit README now say that an exception thrown inside a tick (by the report, the sink or a failed assertion) is swallowed, so tests should assert after `Tick()` returns. (#1511)
- The `Wolfgang.Etl.Abstractions` package README now lists .NET 11.0 among the supported frameworks. (#1500)
- The progress interfaces now state what the TestKit.Xunit interface contract suites already test: a run that completes reports progress at least once (even over an empty source), and the extract and transform overloads throw `ArgumentNullException` for a null `progress` when called, not on first enumeration. (#1517)
- `ItemErrorContext.RawContent` now documents that the delegate stays valid for the lifetime of the context, so a stage that supplies one must capture an immutable copy of the raw text. (#1507)
- The release guide now describes the tag-push, draft-then-publish release flow and the Immutable releases setting. (#1602)
- The package README and the contributor docs now say the .NET 11 SDK is needed only to build this repository, not to consume the package, and list every target framework the packages ship for, `net11.0` included. (#1038)
- Correct TestKit and TestKit.Xunit XML docs that contradicted the code, including the `ErrorHandlingContractTests` example, which did not compile (`ErrorPolicy = _ => policy`). (#1518)

### Internal

- The TestKit allocation regression tests now list every attempt's reading in their failure message, so a CI-only failure shows whether the cost is steady or noise. (#1589)
- `AllocationBudgetContractTests` now asserts the allocation budget inside the `[Fact]` itself instead of in a helper it calls. (#1582)
- The Native AOT check now runs the unit test suites of Abstractions, TestKit and ErrorPolicies as native binaries, replacing the hand-written AotSmoke console app; Abstractions and ErrorPolicies expose their internals to the new `Tests.Aot` assemblies for that. (#1037)
- `PackageValidationBaselineVersion` advances to 0.29.0 now that the release is on the NuGet CDN, so the next release validates its API surface against what actually shipped. (#1032)
- The Coyote tick-vs-Dispose scenario hands its tick task only the timer's raise action, so InspectCode no longer reports the timer as used after it is disposed. (#1599)
- `AllocationRegressionTests.ExtractAsync_does_not_allocate_per_item` allocates its source arrays before the measured window. Building them inside it charged a fixed 4 B/item to the extractor and made the test flaky on CI runners. (#1585)
- `RetryingExtractor` states its attempt limit in the retry loop condition instead of looping without one, so the loop is visibly bounded. (#1581)
- Build-file and test comments no longer quote a removal date or a package version that has gone stale. (#1501)
- The mutation-test exclusions for `ConfigureAwait` in the stage run loops and the middleware iterators now cover only the `ConfigureAwait` literal instead of the whole loop. (#1498)
- The TestKit doubles no longer put a redundant null-forgiving operator on the progress sink in their tick handler; the sink is always set before the handler is created. (#1598)

## [0.29.0] - 2026-12-07

### Internal

- PackageValidation compares against 0.28.0 (the last published version) for all four packages. (#1015)
- The final progress report of a failed run is discarded through an exception filter instead of an empty catch-all clause; behaviour is unchanged. (#1025)

## [0.28.0] - 2026-11-19

### Breaking changes

- TestKit: an aborting fault in `FaultyExtractor`, `FaultyLoader` and `FaultyTransformer` no longer counts the failing item. After `ThrowAt(n, ex)` aborts a run, `CurrentItemCount` is the number of items processed before the failing one, the same value whether the abort comes from the fail-fast default or from an error policy that returns `ItemErrorAction.Abort`. Previously the fail-fast default counted the failing item and the policy path did not. Tests that assert `CurrentItemCount` after an unhandled `ThrowAt` need the expected value lowered by one. (#987)

### Added

- Add `IdempotentLoaderContractTests<TSut, TItem, TProgress>` and `IdempotentTransformerContractTests<TSut, TItem, TProgress>`, which read `CurrentItemCount` from the stage itself, so a loader or transformer with its own progress type no longer fails the idempotency contract with an `InvalidCastException`. The two-parameter bases are now `[Obsolete]`; they keep working for `Report`-progress stages. (#976)
- All four packages add a `net11.0` build, and the repository now builds with the .NET 11 SDK. (#1009)

### Fixed

- `CapturedErrors` on `FaultyExtractor`, `FaultyTransformer` and `FaultyLoader` is now cleared at the start of each run, like the stage counters, so a reused double reports only the errors of its latest run. (#975)
- When a run fails or is cancelled and the final progress report also throws (from `CreateProgressReport` or the `IProgress<T>` sink), the caller now gets the run's own exception instead of the report's; this applies to `ExtractorBase`, `TransformerBase`, `LoaderBase` and `EtlPipeline.RunAsync(progress)`. On a run that did not fail, a failing final report still reaches the caller. (#978)
- `EtlPipelineProgress.LoadedItemCount` is now the loader's own count of loaded records (its `CurrentItemCount`) instead of the number of records the loader pulled, so it no longer over-reports when the loader skips records (`SkipItemCount`), discards one through an error policy, or stops at `MaximumItemCount`. An in-flight snapshot therefore reports the record that has just reached the loader as extracted but not yet loaded. (#973)
- The TestKit doubles (`TestExtractor`, `TestTransformer`, `TestLoader`, `SnapshotTestLoader`, `DelayingExtractor`, `RetryingExtractor`, `FaultyExtractor`, `FaultyTransformer`, `FaultyLoader`) now stop at `MaximumItemCount` without reading one more record from their source and discarding it; the `ExtractorBase.MaximumItemCount` example shows the same check-after-counting pattern. (#981)
- The built-in progress timer now drops a tick that arrives while the previous one is still reporting, instead of queuing it: a progress sink slower than `ReportingInterval` no longer ties up thread-pool threads or delays the end of the run. (#979)

### Documentation

- Correct package descriptions, workflow guidance, sample imports, and release notice documentation. (#915)
- Document the generic EtlPipeline API, constructor options, and stage extension points in the Abstractions package README. (#913)
- The `MaximumItemCount` and `SkipItemCount` examples on `LoaderBase` and `TransformerBase` now compile against the real worker signature (`await foreach` over the `IAsyncEnumerable<T>`) and call `IncrementCurrentSkippedItemCount()` / `IncrementCurrentItemCount()`, as the `ExtractorBase` examples already did. (#977)
- Correct the Abstractions package README links, PR build badge event, and documentation deployment description. (#912)
- Rewrite the release verification guide for the new release assets: `SHA256SUMS.txt` and `BUILD-MANIFEST.txt` cover all four packages and replace `reproducible-build-manifest.json`, which covered `Wolfgang.Etl.Abstractions` only. (#1002)

### Internal

- PackageValidation compares against 0.27.0 (the last published version) for all four packages. (#988)
- Three `await Task.CompletedTask.ConfigureAwait(false)` lines in the TestKit extractor doubles are marked as equivalent for the Stryker Boolean mutator, like the same lines in the base stages. (#993)

## [0.27.0] - 2026-11-16

### Added

- `EtlPipeline` reports each stage's own typed progress: `From(extractor, progress)`, `Through(transformer, progress)` and `To(loader, progress)` are the counterparts of `WithProgress` on the fluent `Pipeline` builder, and `docs/migrating-pipeline-to-etlpipeline.md` maps every `Pipeline` call shape to its `EtlPipeline` equivalent. (#382)
- Add `PropertySelector.Resolve`, which turns a property-selector lambda such as `x => x.Name` into its validated `PropertyInfo`, so the per-library schema builders share one selector rule. (#758)

### Fixed

- The six mid-stream cancellation contract tests in `Wolfgang.Etl.TestKit.Xunit` now accept any `OperationCanceledException` (including `TaskCanceledException`), like the rest of the cancellation contract tests. (#896)
- `DisposingOwned` now disposes every owned resource even when one throws on dispose, and a disposal failure no longer replaces the exception from a failed run; disposal failures on a successful run surface as an `AggregateException`. (#893)
- `Wolfgang.Etl.Abstractions` no longer depends on `System.ComponentModel.Annotations` and no longer packs `ETL-Abstractions.ico` into the package `content/` folder, and `Wolfgang.Etl.TestKit` / `Wolfgang.Etl.TestKit.Xunit` no longer depend on `Microsoft.Bcl.Memory`; none of them used these. (#734)
- `EtlPipeline` runs now report the final `EtlPipelineProgress` snapshot, with the exact counts, when the run fails or is cancelled, not only when it completes. (#892)
- `EtlPipeline.RunAsync(progress)` no longer allocates and reports an `EtlPipelineProgress` snapshot for every record: it reports the first record, then at most one snapshot every 100 ms, then the exact final snapshot when the run completes. (#735)
- The extractor contract test bases no longer require exactly five expected items: the SUT is created with as many items as `CreateExpectedItems()` returns (at least three), and the docs and examples now say so consistently. (#903)
- `FaultyExtractor`, `FaultyLoader` and `FaultyTransformer` now apply an `ErrorPolicy` supplied through the options record to injected `ThrowAt` faults, not only one set with `SkipErrors` / `HandleErrorsWith`. (#900)
- `LoaderBase.LoadAsync` overloads without progress now return a faulted task when the worker throws before its first `await`, matching the progress overloads, instead of throwing synchronously. (#891)
- The two `LoaderBaseContractTests` "invokes callback when timer fires" tests now check the callback before the load completes, so they fail when a timer tick delivers no report instead of being satisfied by the final report. (#897)
- Disposing the built-in progress timer now waits for a tick that is already reporting, so a stage's final progress report can no longer be followed by a stale periodic one. (#894)
- `Report`'s timing constructor now reports `totalItemCount` (not `value`) as the parameter name when the total is negative. (#890)
- `RetryingExtractor.AttemptCount` now resets at the start of each run, as documented, so a second run on the same instance injects its transient faults again. (#898)
- `StartedAt` on `ExtractorBase`, `TransformerBase` and `LoaderBase` is now published together with the start timestamp, so a progress report built on the timer thread can no longer read `StartedAt` as `0001-01-01` at the start of a run. (#731)
- `TestExtractor`, `FaultyExtractor` and `RetryingExtractor` no longer `await Task.Yield()`, which resumed on the caller's `SynchronizationContext`; a host that blocks on the extraction from such a context can no longer deadlock on the test double. (#901)
- `FaultyExtractor` and `FaultyTransformer` now throw the `ThrowAfterCompletion` exception when the run stops at `MaximumItemCount`, as `FaultyLoader` already did. (#899)
- An exception thrown during a periodic progress tick (from `CreateProgressReport`, a synchronous `IProgress<T>.Report`, or an `Elapsed` subscriber) no longer terminates the process; the built-in timer stops ticking instead, and a persistent fault surfaces through the final report. (#895)

### Documentation

- The remaining repository links in the Abstractions package README are absolute, so they resolve on nuget.org. (#959)
- The package READMEs' code samples compile against the current API (TestKit quick start, the `EtlScenario` sample, the four-argument `CreateSut` override, the `Report` timing constructor), and their target-framework lists match what each package ships. (#730)
- XML docs now match the code: `ReportingInterval` is in milliseconds, `ItemErrorAction.Skip` and `EtlPipelineProgress.ErrorItemCount` describe the error-item count (summed across every stage), `Dispose`/`DisposeAsync` say the stage then throws `ObjectDisposedException`, and the `MaximumItemCount`/`SkipItemCount` examples call the `Increment*` helpers. (#732)

### Internal

- PackageValidation compares against 0.26.1 (the last published version) for all four packages. (#719)
- `LoaderBaseContractTests.LoadAsync_does_not_over_read_past_MaximumItemCount_Async` and `TransformerBaseContractTests.TransformAsync_does_not_over_read_past_MaximumItemCount_Async` are no longer tests: each repeated the check its `..._stops_reading_source_at_MaximumItemCount_Async` neighbour makes. Both are marked `[Obsolete]`, so a derived test class reports one test fewer per base. (#952)
- `ExtractorBase` and `TransformerBase` enumerate the worker with a manual `MoveNextAsync().ConfigureAwait(false)` loop instead of `await foreach (... .ConfigureAwait(false))`, so the Coyote dispose-race test can run. Same behaviour, including the no-context continuations. (#364)
- The shipped `.dll` and `.pdb` files are now byte-identical whether the package is built on Linux or Windows, and CI fails if they are not. (#722)
- Source formatting follows the repository style everywhere: constructor braces, indentation, `using` order, three blank lines between members, no UTF-8 BOMs. No behaviour change. (#737)
- Internal pipeline stage classes name the interface member each `<inheritdoc>` copies from, resolving the InspectCode InheritdocInvalidUsage and MA0196 findings. No behaviour change. (#787)
- InspectCode treats the `EtlPipeline/` and `Pipeline/` source folders as non-namespace folders, matching the assembly's single flat `Wolfgang.Etl.Abstractions` namespace. No code change. (#788)
- New unit tests kill the 8 surviving Stryker mutants (error-count registration in the pipeline builders, early-abandon disposal of the worker enumerator, and the To(loader, progress) context-capture path). Mutation score 96.88% to 98.66%. (#817)
- The assembly/package copyright is now the literal "2025-2026" instead of the build-clock year, so rebuilding a tag after 31 December reproduces the released bytes (#801). (#817)
- The fluent `Pipeline` builder's internal extract and transform stages are one class; `RetryingExtractor` documents that its retry buffers each attempt. No public API or behaviour change. (#738)
- Tidy the shipped TestKit.Xunit contract tests: use `Assert.Single` and normalize preprocessor indentation, with no change in behaviour. (#736)
- `Wolfgang.Etl.TestKit` no longer references `System.Linq.Async`, which it did not use; the ErrorPolicies dropped-dead-letter warning now says the channel was "full or completed". (#902)

## [0.26.1] - 2026-10-12

### Internal

- No source, public-API or package-content changes since 0.26.0: this release ships the same code. The cycle hardened CI and cleared every open security alert: InspectCode findings in the tests (#706, #707, #708), Scorecard results publishing again and its won't-fix findings filtered (#709, #715), gates that now fail when they cannot run (#711), coverage gates raised to 95% production / 100% test (#714), the AOT smoke check on every PR (#713), and the release gated on SourceLink symbol integrity (#653).
- PackageValidation compares against 0.26.0 (the last published version) for all four packages. (#646)
- The multi-target unit test projects no longer use implicit or global usings; every file states its own `using` directives so they are required on every target framework. No shipped-package change. (#656)
- The three remaining `src` projects set `SuppressTfmSupportBuildWarnings`, matching `Wolfgang.Etl.ErrorPolicies` and every other src project in the fleet. Build-log noise only; no compilation or packaging change. (#654)

## [0.26.0] - 2026-09-21

### Added

- All four packages declare `IsTrimmable` and `IsAotCompatible` on net8.0 and later, so trimmed and native-AOT consumers no longer get IL2104-style "assembly was not verified" warnings for them; the shipped code carries no trim or AOT diagnostics. (#632)

### Fixed

- Packages ship one `THIRD-PARTY-NOTICES.md` again - the per-package file generated from each project's own NuGet closure - instead of failing to pack (`NU5118`) because the repository-wide file was still added alongside it. (#633)

### Internal

- CheckNamespace: the two `System.Runtime.CompilerServices` polyfills carry a documented `ReSharper disable once`; three `BaseClassTests` files move to the folder namespace. (#597)
- S1133 ("remove this deprecated code someday") is excluded per file for `ExtractorBase` / `LoaderBase` / `TransformerBase` in a nested `src/.editorconfig`: their `[Obsolete]` setters are the deliberate markers for the 2026-12-15 removal wave (#484). (#596)
- Test-code InspectCode findings fixed: redundant usings/casts, `using`-declaration initialisers, a marked safe disposed-closure capture, and an override restating the base default. (#598)
- TestKit doc comments: constructor `<see cref>`s written `Type{T}(…)` so InspectCode resolves them (26 × CS1580; Roslyn accepted both forms) and one Stryker rationale comment reworded so Sonar stops reading it as code (S125). (#594)
- The PR benchmark gate compares against the median of the last five main-branch runs instead of the single latest one, so a lucky fast run on a hosted runner no longer makes every following PR look like a regression. (#606)
- Mutation testing: the bulk `Increment*(int)` overloads are pinned to record the run start (six new tests) and the seven equivalent mutants (ConfigureAwait flags, a `Task.Yield`, a no-op `finally`) carry documented Stryker exclusions — no survivors left (#452). (#452)
- The six options-constructor defaults (`XOptions? options = null`) stay as shipped in 0.25; their removal is scheduled for the 2026-12-15 wave (#636) so this release carries no public-signature change. (#638)

## [0.25.0] - 2026-09-18

### Breaking changes

- `ExtractorBaseContractTests`, `LoaderBaseContractTests` and `TransformerBaseContractTests` now build the SUT through `CreateSut(int itemCount, int maximumItemCount, int skipItemCount, int reportingInterval)` (forward the three values into the options record unvalidated); `CreateSutOverSource` gains `int maximumItemCount`. A protected `CreateSut(int itemCount)` forwarder keeps derived tests compiling. 24 contract tests (eight per base class) are renamed from `*_set_to_*` to `*_configured_*`. (#480)

### Deprecated

- The setters of `ReportingInterval`, `MaximumItemCount` and `SkipItemCount` on `ExtractorBase`, `LoaderBase` and `TransformerBase` are `[Obsolete]` (accessor-level, so reads are unaffected). Configure them through the options record passed to the constructor (`ExtractorOptions` / `LoaderOptions` / `TransformerOptions`). Same deprecation shape as the ETL-* stages; the setters are removed in the fleet-wide removal wave (not before 2026-12-15), after which the properties are read-only and the constructor is the only way to configure a stage (#351 / #438, ADR-0009). No binary break in this release.

### Added

- Every `Wolfgang.Etl.TestKit` double (`TestExtractor`, `TestLoader`, `TestTransformer`, `FaultyExtractor`, `FaultyLoader`, `FaultyTransformer`, `DelayingExtractor`, `RetryingExtractor`, `SnapshotTestLoader`) gains constructor overloads taking the base options record (`ExtractorOptions` / `LoaderOptions` / `TransformerOptions`), including the protected timer-injecting ones, so tests configure `MaximumItemCount` / `SkipItemCount` / `ReportingInterval` through the constructor instead of the deprecated setters. Additive; the existing constructors chain to them.
- `IncrementCurrentItemCount(int count)` and `IncrementCurrentSkippedItemCount(int count)` on `ExtractorBase`, `LoaderBase` and `TransformerBase`: one interlocked add for stages whose source skips or batches for them (a server-side `OFFSET`, a seek past a header block) instead of `count` per-item calls. Zero is a no-op; a negative count throws `ArgumentOutOfRangeException`. Note for implementers: an XML doc `cref` that named `IncrementCurrentItemCount` / `IncrementCurrentSkippedItemCount` without a parameter list is now ambiguous (CS0419) — write `IncrementCurrentItemCount()`. (#475)
- `Wolfgang.Etl.TestKit` and `Wolfgang.Etl.TestKit.Xunit` ship `net5.0`, `net6.0` and `net7.0` assemblies, so a base options-record property written from either package resolves the `IsExternalInit` modreq against the matching Abstractions asset instead of throwing `MissingMethodException` on .NET 5–7. (#480)

### Internal

- Record the 18 compiler-synthesized members of the shipped `Report` and `EtlPipelineProgress` records in `PublicAPI.Shipped.txt` (they were public all along; no surface change). (#479)

## [0.24.0] - 2026-09-15

### Added

- **Construction-time configuration for the base stages** (groundwork for #351 / #438, per
  [ADR-0009](docs/adr/0009-options-record-for-stage-configuration.md)): `ExtractorOptions`,
  `LoaderOptions` and `TransformerOptions` — one record per stage kind — carry the four settings
  every base stage shares (`ReportingInterval`, `MaximumItemCount`, `SkipItemCount`, `ErrorPolicy`)
  as `{ get; init; }` with the same validation the existing properties enforce, and
  `ExtractorBase`, `LoaderBase` and `TransformerBase` — and the single-progress-type convenience
  bases `ExtractorBase<TSource>`, `LoaderBase<TDestination>` and
  `TransformerBase<TSource, TDestination>`, since constructors are not inherited — each gain a
  constructor accepting their record. A derived options record inherits the matching base record, so a caller configures the
  whole stage — base members included — through one object. The `options` parameter is
  optional; omitting it takes the documented defaults. **Additive:** the
  parameterless constructors are retained explicitly — any explicit constructor removes the
  implicit one, a shipped API member that every derived assembly compiled before this
  release calls — hidden from IntelliSense with `[EditorBrowsable(Never)]` and kept
  permanently — removing them would fail those un-rebuilt assemblies at runtime with
  `MissingMethodException`, and no compile-time signal can reach them. Tests prove the two
  constructors observably identical over every public property. The existing `{ get; set; }`
  properties are unchanged — their deprecation is tracked separately. One record per stage kind rather than
  a shared `StageOptions` is forced by the type system: `WorkerResilience` is generic over
  `TSource` on `ExtractorBase`, non-generic on `LoaderBase` and generic over `TDestination` on
  `TransformerBase`, so no single record can carry it. It therefore stays on the stage, where it
  is already `init`-only.

### Changed

- Argument guards in `ExtractorBase`, `LoaderBase`, `TransformerBase` and the three options records
  now throw the same exception on every target framework. Before, targets older than .NET 8.0
  threw `ArgumentOutOfRangeException` with a bespoke message and no `ActualValue`, while .NET 8.0+
  used the runtime's `ThrowIfLessThan`; now every target reports `ParamName`, `ActualValue` and the
  runtime's message format (`value ('0') must be greater than or equal to '1'.`). Internally the 28
  `#if NET6_0_OR_GREATER` / `#if NET8_0_OR_GREATER` guard blocks are gone: `ThrowIfNull` and
  `ThrowIfLessThan` are polyfilled as C# 14 static extension members on the targets that lack
  them, so each guard is written once in the built-in spelling. No public API change.

### Removed

- **BREAKING —** `ISupportDryRun` is removed from `Wolfgang.Etl.Abstractions`. It existed to
  configure dry-run mode without knowing a stage's concrete type; once dry run became
  construction-time configuration supplied through the stage's options record
  ([ADR-0009](docs/adr/0009-options-record-for-stage-configuration.md)), an interface can no
  longer configure anything, and a fleet-wide search of every repo's `src`, `tests` and
  `examples` found **no consumer** beyond a generic constraint in the contract-test base and one
  `IsAssignableFrom` unit test. Stages that support dry run carry `IsDryRun { get; init; }` on
  their options record and may expose a plain `public bool IsDryRun { get; }`; nothing binds
  them to it. Implementers drop `, ISupportDryRun` from their declaration (#456).
- **BREAKING —** `SupportsDryRunContractTests<TSut>` in `Wolfgang.Etl.TestKit.Xunit` is now the
  non-generic `SupportsDryRunContractTests`, and `CreateSut()`, `IsDryRun_defaults_to_false()`,
  `IsDryRun_can_be_set_to_true()` and `IsDryRun_can_be_set_back_to_false()` are removed. The
  type parameter and factory existed only to reach `ISupportDryRun.IsDryRun`; the three property
  tests asserted a value round-trip. The contract that matters — a stage configured for dry run
  skips its side effect, and one configured normally performs it — is unchanged:
  `When_IsDryRun_is_true_side_effect_is_skipped_Async` and
  `When_IsDryRun_is_false_side_effect_occurs_Async` pass the setting through the existing
  `RunAndReportSideEffectAsync(bool)` harness and assert the resulting behaviour, leaving the
  implementer free to apply it however its type allows. Derived suites change their base to
  `SupportsDryRunContractTests` and delete their `CreateSut()` override (#456).

## [0.23.4] - 2026-08-29

PATCH release — no public API or shipped-behaviour changes. Bug fixes, CI hardening, and test
coverage work only (validated: empty `PublicAPI.Shipped/Unshipped.txt` diff against 0.23.3).

### Added

- Added `THIRD-PARTY-NOTICES.md` at the repo root, generated from the existing license-audit
  gate's `nuget-license` output, and packed it into all four shipped NuGet packages
  (`Wolfgang.Etl.Abstractions`, `Wolfgang.Etl.ErrorPolicies`, `Wolfgang.Etl.TestKit`,
  `Wolfgang.Etl.TestKit.Xunit`) (#436).

### Fixed

- Added `timeout-minutes` to every job in the 11 workflows that lacked one (`aot.yaml`,
  `benchmarks.yaml`, `build-all-versions.yaml`, `codeql.yaml`, `docfx.yaml`, `fuzz.yaml`,
  `license-audit.yaml`, `pr-benchmarks.yaml`, `release.yaml`, `scorecard.yaml`,
  `workflow-security.yaml`) so an infra stall fails fast instead of hanging for hours — the AOT
  job hung ~76 minutes during the 0.23.2 release with no timeout set (#423)
- Fixed `Wolfgang.Etl.TestKit.Tests.Unit` and `Wolfgang.Etl.TestKit.Xunit.Tests.Unit` silently
  running **zero tests** on the `netcoreapp3.1` and `net5.0` target frameworks: `netcoreapp3.1`
  had no `xunit.runner.visualstudio` reference at all (build succeeded, no tests ever ran, CI
  exited 0), and `net5.0` was bundled with `net6.0`/`net7.0` on runner 2.8.2, which has no
  discovery adapter for that slot. Split both into their own TFM blocks pinned to runner 2.4.5
  `(,2.5.0)`, matching the existing pattern in `Wolfgang.Etl.Abstractions.Tests.Unit` (#437).

### Internal

- Aligned every modern-slot (net8.0+) test project's `xunit.runner.visualstudio` to 3.0.1
  uncapped, settling the policy tension between the stale "not 3.x" note and the fact that
  runner 3.x already ran xunit v2 tests fine on several projects; older TFM slots stay on
  2.4.5/2.8.2 capped `(,3.0.0)` (#414).
- Annotated 4 of the 5 Stryker mutation survivors flagged in #434
  (`FaultyTransformer.TransformWorkerAsync`, `TestLoader.LoadWorkerAsync`'s `ConfigureAwait(false)`
  booleans, and `RetryingExtractor`'s `finally`-block DisposeAsync) as genuinely-equivalent mutants
  with `// Stryker disable once` comments, consistent with the same pattern already documented
  elsewhere in `RetryingExtractor.cs` and the fleet convention of not chasing unkillable
  `ConfigureAwait`/`Task.Yield` mutants. The 5th (`FaultyExtractor.ExtractWorkerAsync`'s
  `Task.Yield()`) is left undocumented because that method already exceeds the MA0051 60-line cap
  and a disable comment would break the Release build — same precedent as `FaultyLoader`. No
  behaviour change; mutation score unaffected (already 98.30%, floor 70).
- Added `coverlet.collector` to `Wolfgang.Etl.Abstractions.Tests.Fuzz` and
  `Wolfgang.Etl.TestKit.Tests.Fuzz` so they emit coverage data like the rest of the suite instead
  of silently contributing nothing to the src-coverage figure (#386). Verified both clear the
  coverage gate (97.8% / 100% test-assembly line coverage) before adding.
- Raised `Wolfgang.Etl.TestKit.Tests.DocExamples` from 88.8% to 98.3% line coverage and added its
  `coverlet.collector` (#386): `FindSourceRoot` gained an injectable `startDirectory` parameter
  (default unchanged) so its "no src root found" failure path is directly testable instead of
  only reachable by breaking the real build layout, and `FormatFailure`'s failure-report format
  is now covered by a direct assertion on its output.
- Investigated #427 (reported 2-4x file-write benchmark regression in downstream consumers):
  confirmed via IL-level diff that the compiled `Wolfgang.Etl.Abstractions.dll` is byte-identical
  across all 11 shipped TFMs between 0.23.1 and 0.23.2, and that the reported regression does not
  reproduce on fresh re-runs — root cause was a noisy GitHub-hosted runner reported as two
  "independent" samples that were actually two attempts of the same workflow run. No code change;
  documented on the issue for downstream (ETL-FixedWidth#347) to revert its precautionary pin.

## [0.23.3] - 2026-08-20

### Internal

- Removed 20 redundant null-forgiving (`!`) operators flagged by SonarAnalyzer 10.32's new
  `S8969` rule (e.g. `final!.ErrorItemCount`, `PeekStartedAt!.Value`) across the test and shipped
  contract-base / test-double code, and suppressed one intentional test-gate `VSTHRD003` with a
  narrow inline pragma (#426). No behaviour or public-API change.
- Bumped the CI `github-actions` dependency group (#424).

## [0.23.2] - 2026-08-18

### Changed

- Raised the floor on the first-party Microsoft runtime dependencies to **10.0.11**
  (`Microsoft.Bcl.AsyncInterfaces`, `Microsoft.Bcl.Memory`,
  `Microsoft.Extensions.Logging.Abstractions`, `System.Threading.Channels`), and reconciled the
  previous drift (Abstractions was on 10.0.5 while TestKit/TestKit.Xunit were on 10.0.10) (#415).
  On net8.0+ these assemblies are framework-provided (`ExcludeAssets="runtime"`), so the change
  only affects **down-level** (net462 / netstandard2.0) consumers, who now resolve the latest
  serviced patch — carrying the current security and bug fixes — by default. No public API change.

### Internal

- Bumped every bundled analyzer to its current release — Roslynator 4.16.1, SonarAnalyzer 10.32,
  Meziantou 3.0.163, BannedApiAnalyzers 5.6.0, PublicApiAnalyzers 5.6.0, and
  VS.Threading.Analyzers 18.7.23 (#416, #417). No new diagnostics and no PublicAPI baseline change.
- The PR/release coverage gate now holds unit-test assemblies to **≥ 99%** line coverage (src
  stays at 90%), and `release.yaml` collects coverage through the shared `coverlet.runsettings`
  so release-time coverage instruments the same code as PR-time (#386, #418).
- Forced `System.Text.Json` 8.0.5 in the Coyote concurrency test project to clear a test-only
  transitive advisory (CVE-2024-30105 / CVE-2024-43485); not shipped in any package (#412).

## [0.23.1] - 2026-08-17

### Changed

- `dotnet pack` on the solution no longer emits demo/benchmark packages (`Example*.nupkg`,
  `Wolfgang.Etl.Abstractions.Benchmarks.nupkg`) — the `examples/` and `benchmarks/` trees are marked
  non-packable (#362). No change to the four shipped packages.

### Security

- **Reproducible, hash-pinned dependency restore (#394):** `RestorePackagesWithLockFile` is enabled and
  `packages.lock.json` is committed for every project, so `dotnet restore` validates the full dependency
  graph by content hash (CI restores in locked mode). Clears the OSSF Scorecard "nugetCommand not pinned
  by hash" findings.
- **Pinned SAST/lint tooling (#395):** the Semgrep workflow runs from a digest-pinned container and the
  workflow-security lint installs zizmor via `--require-hashes`, removing unpinned `pip install`s.

### Internal

- Test-code hardening: test assemblies are now instrumented for coverage (all unit projects at 100% line
  coverage, #386), the TestKit fault-injection doubles' mutation score raised from 76% to ~99% (#346),
  the per-PR benchmark gate gained an absolute-delta floor to stop sub-millisecond false positives (#367),
  and redundant-code analyzer findings were cleared across the test/contract-base code (#393). No change
  to the shipped public API.

## [0.23.0] - 2026-08-15

### Added

- **Assignable `WorkerResilience` on the base stages (#348):** `ExtractorBase`, `LoaderBase`, and
  `TransformerBase` gained an `init`-only `WorkerResilience` wrapper (`Func<workerFactory, token, result>`,
  non-null, default no-op passthrough) that the default `WrapWorkerExecution` consults — so a stage can
  run its worker through a retry / circuit-breaker / timeout strategy by **assignment** (e.g. from a
  ready-made `Wolfgang.Etl.*` resilience package) instead of subclassing, mirroring the assignable
  `ErrorPolicy`. Overriding `WrapWorkerExecution` still works and takes precedence. Stream-level scope
  (a retry re-runs the whole worker); per-item retry belongs inside the worker. Additive — default
  behaviour unchanged. Unblocks the Polly package (#332).

## [0.22.0] - 2026-08-13

Repository consolidation — the `Wolfgang.Etl.TestKit` and `Wolfgang.Etl.TestKit.Xunit` packages now
build and release from this repository. **No public API change** to any of the four packages. The
consolidation itself is a release-source move; it ships alongside one behavioural fix, noted below.

### Fixed

- **`await foreach` in `ExtractorBase` and `TransformerBase` now uses `ConfigureAwait(false)`.** Four
  sites (`ExtractorBase.ExtractAsync` / `ExtractWithProgressAsync`, `TransformerBase.TransformAsync` /
  `TransformWithProgressAsync`) resumed on the captured synchronization context, a deadlock risk for
  consumers calling sync-over-async on the `net462` and `netstandard2.0` targets. `CA2007` does not
  analyse `await foreach`, so this was invisible to the analyzer gate; the rest of the package already
  used `ConfigureAwait(false)` at every other `await foreach`.

### Changed

- **Repository consolidation (#356): `Wolfgang.Etl.TestKit` and `Wolfgang.Etl.TestKit.Xunit` now build
  and release from this repository** (previously the separate `ETL-Test-Kit` repo). **No public API
  change** — the four packages' IDs and public surfaces are unchanged; only the publish source moved,
  so no downstream change is required. Consolidating replaces the cross-repo package dependency
  (`Abstractions.Tests.Unit` → `TestKit.Xunit` → `Abstractions`) with in-solution project references,
  removing the circular dependency so a change to Abstractions is verified against the TestKit contract
  base in a single build. All four packages are lockstep-versioned with this repo (TestKit moves to
  0.22.0). TestKit's prior release history remains in the archived `ETL-Test-Kit` repository.

## [0.21.0] - 2026-08-03

Minor release: convenience base classes, an assignable per-item `ErrorPolicy` on the three base stages,
and a new companion package `Wolfgang.Etl.ErrorPolicies` of ready-made policies. Purely additive — no
breaking change (validates against the 0.20.0 baseline).

### Added

- **Convenience base classes (#344):** `ExtractorBase<TSource>`, `LoaderBase<TDestination>`, and
  `TransformerBase<TSource, TDestination>` fix the progress type to the built-in `Report` and supply a
  default `CreateProgressReport()`, so a component that doesn't need a custom progress-report type
  implements only its worker method — no progress record and no `CreateProgressReport` override.
  Override it to enrich the report (for example a known total). The existing two/three-type-parameter
  bases are unchanged. Additive.
- **`ErrorPolicy` on the base stages (#344 follow-up):** `ExtractorBase`, `LoaderBase`, and
  `TransformerBase` gained an `ErrorPolicy` (`Func<ItemErrorContext, ItemErrorAction>`, non-null,
  default fail-fast, **init-only** — set at construction) that the base `OnItemError` consults, so a
  stage gets a configurable error policy with no per-type property or override — assign one (e.g. from
  `Wolfgang.Etl.ErrorPolicies`) or override `OnItemError` for stage-internal logic. Additive; unset
  behaviour is unchanged fail-fast.
- **`Wolfgang.Etl.ErrorPolicies` package (new, lockstep-versioned with `Wolfgang.Etl.Abstractions`):**
  a static `ItemErrorPolicy` factory of ready-made policies assignable to a stage's `ErrorPolicy`
  property — `Skip`, `Abort`, `SkipAndLog(ILogger)`, and dead-letter families `SkipAndDeadLetter` /
  `SkipDeadLetterAndLog`, each overloaded for a caller-owned `ICollection<ItemErrorContext>` or a
  `System.Threading.Channels.ChannelWriter<ItemErrorContext>`. Ships from this repo so the shared
  policy set is defined once for the whole ETL family; the core `Wolfgang.Etl.Abstractions` assembly
  keeps its minimal dependency set — only this package takes `Microsoft.Extensions.Logging.Abstractions`
  and `System.Threading.Channels`. The channel dead-letter overloads use the non-blocking `TryWrite`
  (the hook is synchronous); `SkipDeadLetterAndLog(ChannelWriter, ILogger)` logs a distinct warning when
  a full bounded channel drops the failure record, so the loss is never silent.

## [0.20.0] - 2026-07-30

Minor release: a dependency-free retry seam, composable per-item middleware, and pipeline-wide
error aggregation on the base stages. Purely additive — no breaking change (validates against the
0.19.0 baseline).

### Added

- **`IReportsItemErrors` (#335):** a small interface (`int CurrentErrorItemCount { get; }`) implemented
  by `ExtractorBase`, `LoaderBase`, and `TransformerBase`, letting a pipeline read any stage's
  error-item count uniformly regardless of concrete type.
- **Middleware / interceptor (#93):** a composable per-item hook — `IItemMiddleware<T>` returning
  `MiddlewareResult<T>` (`Continue` to keep/replace an item, `Drop` to remove it) — attached to any
  stream with the `WithMiddleware(...)` extensions (single or ordered chain). Lets cross-cutting
  concerns (logging, validation, metrics, throttling, dedup) decorate an extractor/transformer output
  or loader input without changing the component, and composes inside an `EtlPipeline` via
  `Through(s => s.WithMiddleware(...))`. Dependency-free.
- **Retry seam (#94):** `ExtractorBase`, `LoaderBase`, and `TransformerBase` gained a
  `protected virtual WrapWorkerExecution(...)` hook wrapped around every worker invocation. The
  default implementation is a no-op, so behaviour is unchanged; override it to run the worker through
  a retry / resilience strategy. The override receives a re-invocable worker factory (call it again to
  retry) and stream-level semantics are documented on the method. Kept dependency-free — a ready-made
  Polly integration will ship as a separate opt-in `Wolfgang.Etl.Polly` package (#332).

### Changed

- **`EtlPipelineProgress.ErrorItemCount` now aggregates every stage (#335).** Previously it reported
  only the extractor's error-item count; it now sums the error-item counts of the source, every
  transformer, and the loader (each stage that implements `IReportsItemErrors`), so an item any
  stage's error policy discarded is reflected in the total. Pre-1.0 behaviour change.
- _Internal (no public API change):_ the base classes' `StartedAt` / `Elapsed` timing now reads
  through an injectable time source (#338), so downstream test kits can drive the `Report`
  throughput / ETA metrics from a fake clock (unblocks ETL-Test-Kit#262).

## [0.19.0] - 2026-07-29

Minor release: makes the `EtlPipelineProgress` record counters overflow-safe.

### Changed

- **Breaking (#285):** `EtlPipelineProgress`'s counters — `ExtractedItemCount`, `LoadedItemCount`, and
  `ErrorItemCount` — are now `long` instead of `int`, so a long-running pipeline can report more than
  `int.MaxValue` (~2.1 billion) records without overflow. This changes the record's getters, positional
  constructor, and `Deconstruct` from `int` to `long`; Package Validation against the 0.18.1 baseline
  waives the change via `CompatibilitySuppressions.xml`. `AssemblyVersion` stays pinned at `1.0.0.0`.
  Pre-1.0.

## [0.18.1] - 2026-07-27

Patch release. Purely additive — no breaking change.

### Added

- `Report(int currentItemCount, DateTimeOffset? startedAt, TimeSpan elapsed, int? totalItemCount = null)`
  constructor, a cross-assembly-safe way to build a `Report` with its timing/total snapshot values.

### Changed

- The `Report.StartedAt` / `Elapsed` / `TotalItemCount` documentation now steers cross-assembly
  callers to the new constructor instead of the object-initializer (`init`) form, and the AOT
  smoke test builds its report through the constructor.

### Fixed

- A `netstandard2.0`-compiled consumer that set `Report`'s `StartedAt` / `Elapsed` /
  `TotalItemCount` via the object-initializer (`init`) form and then ran on **.NET 6 or .NET 7**
  (which resolve this package's modern assembly) hit a `MissingMethodException`: an `init`
  setter carries an `IsExternalInit` modreq whose identity differs between the `netstandard2.0`
  polyfill and the built-in `net5.0+` type, so the compiled call did not match the runtime
  method. The new constructor takes the values as plain parameters — its signature is identical
  on every target framework — so consumers can set them without tripping the mismatch. The
  `init` setters are unchanged and remain safe within a single target framework.

## [0.18.0] - 2026-07-25

Minor release: adds an **opt-in per-item error-handling mechanism** (#84) to the
three base stages, so a worker can skip a bad item and keep going instead of
aborting the whole run. Also renames the `EtlPipelineProgress` counters for a
consistent `...ItemCount` naming (see *Changed* — a small, pre-1.0 breaking
change bundled here while `EtlPipelineProgress` is only days old).
`AssemblyVersion` remains `1.0.0.0`.

### Added

- `ItemErrorAction` (`Abort`, `Skip`) and `ItemErrorContext` (item number,
  exception, and an optional lazy raw-content accessor) describing a failed item.
- `ExtractorBase`, `LoaderBase`, and `TransformerBase` each gain a protected
  `HandleItemError(ItemErrorContext)` helper — call it from a worker's `catch`
  block and re-throw when it returns `Abort` — plus a `virtual OnItemError`
  policy hook (default `Abort`) that a derived stage overrides to surface its own
  error-handling knob.
- `CurrentErrorItemCount` on each base stage, counting items discarded by an
  error-`Skip`. It is kept distinct from `CurrentSkippedItemCount` (intentional
  skip-budget skips) so a failure is never silently absorbed into the skip total.
- `EtlPipelineProgress.ErrorItemCount`, surfacing an extractor's error-item
  count in the pipeline progress snapshot.

### Changed

- **Breaking:** renamed the `EtlPipelineProgress` counters for a consistent
  `...ItemCount` scheme — `RecordsExtracted` → `ExtractedItemCount` and
  `RecordsLoaded` → `LoadedItemCount` (the new error counter is `ErrorItemCount`,
  not `RecordsErrored`), aligning them with the base stages' `Current*ItemCount`. `EtlPipelineProgress` was introduced in 0.16.0; renaming now,
  while adoption is negligible, is far cheaper than doing it later. Package Validation
  against the 0.17.0 baseline waives the two removed accessors via
  `CompatibilitySuppressions.xml`.

## [0.17.0] - 2026-07-24

Minor release: a new **use-after-dispose contract** plus a substantial testing-depth
pass. The only behavioural change is the dispose guard described under *Changed* —
no public signatures were added, removed, or altered, so Package Validation passes
against 0.16.1 and no binding redirect is needed (`AssemblyVersion` remains
`1.0.0.0`).

### Changed

- **Using a disposed component now throws `ObjectDisposedException`.** Every public
  entry point on `ExtractorBase`, `LoaderBase`, and `TransformerBase`
  (`ExtractAsync` / `LoadAsync` / `TransformAsync`, all overloads) rejects calls made
  after `Dispose()` or `DisposeAsync()` instead of silently running. **Upgrade note:**
  code that reused a component after disposing it previously "worked" and will now
  throw — construct a new instance per run instead. `Dispose` remains idempotent.

### Added

- **Mutation testing is now a release gate.** Stryker runs on every PR with a
  `break` threshold; the suite's mutation score is **~97%**. Coverage added along the
  way pins down per-run counter/timestamp reset, `StartedAt`/`Elapsed` semantics,
  dispose-stage behaviour across all `Extract()` overloads, aggregate disposal
  failures, and exact exception messages.
- **The library is verified context-agnostic.** A counting `SynchronizationContext`
  test proves no internal await marshals a continuation back to the caller's context,
  so `.Result`/`.Wait()` from a UI or legacy-ASP.NET thread cannot deadlock on it.
- **Concurrency stress testing** with Microsoft Coyote, exercising the base classes'
  interleavings for races in the counter/timestamp machinery.
- **Allocation-free hot-path verification** — the documented per-record and
  per-progress-tick members are asserted to allocate zero bytes per call.
- **Long-running GC / allocation profiling** (`tools/GcProfileWorkload`) to catch
  steady-state leaks and Gen2 growth over sustained runs.
- **End-to-end SourceLink debug-step-into verification**, so consumers can step from
  their code into this library's sources.
- **Consumer-side reproducible-build verification** — releases publish a manifest of
  each shipped assembly's SHA-256 so a third party can rebuild from the tag and
  confirm byte-for-byte equality. See [`docs/REPRODUCIBLE-BUILD.md`](docs/REPRODUCIBLE-BUILD.md).

### Fixed

- De-flaked `SystemProgressTimerTests.StopTimer_prevents_further_callbacks`, which
  could fail on a slow or loaded runner.

### Security

- **SLSA build-provenance attestation** is now generated for release artifacts, in
  addition to the SBOM that already shipped. (Package signing remains outstanding —
  tracked in #208.)

## [0.16.1] - 2026-07-22

Patch release: maintenance, testing, and supply-chain hardening. **No API or
behavioural change** — the compiled assembly is identical to 0.16.0; consumers can
upgrade without any code change and without a binding redirect (`AssemblyVersion`
remains `1.0.0.0`).

### Added

- Verified **Native-AOT and trim** compatibility — a `PublishAot` + `PublishTrimmed`
  smoke consumer is published for `linux-x64` and run on every PR, so AOT/trim
  regressions are caught before they reach a consumer's published app.
- Verified **globalization / `CultureInfo` invariance** — the suite now runs under
  `tr-TR`, `de-DE`, `zh-CN`, `ar-SA`, and `ja-JP` in addition to `en-US`.
- Architecture Decision Records under [`docs/adr/`](docs/adr/index.md), a
  migration-guide convention under `docs/migrations/`, and a "Release path &
  compromise scope" appendix in `SECURITY.md`.

### Security

- **ABI-compatibility gate**: Package Validation now fails the pack if a non-major
  release breaks binary/API compatibility against the previously published version.
- All GitHub Actions are pinned to commit SHAs, and a workflow-security audit
  (zizmor + actionlint) runs on every PR to keep them pinned and hardened.

## [0.16.0] - 2026-07-20

Minor release: adds a generic, format-agnostic ETL pipeline. No breaking change.

### Added

- `EtlPipeline` — a generic, format-agnostic pipeline that composes any source, transformer
  stages, and a loader into a single runnable flow, complementing the existing fluent
  `Pipeline` (Extract/Transform/Load) builder:
  - `EtlPipeline.Create()` returns a fresh builder seed; `From(IAsyncEnumerable<T>)` and
    `From(ExtractorBase<T, TProgress>)` factories start the chain from any source. Format
    packages extend the `EtlPipeline` instance with class-named source factories, e.g.
    `EtlPipeline.Create().CsvExtractor<Order>("orders.csv")`.
  - `IEtlPipeline<T>` with `Through` (four overloads — an `ITransformAsync<T, TOut>` or
    `ITransformWithCancellationAsync<T, TOut>` transformer, or a stream-to-stream delegate,
    with or without a `CancellationToken`), `To<TProgress>(LoaderBase<T, TProgress>)`, and
    `AsAsyncEnumerable()`.
  - `IEtlPipelineSink.RunAsync(IProgress<EtlPipelineProgress>?, CancellationToken)` and the
    `EtlPipelineProgress` record (`RecordsExtracted`, `RecordsLoaded`, `Elapsed`).
  - The pipeline is lazy and streaming. The LINQ-flavored operators (`Where`, `Select`, …) are
    provided separately by `Wolfgang.Etl.Transformers` as extension methods layered over
    `Through`, so the core takes no dependency on them.
  - `EtlPipelineSinkExtensions.DisposingOwned(params object[])` wraps a sink so resources opened
    by the code that built the pipeline (for example a file stream a path-based factory created)
    are disposed after the run, whether it succeeds or throws.

## [0.15.0] - 2026-06-28

Minor release: adds an opt-in dry-run contract. No breaking change.

### Added

- `ISupportDryRun` — an opt-in interface exposing `bool IsDryRun { get; set; }` for
  ETL stages that support a dry run: the full pipeline is exercised but the external
  side effect that mutates a destination or source is skipped. Implemented by the
  stage that honours it (not by the base classes). (#259)

## [0.14.1] - 2026-06-25

Patch release: a robustness fix and documentation accuracy. No public API change.

### Changed

- **Docs** — README corrected: generated HTML is written to
  `docfx_project/_site/` and published to the `gh-pages` branch (the `docs/`
  folder holds supplementary markdown guides, not generated output). Added the
  v0.14.0 `Report` timing/throughput, disposal, and per-run-reset capabilities
  to the Features table and Quick Start. (#254)

### Fixed

- `Report.EstimatedRemaining` no longer throws `OverflowException` for a
  pathologically low throughput (a single item after a very long elapsed time
  with a large total); the projected estimate is clamped to
  `TimeSpan.MaxValue`. (#255)

## [0.14.0] - 2026-06-24

Adds timing/throughput reporting and resource-lifecycle management to the
base classes. MINOR per SemVer — additions are source- and binary-additive,
with one behavioral change (per-run counter reset) and one binary-sensitive
addition: the base classes now implement `IDisposable`/`IAsyncDisposable`,
so consumers that wrap a component in a `using` will now dispose it.

### Added

- `Report` now surfaces timing and throughput metrics: `StartedAt`,
  `Elapsed`, `TotalItemCount`, `ItemsPerSecond`, `PercentComplete`, and
  `EstimatedRemaining`. (#144, #91)
- `ExtractorBase`, `LoaderBase`, and `TransformerBase` implement
  `IAsyncDisposable` and `IDisposable`, with overridable `DisposeAsync()`,
  `Dispose()`, and `Dispose(bool disposing)` so derived components can
  release resources deterministically. (#92)
- Protected `StartedAt` and `Elapsed` members on the three base classes,
  populated automatically once the first item is processed. (#144)

### Changed

- Per-run counters and timing now reset at the start of each enumeration,
  so a reused extractor, loader, or transformer reports the current run
  rather than cumulative totals across runs. (#246)

## [0.13.1] - 2026-06-19

Canonical maintenance round + binding-stability fix. No public API or
runtime behavior change vs v0.13.0. This release is the prerequisite
the downstream ETL family (`ETL-Test-Kit`, `ETL-Xml`, `ETL-Json`,
`ETL-FixedWidth`, `Etl-DbClient`, the in-development
`ETL-Csv`/`ETL-SqlBulkCopy`/`ETL-Transformers`) consumes by NuGet
reference — bumping it first lets each downstream pilot inherit the
canonical fixes cleanly rather than each fighting mixed-state
dependencies.

### Added

- **D8** — `verify-docs-build` job in `release.yaml` runs DocFX during
  the release pipeline before the NuGet push, so a docs build failure
  now blocks the package from shipping.
- **D8** — docs site version picker assets
  (`docfx_project/public/version-picker.js`,
  `docfx_project/versions.json`,
  `docs/DOCFX-VERSION-PICKER.md`).
- **A1** — `PublicApiAnalyzers` scaffolding (analyzers activate when
  `PublicAPI.Shipped.txt` / `PublicAPI.Unshipped.txt` are present
  alongside the csproj).
- **CI3** — canonical NuGet package metadata: `Authors`, `Copyright`,
  `RepositoryType`, SourceLink, snupkg symbol packages, deterministic
  CI build flag, and `EmbedUntrackedSources` hoisted to
  `Directory.Build.props`.
- **T3** — Stryker mutation-testing workflow (`stryker.yaml`).
- **T1** — coverage report published to docs site.
- **S1** — CodeQL `security-extended` query pack.
- **D6** — versions.json preservation guard on the docs deploy.

### Changed

- **C1** — fleet-wide template-drift sync: workflow files (`pr.yaml`,
  `release.yaml`, `docfx.yaml`, `codeql.yaml`,
  `build-all-versions.yaml`, `stryker.yaml`), `.editorconfig`,
  `BannedSymbols.txt`, `Directory.Build.props`, and per-context
  `tests/Directory.Build.props` consolidated to the canonical baseline.
- **Nullable** — `<Nullable>enable</Nullable>` consolidated into
  `Directory.Build.props` (was per-csproj); per-project opt-out via
  override still supported.
- **CI2** — Dependabot `github-actions` ecosystem added.
- **D3** — repo scripts hardened (`Setup-Labels.ps1`,
  `Fix-BranchRuleset.ps1`).
- `github/codeql-action/init` and `analyze` bumped v3 → v4 (Node.js
  20 → 24 deprecation).
- **Docs** — README accuracy pass: corrected the Target Frameworks
  table (dropped the untargeted .NET 4.7.0 / 4.7.1 rows, added the
  missing .NET Standard 2.0 row), analyzer count 7 → 8
  (`Microsoft.CodeAnalysis.PublicApiAnalyzers`), and the build
  prerequisite (.NET 8.0 → .NET 10.0 SDK). `CONTRIBUTING.md` analyzer
  list updated to match.

### Removed

- `REPO-INSTRUCTIONS.md` — the repo-template post-setup bootstrap
  checklist ("once you have completed the checklist below you can
  delete this file"); setup is long complete.

### Fixed

- **Docs** — corrected stale XML-doc `<example>` references found in a
  code-review pass: `LoaderBase` / `TransformerBase` examples referenced
  a non-existent `MaxItemCount` (corrected to `MaximumItemCount`), and
  `SystemProgressTimer` pointed at a non-existent `ManualProgressTimer`
  type (corrected to a resolvable `IProgressTimer` reference).
- **C4** — restored explicit `<AssemblyVersion>1.0.0.0</AssemblyVersion>`
  and added a prerelease-safe `<FileVersion>` (regex-strip property
  function) to the src csproj. The original C4 fanout had dropped
  these on the rationale that the hardcoded values were "stale"
  relative to released package versions — but that staleness was the
  correct binding-stability behaviour for libraries that ship a
  `net462` TFM. Without an explicit pin, SDK-derived `AssemblyVersion`
  would change on every minor/patch release, breaking .NET Framework
  consumers without a binding redirect. (See DateTime-Extensions v1.3.1
  for the post-mortem on what happens when this regression reaches a
  release.)

## Earlier releases

History before 0.13.1 is not recorded in this file. The earlier versions (v0.4.0 through v0.13.0) are
tags in the repository; all but v0.5.0, v0.5.1 and v0.5.2 also have notes on the
[GitHub releases page](https://github.com/Chris-Wolfgang/ETL-Abstractions/releases).

[Unreleased]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/v0.30.0...HEAD
[0.30.0]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/v0.29.0...v0.30.0
[0.29.0]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/v0.28.0...v0.29.0
[0.28.0]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/v0.27.0...v0.28.0
[0.27.0]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/v0.26.1...v0.27.0
[0.26.1]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/v0.26.0...v0.26.1
[0.26.0]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/v0.25.0...v0.26.0
[0.25.0]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/v0.24.0...v0.25.0
[0.24.0]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/0.23.4...v0.24.0
[0.23.4]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/0.23.3...0.23.4
[0.23.3]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/v0.23.2...0.23.3
[0.23.2]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/0.23.1...v0.23.2
[0.23.1]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/v0.23.0...0.23.1
[0.23.0]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/v0.22.0...v0.23.0
[0.22.0]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/v0.21.0...v0.22.0
[0.21.0]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/v0.20.0...v0.21.0
[0.20.0]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/v0.19.0...v0.20.0
[0.19.0]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/v0.18.1...v0.19.0
[0.18.1]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/v0.18.0...v0.18.1
[0.18.0]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/v0.17.0...v0.18.0
[0.17.0]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/v0.16.1...v0.17.0
[0.16.1]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/v0.16.0...v0.16.1
[0.16.0]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/v0.15.0...v0.16.0
[0.15.0]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/v0.14.1...v0.15.0
[0.14.1]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/v0.14.0...v0.14.1
[0.14.0]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/v0.13.1...v0.14.0
[0.13.1]: https://github.com/Chris-Wolfgang/ETL-Abstractions/compare/v0.13.0...v0.13.1
