# Review flow map — ETL-Abstractions

The thorough code review (`claude-sessions/standards/code-review.md`) uses this map. A **file pass** reads every file. A **flow pass** traces each flow below end to end, through every file it crosses, and checks the invariants listed against it. When a reviewer finds a flow that is missing, they add it here in the ledger PR.

## Areas

A file belongs to the first area whose pattern it matches.

| # | Area | Paths |
|---|---|---|
| 1 | abstractions-src | `src/Wolfgang.Etl.Abstractions/`, `src/Wolfgang.Etl.ErrorPolicies/` |
| 2 | testkit-src | `src/Wolfgang.Etl.TestKit/`, `src/Wolfgang.Etl.TestKit.Xunit/` |
| 3 | tests-abstractions | `tests/Wolfgang.Etl.Abstractions.*`, `tests/Wolfgang.Etl.ErrorPolicies.*` |
| 4 | tests-testkit | `tests/Wolfgang.Etl.TestKit.*` |
| 5 | examples-docs | `examples/`, `benchmarks/`, `tools/`, `docs/`, `docfx_project/`, `changelog/`, root `*.md` |
| 6 | ci-build | `.github/`, `scripts/`, `.githooks/`, `.config/`, and the root build and config files (`Directory.Build.*`, `.editorconfig`, `.globalconfig`, `BannedSymbols.txt`, `global.json`, `*.sln`, `coverlet.runsettings`, `.gitleaks*`, `.gitattributes`, `.gitignore`, `.template-version`) |

## Invariants

| Id | Name | Meaning |
|---|---|---|
| I1 | count-exact | `CurrentItemCount` / `CurrentSkippedItemCount` advance exactly once per item. `SkipItemCount` and `MaximumItemCount` are honoured exactly, including 0, `int.MaxValue` and values beyond the input. |
| I2 | cancel | A cancelled token stops the work promptly, surfaces as `OperationCanceledException` (or the documented outcome), and leaves no work running after the call returns. |
| I3 | progress | Reports are monotonic. A final report reflects the true end state on success, failure and cancellation. No report arrives after the call has returned. Reports are never raised concurrently with each other. |
| I4 | cleanup | Timers, enumerators and disposable stages are stopped and disposed on every path (success, exception, cancel, early break), in the order the ADRs require (ADR 0006). |
| I5 | thread-safety | Shared counters and state are safe under the concurrency the API allows (Interlocked, no torn reads); re-entrant or repeated use is either supported or rejected clearly. |
| I6 | contract-fidelity | A TestKit.Xunit contract test fails for an implementation that breaks the contract and passes for one that keeps it. No vacuous assertions, no timing flakiness, and the docs describe exactly what the test checks. |
| I7 | api-stability | Every public-surface change is tracked in PublicAPI files, is compatible with the package-validation baseline, and keeps AssemblyVersion within policy (ADR 0007/0010/0015). |
| I8 | tfm-parity | Behaviour is the same on every target framework. Polyfills match the BCL semantics they stand in for. Trim and AOT annotations are truthful (ADR 0016/0018). |
| I9 | fail-closed | A CI or release gate that cannot evaluate fails instead of passing. Floors (coverage, mutation, benchmarks) read real results. |

## Flows

| Id | Flow | Path | Invariants |
|---|---|---|---|
| F1 | Extract | `ExtractorBase.ExtractAsync` overloads → `ExtractWorkerAsync` → skip/max → `IncrementCurrentItemCount` → progress timer → caller enumeration | I1 I2 I3 I4 I5 I8 |
| F2 | Transform | `TransformerBase.TransformAsync` overloads → `TransformWorkerAsync` → counts → progress | I1 I2 I3 I4 I5 |
| F3 | Load | `LoaderBase.LoadAsync` overloads → `LoadWorkerAsync` → counts → progress → completion | I1 I2 I3 I4 I5 |
| F4 | Progress timer lifecycle | `CreateProgressTimer` / `SystemProgressTimer` / `ITimerCore` / `ITimeSource` → `Elapsed` → `CreateProgressReport` → `FinalProgressReport` → stop/dispose | I3 I4 I5 I8 |
| F5 | EtlPipeline run | `EtlPipeline.Create().From(...).Through(...).To(...).RunAsync` → `EtlPipelineImpl` → `EtlPipelineSink` → `EtlRunState` / `RunOutcome` / `EtlPipelineProgress` → stage disposal | I1 I2 I3 I4 |
| F6 | Legacy Pipeline API | `Pipeline` / `PipelineImpl` / `StageList` / `*StageWithProgress` → `PipelineWithLoadProgress` | I2 I3 I4 |
| F7 | Middleware and item errors | `WithMiddleware` / `IItemMiddleware` / `MiddlewareResult` → `IReportsItemErrors` → `ItemErrorContext` / `ItemErrorAction` → `DefaultItemErrorPolicy` and ErrorPolicies `ItemErrorPolicy` / `ItemErrorPolicyLog` | I1 I2 I5 |
| F8 | Contract tests for downstream libraries | TestKit doubles (`TestExtractor`/`TestLoader`/`TestTransformer`, `Faulty*`, `ManualProgressTimerCore`, `ManualTimeSource`) → TestKit.Xunit `*ContractTests` → used by ETL-Csv, ETL-Json and the other libraries | I6 I3 I2 |
| F9 | Packaging and release | `Directory.Build.*` → pack → PublicAPI analyzers → package validation baseline → SourceLink / reproducible build → `release.yaml` | I7 I8 I9 |
| F10 | CI gates | `pr.yaml` stages, `build-pr.ps1`, coverage, stryker, fuzz, AOT, coyote, benchmarks, security scans | I9 I8 |
