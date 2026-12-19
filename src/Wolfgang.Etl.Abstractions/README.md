# Wolfgang.Etl.Abstractions

Interface and base classes for building ETLs

[![NuGet](https://img.shields.io/nuget/v/Wolfgang.Etl.Abstractions.svg?logo=nuget&label=NuGet)](https://www.nuget.org/packages/Wolfgang.Etl.Abstractions/)
[![Downloads](https://img.shields.io/nuget/dt/Wolfgang.Etl.Abstractions.svg?logo=nuget&label=downloads)](https://www.nuget.org/packages/Wolfgang.Etl.Abstractions/)
[![PR build](https://img.shields.io/github/actions/workflow/status/Chris-Wolfgang/ETL-Abstractions/pr.yaml?event=pull_request&label=PR%20build&logo=github)](https://github.com/Chris-Wolfgang/ETL-Abstractions/actions/workflows/pr.yaml)
[![release](https://img.shields.io/github/actions/workflow/status/Chris-Wolfgang/ETL-Abstractions/release.yaml?event=release&label=release&logo=github)](https://github.com/Chris-Wolfgang/ETL-Abstractions/actions/workflows/release.yaml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/Chris-Wolfgang/ETL-Abstractions/blob/main/LICENSE)
[![.NET](https://img.shields.io/badge/.NET-Multi--Targeted-purple.svg)](https://dotnet.microsoft.com/)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?logo=github)](https://github.com/Chris-Wolfgang/ETL-Abstractions)

---

## 📦 Installation

```bash
dotnet add package Wolfgang.Etl.Abstractions
```

**NuGet Package:** Available on NuGet.org

---

## 📄 License

This project is licensed under the **MIT License**. See the [LICENSE](https://github.com/Chris-Wolfgang/ETL-Abstractions/blob/main/LICENSE) file for details.

---

## 📚 Documentation

- **GitHub Repository:** [https://github.com/Chris-Wolfgang/ETL-Abstractions](https://github.com/Chris-Wolfgang/ETL-Abstractions)
- **API Documentation:** https://Chris-Wolfgang.github.io/ETL-Abstractions/
- **Formatting Guide:** [README-FORMATTING.md](https://github.com/Chris-Wolfgang/ETL-Abstractions/blob/main/docs/README-FORMATTING.md)
- **Architecture Decisions:** [docs/adr/](https://github.com/Chris-Wolfgang/ETL-Abstractions/blob/main/docs/adr/index.md) — the *why* behind non-obvious design choices
- **Verify the build:** [REPRODUCIBLE-BUILD.md](https://github.com/Chris-Wolfgang/ETL-Abstractions/blob/main/docs/REPRODUCIBLE-BUILD.md) — rebuild from source and confirm the shipped assembly
- **Contributing Guide:** [CONTRIBUTING.md](https://github.com/Chris-Wolfgang/ETL-Abstractions/blob/main/CONTRIBUTING.md)

---

## 🔒 Verify the build

This library is built **deterministically**, so you don't have to trust our CI — you
can rebuild it yourself from any release tag and confirm the shipped assembly, byte
for byte. Each release attaches a `SHA256SUMS.txt` with the expected `sha256` of every
target framework's assembly and symbol file, for all four `Wolfgang.Etl.*` packages, and a
`BUILD-MANIFEST.txt` recording the SDK and environment it was built with. See
[**docs/REPRODUCIBLE-BUILD.md**](https://github.com/Chris-Wolfgang/ETL-Abstractions/blob/main/docs/REPRODUCIBLE-BUILD.md) for the step-by-step
verification procedure.

---

## 🚀 Quick Start

```csharp
using System;
using System.Collections.Generic;
using System.Runtime.CompilerServices;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions;

// Create a custom extractor by inheriting from ExtractorBase
public class MyExtractor : ExtractorBase<string, Report>
{
    protected override async IAsyncEnumerable<string> ExtractWorkerAsync(
        [EnumeratorCancellation] CancellationToken token)
    {
        // Stands in for awaiting your real data source (a reader, a query, an HTTP call)
        await Task.Yield();

        IncrementCurrentItemCount();
        yield return "item1";
    }

    protected override Report CreateProgressReport()
    {
        // StartedAt/Elapsed are populated by the base class once the first item is processed;
        // the Report derives ItemsPerSecond / EstimatedRemaining from them. Use the timing
        // constructor rather than init-setters: see the remarks on Report.
        return new Report(CurrentItemCount, StartedAt, Elapsed);
    }
}

// Use the extractor
var extractor = new MyExtractor();
await foreach (var item in extractor.ExtractAsync())
{
    Console.WriteLine(item);
}
```

---

## 🔗 Fluent Pipeline API

Compose an extractor, zero or more transformers, and a loader into a single executable
pipeline with a fluent, strongly-typed chain. The compiler enforces that each stage's
output type matches the next stage's input — mismatches surface as build errors, not
runtime exceptions.

```csharp
await Pipeline
    .Extract(csvExtractor).WithProgress(extractProgress)
    .Transform(parseRecord)
    .Transform(enrichFromApi).WithProgress(enrichProgress)
    .Load(sqlLoader).WithProgress(loadProgress)
    .WithName("nightly-import")
    .RunAsync(cancellationToken);
```

**Key properties:**

- **Compile-time type safety** — each `.Transform(...)` is constrained to accept the
  previous stage's output type; `.Load(...)` must match the final stage.
- **Opt-in progress** — `.WithProgress(...)` is only available on stages whose underlying
  extractor/transformer/loader implements the progress-capable interface. Calling it on
  a stage that doesn't support progress is a compile error.
- **One-shot execution** — calling `RunAsync` a second time on the same pipeline throws
  `InvalidOperationException`. Construct a new pipeline per run.
- **Raw exception propagation** — stage exceptions bubble up unchanged; stage instances
  retain their `CurrentItemCount` and other state for post-mortem inspection.
- **Caller-owned lifetimes by default** — the pipeline does not dispose the stages you
  hand it unless you opt in with `.DisposeStagesOnCompletion()` (see below).

The pipeline is syntactic sugar over the existing `IAsyncEnumerable` composition — there
is no new runtime behavior, no buffering, and no additional allocations per item.

### Disposing stages

By default the caller owns stage lifetimes. When the stages are owned by the call site and
should not outlive the run — the common short-lived case — opt into automatic disposal with
`.DisposeStagesOnCompletion()` instead of wrapping every stage in its own `using`:

```csharp
await Pipeline
    .Extract(csvExtractor)
    .Transform(parseRecord)
    .Load(sqlLoader)
    .DisposeStagesOnCompletion()
    .RunAsync(cancellationToken);
```

- Each stage that implements `IAsyncDisposable` is disposed via `DisposeAsync`; otherwise, if
  it implements `IDisposable`, via `Dispose`. Stages that implement neither are skipped.
- Stages are disposed in **reverse construction order** (loader → transformers → extractor),
  matching the LIFO convention of nested `using`/`await using` blocks and DI-scope disposal.
- Disposal runs whether the run succeeded or threw, and every stage is disposed even if an
  earlier disposal throws. If the run **succeeded**, any disposal failures surface together as
  an `AggregateException`. If the run **threw**, that exception propagates unchanged (disposal
  still runs, but its own failures are suppressed so the run's failure stays the primary signal).


## Generic `EtlPipeline`

Use `EtlPipeline` to compose an extractor, zero or more transformers, and a loader with `From`, `Through`, and `To`. `RunAsync` can report aggregate source and sink progress as `EtlPipelineProgress`; overloads on each stage accept a separate observer for that stage's progress type.

```csharp
await EtlPipeline
    .Create()
    .From(extractor, extractProgress)
    .Through(transformer, transformProgress)
    .To(loader, loadProgress)
    .RunAsync(pipelineProgress, cancellationToken);
```

For short-lived resources created while building a pipeline, `DisposingOwned(resource1, resource2)` disposes them in reverse order after the run, including when the run fails. See the [migration guide](https://github.com/Chris-Wolfgang/ETL-Abstractions/blob/main/docs/migrating-pipeline-to-etlpipeline.md) for the full call-shape map and progress details.

## Construction options

Pass an options record to a stage's base constructor to configure it before a run:

```csharp
using Wolfgang.Etl.Abstractions;

var options = new ExtractorOptions
{
    SkipItemCount = 10,
    MaximumItemCount = 100,
    ErrorPolicy = _ => ItemErrorAction.Skip
};
```

Use `TransformerOptions` and `LoaderOptions` for the corresponding stages. The `MaximumItemCount` and `SkipItemCount` setters on stage instances are obsolete; configure those values through the constructor options instead. `WorkerResilience` is a separate per-stage wrapper around worker execution, with a delegate type specific to each stage.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| Async Streaming | Built on `IAsyncEnumerable<T>` for efficient, non-blocking data pipelines |
| Fluent Pipeline | `Pipeline.Extract(...).Transform(...).Load(...).RunAsync()` with compile-time stage typing |
| Progress Reporting | Built-in `IProgress<T>` support with configurable reporting intervals |
| Throughput & ETA | `Report` exposes `StartedAt`, `Elapsed`, `ItemsPerSecond`, `PercentComplete`, and `EstimatedRemaining` derived from the item count and elapsed time |
| Resource Disposal | Base classes implement `IDisposable` / `IAsyncDisposable`; override `Dispose(bool)` or `DisposeAsync()` to release resources deterministically |
| Per-run State | Item counts and timing reset at the start of each enumeration, so a reused component reports the current run rather than cumulative totals |
| Per-item Error Handling | Configure each stage's `ErrorPolicy` (`Abort` by default, or `Skip`) with `ItemErrorContext` and `ItemErrorAction`; the pipeline sums per-stage failures into `EtlPipelineProgress.ErrorItemCount` |
| Middleware / Interceptors | Use `WithMiddleware(...)` to apply per-item logging, validation, metrics, throttling, or deduplication through `IItemMiddleware<T>` (`Continue` / `Drop`) |
| Retry Seam | Each base stage's `WorkerResilience` delegate wraps worker execution for a retry / resilience strategy (for example Polly); it defaults to direct execution and adds no dependency |
| Cancellation | Full `CancellationToken` support across all operations |
| Multi-TFM | Targets .NET Framework 4.6.2–4.8.1, .NET Standard 2.0, and .NET 5.0–11.0 |
| Skip & Limit | `SkipItemCount` and `MaximumItemCount` configure stage limits through options records; the stage-property setters are obsolete |
| Property Selection | `PropertySelector.Resolve(...)` validates a direct property expression and returns its `PropertyInfo` for code-first schema builders |
| Thread Safety | `Interlocked`-based counters for safe concurrent progress tracking |

---

## 🎯 Supported Frameworks

This library targets:

- **.NET Framework:** 4.6.2, 4.7.2, 4.8, 4.8.1
- **.NET Standard:** 2.0
- **.NET:** 5.0, 6.0, 7.0, 8.0, 9.0, 10.0, 11.0

See the [NuGet package page](https://www.nuget.org/packages/Wolfgang.Etl.Abstractions/) for the authoritative per-TFM compatibility matrix.

## 🔍 Code Quality & Static Analysis

This project enforces **strict code quality standards** through **8 specialized analyzers** and custom async-first rules:

### Analyzers in Use

1. **Microsoft.CodeAnalysis.NetAnalyzers** - Built-in .NET analyzers for correctness and performance
2. **Roslynator.Analyzers** - Advanced refactoring and code quality rules
3. **AsyncFixer** - Async/await best practices and anti-pattern detection
4. **Microsoft.VisualStudio.Threading.Analyzers** - Thread safety and async patterns
5. **Microsoft.CodeAnalysis.BannedApiAnalyzers** - Prevents usage of banned synchronous APIs
6. **Meziantou.Analyzer** - Comprehensive code quality rules
7. **SonarAnalyzer.CSharp** - Industry-standard code analysis
8. **Microsoft.CodeAnalysis.PublicApiAnalyzers** - Tracks the public API surface to catch unintended breaking changes

### Async-First Enforcement

This library uses **`BannedSymbols.txt`** to prohibit synchronous APIs and enforce async-first patterns:

**Blocked APIs Include:**
- ❌ `Task.Wait()`, `Task.Result` - Use `await` instead
- ❌ `Thread.Sleep()` - Use `await Task.Delay()` instead
- ❌ Synchronous file I/O (`File.ReadAllText`) - Use async versions
- ❌ Synchronous stream operations - Use `ReadAsync()`, `WriteAsync()`
- ❌ `Parallel.For/ForEach` - Use `Task.WhenAll()` or `Parallel.ForEachAsync()`
- ❌ Obsolete APIs (`WebClient`, `BinaryFormatter`)

**Why?** To ensure all code is **truly async** and **non-blocking** for optimal performance in async contexts.

---

## 🛠️ Building from Source

### Prerequisites
- [.NET 11.0 SDK](https://dotnet.microsoft.com/download) to build this repository (`global.json` pins 11.0.100 with `latestFeature` roll-forward). That is a build-tool requirement only: your own project can target any framework the package ships for (.NET Framework 4.6.2+, `netstandard2.0`, or .NET 5 through 11)
- Optional: [PowerShell Core](https://github.com/PowerShell/PowerShell) for formatting scripts

### Build Steps

```bash
# Clone the repository
git clone https://github.com/Chris-Wolfgang/ETL-Abstractions.git
cd ETL-Abstractions

# Restore dependencies
dotnet restore

# Build the solution
dotnet build --configuration Release

# Run tests
dotnet test --configuration Release

# Run code formatting (PowerShell Core)
pwsh ./scripts/format.ps1
```

### Code Formatting

This project uses `.editorconfig` and `dotnet format`:

```bash
# Format code
dotnet format

# Verify formatting (as CI does)
dotnet format --verify-no-changes
```

See [README-FORMATTING.md](https://github.com/Chris-Wolfgang/ETL-Abstractions/blob/main/docs/README-FORMATTING.md) for detailed formatting guidelines.

### Building Documentation

This project uses [DocFX](https://dotnet.github.io/docfx/) to generate API documentation:

```bash
# Install DocFX (one-time setup)
dotnet tool install -g docfx

# Generate API metadata and build documentation
cd docfx_project
docfx metadata  # Extract API metadata from source code
docfx build     # Build HTML documentation

# The generated site is written to docfx_project/_site/
# (the release/docs workflow publishes it to the gh-pages branch)
```

The documentation is deployed to GitHub Pages when a GitHub Release is published (through `release.yaml`) or when a maintainer runs `docfx.yaml` manually. A push to `main` alone does not deploy the documentation.

**Local Preview:**
```bash
# Serve documentation locally (with live reload)
cd docfx_project
docfx build --serve

# Open http://localhost:8080 in your browser
```

**Documentation Structure:**
- `docfx_project/` - DocFX configuration and source files
- `docfx_project/_site/` - Generated HTML site (published to the `gh-pages` branch → GitHub Pages)
- `docs/` - Supplementary markdown guides (formatting, release workflow, version picker, workflow security)
- `docfx_project/index.md` - Main landing page content
- `docfx_project/docs/` - Additional documentation articles
- `docfx_project/api/` - Auto-generated API reference YAML files

---

## 🤝 Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](https://github.com/Chris-Wolfgang/ETL-Abstractions/blob/main/CONTRIBUTING.md) for:
- Code quality standards
- Build and test instructions
- Pull request guidelines
- Analyzer configuration details

---


## 🙏 Acknowledgments

- Built with [.NET](https://dotnet.microsoft.com/) and the async streaming APIs
- Static analysis powered by Roslyn, Roslynator, Meziantou, and SonarAnalyzer
- Documentation generated with [DocFX](https://dotnet.github.io/docfx/)

