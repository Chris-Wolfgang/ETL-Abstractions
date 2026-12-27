window.BENCHMARK_DATA = {
  "lastUpdate": 1798352547492,
  "repoUrl": "https://github.com/Chris-Wolfgang/ETL-Abstractions",
  "entries": {
    "Mutation score": [
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "45799097148b7de8d814fbda158240f01cc067bd",
          "message": "Merge pull request #326 from Chris-Wolfgang/vNext\n\nrelease: Wolfgang.Etl.Abstractions 0.18.0 — per-item error handling (#84) [HOLD until 2026-07-25]",
          "timestamp": "2026-07-25T13:01:09Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/45799097148b7de8d814fbda158240f01cc067bd"
        },
        "date": 1785049251668,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 97.23,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "5e5e9585b917785988ace8354c41942e02477cf0",
          "message": "Merge pull request #343 from Chris-Wolfgang/chore/post-release-baseline-0.20.0\n\nPost-release: baseline → 0.20.0",
          "timestamp": "2026-07-30T01:44:04Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/5e5e9585b917785988ace8354c41942e02477cf0"
        },
        "date": 1785653936961,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 100,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0b4e021245d0e9a77325da1f4927d080778529f0",
          "message": "Merge pull request #349 from Chris-Wolfgang/vNext\n\nRelease 0.21.0",
          "timestamp": "2026-08-03T18:13:29Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/0b4e021245d0e9a77325da1f4927d080778529f0"
        },
        "date": 1786256510861,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 100,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "23c2c320c65c6abc5d5bc11c1b4272a82404c967",
          "message": "Merge pull request #392 from Chris-Wolfgang/vNext\n\nchore: bump PackageValidation baselines to 0.23.0 (main)",
          "timestamp": "2026-08-15T20:58:03Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/23c2c320c65c6abc5d5bc11c1b4272a82404c967"
        },
        "date": 1786861158115,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 76.13,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "38779945e6de3cb00f8edefeee05180217eaa63e",
          "message": "test: InspectCode nits in the unit tests (usings, casts, using-initialisers, closure, override default) (#598)\n\nResolves 18 InspectCode alerts in test code.\n\nVerified locally: Release build 0 errors; unit suites green on net462 / net10.0.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-20T00:52:47Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/38779945e6de3cb00f8edefeee05180217eaa63e"
        },
        "date": 1789885572574,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 98.27,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f12341468745a07eacb04df3a7d9ee3461a7d49c",
          "message": "test(sourcelink): add the PDB gates across all four shipped packages (#652)\n\n* test(sourcelink): add the PDB gates across all four shipped packages\n\nPorts the ETL-SqlBulkCopy pilot, adapted for a multi-package repo. Each check\nruns per package rather than against a single PDB, because a symbol defect in\nany one of Abstractions, ErrorPolicies, TestKit or TestKit.Xunit is a broken\ndebugging experience for that package's consumers. Three checks x four packages\n= 12 cases, all passing.\n\nThe checks: the PDB is portable (BSJB magic), it carries a SourceLink record\nmapping this repo's sources to GitHub's raw host, and a real source URL built\nfrom that mapping resolves.\n\nCarries the pilot's two corrections to Etl-DbClient's original: the reachability\ncheck actually probes (DbClient's skips unconditionally, because a SourceLink\nmapping always contains the literal '*' it tested for), and the host is asserted\nby URI equality rather than substring, so a look-alike host cannot pass.\n\nAdded via `dotnet sln add` rather than hand-editing, since this repo still uses\nthe GUID-bearing .sln format.\n\nThe 23 build warnings are pre-existing out-of-support-TFM notices from the\nreferenced src projects' net5.0/6.0/7.0 slices: the existing Tests.Unit project\nemits the identical 23 on this branch. This project adds none.\n\nRefs #214.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* test(sourcelink): fail in CI on an unbuildable probe URL; clear the analyser findings\n\nPer Copilot on #652, plus the fixes Chris made to the same file in\nETL-Transformers#334.\n\nThe probe test returned successfully whenever BuildProbeUrl produced nothing. On\na developer machine that is correct -- a local unpushed build has no resolvable\nSHA -- but in CI the same path is taken by a malformed local-prefix mapping, a\ndocument-table mismatch and an unresolved SHA, so a broken PDB could satisfy the\ntwo structural checks and silently skip the resolution check this test exists to\nperform. It now asserts in CI, keyed off the CI environment variable, and keeps\nthe local skip.\n\nAlso ports the five analyser fixes from #334, which were my regression: I rewrote\nEtl-DbClient's version and dropped its ReSharper suppressions for the HttpClient\nfindings while keeping the shape that triggers them. Fixed by removing the cause\nrather than suppressing -- one static readonly HttpClient (which clears both the\nshort-lived-client and object-initialiser-inside-using findings), the redundant\nuri! dropped, the unused using removed, and the comment whose trailing ';' read\nas commented-out code rephrased.\n\nVerified: 12/12 tests, also 12/12 with CI=true so the new guard does not fire\nspuriously, 0 errors, and `jb inspectcode` on the project reports 0 findings.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* test(sourcelink): retry the probe before concluding the SHA is unresolvable\n\nFound while verifying the previous commit: rebasing produced a new local commit,\nand the four probe tests went red with \"SourceLink URL 404s\" against a path that\ndemonstrably exists at that commit. The commit was pushed, so the URL was correct.\nraw.githubusercontent.com simply had not indexed it yet -- measured propagation\nwas under two minutes, after which the identical URL returned 200.\n\nCI never saw this because a workflow starts minutes after the push. A developer\ncommitting and testing locally hits it every time, which is a false failure on\ncorrect code.\n\nThe probe now tries three times, five seconds apart, and a persistent 404 fails\nonly in CI, where the commit under test is always pushed and a dead URL is a real\ndefect. Locally it is almost always \"not pushed yet\", which is not something to\nfail a developer for. That is the same asymmetry as the unbuildable-URL guard\nadded in the previous commit.\n\nOne further S125: the first draft of the new comment ended a line with ';', which\nreads as commented-out code -- the exact trigger Chris rephrased away in\nETL-Transformers#334. Reworded, and the script now asserts no comment line in the\nfile ends in ';'.\n\nVerified: 12/12, 12/12 with CI=true, 0 errors, and `jb inspectcode` on the\nproject reports 0 findings.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* test(sourcelink): fail the probe on any status that is not a resolved file\n\nPer Copilot: only 404 was treated as a failure, so 400, 401, 500 and 503 all made\nthe reachability gate pass. A malformed URL or an unreadable repository would have\nbeen reported as success, which is the same silent-pass class as the two guards\nadded in the previous commit.\n\nStatuses are now classified rather than compared against one value:\n\n  2xx           resolved -- pass\n  403 / 429     GitHub rate-limiting the runner: infra, tolerated\n  5xx           server-side fault: infra, tolerated\n  404           retried, then fails in CI only (propagation delay is real)\n  other 4xx     the URL itself is wrong -- fail immediately, nothing to wait for\n\nTolerating 403/429/5xx is deliberate: those say nothing about SourceLink, and the\ntwo structural checks still carry the gate. Failing other 4xx immediately is also\ndeliberate -- a malformed URL will not become well-formed by waiting, so retrying\nit would only slow the suite down.\n\nSwitching to integer comparison made `using System.Net;` unused, which the\nanalyser flagged; removed.\n\nVerified per repo: 0 errors, tests green, tests green with CI=true, and\n`jb inspectcode` on the project reports 0 findings.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* test(sourcelink): only retry the probe in CI\n\nObserved while re-verifying: the suite took 40 s on ETL-Abstractions instead of\nunder a second. The retry was firing on a local unpushed commit and waiting ten\nseconds per package for a 404 that cannot fail the test anyway, since a persistent\n404 only fails in CI.\n\nThe retry now runs only in CI, where waiting is the point. Locally a 404 skips\nimmediately. ETL-Abstractions goes 40 s back to 656 ms; the single-package suites\nare ~300 ms.\n\nVerified per repo: 0 errors, tests green, and `jb inspectcode` reports 0 findings.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-25T14:55:23Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/f12341468745a07eacb04df3a7d9ee3461a7d49c"
        },
        "date": 1790490716754,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 98.63,
            "unit": "%"
          },
          {
            "name": "Mutation score (tests/Wolfgang.Etl.TestKit.Tests.Unit)",
            "value": 98.9,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "bdc6c85424b88e44b260355d433e7c75663102df",
          "message": "chore: explicit usings on every TFM (no implicit/global usings in multi-TFM projects) (#656)\n\nDisable ImplicitUsings and drop the global `<Using Include=\"Xunit\" />` in the two\nmulti-target unit test projects (Abstractions.Tests.Unit, ErrorPolicies.Tests.Unit),\nand add the explicit using directives each file needs. With implicit usings on, the\nmodern TFM slices got System/System.Linq/etc. globally, so single-slice analysis\n(InspectCode) flagged the usings net462/netstandard need as redundant.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-28T14:43:46Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/bdc6c85424b88e44b260355d433e7c75663102df"
        },
        "date": 1791101974595,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 98.63,
            "unit": "%"
          },
          {
            "name": "Mutation score (tests/Wolfgang.Etl.TestKit.Tests.Unit)",
            "value": 98.9,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "790ccfe0486feeef6c0af5a17167286decd7653a",
          "message": "build(deps): Bump urllib3 from 2.7.0 to 2.8.0 in /.github/requirements (#666)\n\nBumps [urllib3](https://github.com/urllib3/urllib3) from 2.7.0 to 2.8.0.\n- [Release notes](https://github.com/urllib3/urllib3/releases)\n- [Changelog](https://github.com/urllib3/urllib3/blob/main/CHANGES.rst)\n- [Commits](https://github.com/urllib3/urllib3/compare/2.7.0...2.8.0)\n\n---\nupdated-dependencies:\n- dependency-name: urllib3\n  dependency-version: 2.8.0\n  dependency-type: indirect\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-10-10T21:26:46Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/790ccfe0486feeef6c0af5a17167286decd7653a"
        },
        "date": 1791700238102,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 98.63,
            "unit": "%"
          },
          {
            "name": "Mutation score (tests/Wolfgang.Etl.TestKit.Tests.Unit)",
            "value": 98.9,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f1da33a5f077ed04e6f0353bc62c941675b55051",
          "message": "fix(scripts): security-alerts updates the open summary issue instead of filing a new one (#720)\n\nGet-TrackedIssues keyed each marker to the LAST issue in the listing. The REST\nissues listing (state=all) is newest first, so with a closed old summary and an\nopen newer one the map kept the CLOSED issue, and every weekly run filed a\nduplicate summary issue. Prefer the OPEN issue for a marker, and between two of\nthe same state the higher number. Port of Chris-Wolfgang/repo-template#719.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-15T13:29:30Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/f1da33a5f077ed04e6f0353bc62c941675b55051"
        },
        "date": 1792305091474,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 98.63,
            "unit": "%"
          },
          {
            "name": "Mutation score (tests/Wolfgang.Etl.TestKit.Tests.Unit)",
            "value": 98.9,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7eb92e1ba30c6572bb0f8e3f023727536755f460",
          "message": "chore(inspectcode): mark EtlPipeline/ and Pipeline/ as non-namespace folders (#788)\n\n* docs: name the inheritdoc source on the internal pipeline stages\n\nStage<TSource> implements IExtractStage and ITransformStage, whose members\nare identical, so a bare <inheritdoc/> has two base candidates\n(InspectCode InheritdocInvalidUsage, code-scanning alerts 2352-2359).\nPoint each one at the ITransformStage member. Drop the <inheritdoc/> on\nthe internal EtlPipelineImpl.ThroughWithProgress, which implements nothing\n(alerts 2368 InheritdocInvalidUsage, 2369 MA0196); the comment below it\nalready explains the method, as on its ToWithProgress sibling.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* chore(inspectcode): mark EtlPipeline/ and Pipeline/ as non-namespace folders\n\nThe assembly uses one flat namespace, Wolfgang.Etl.Abstractions; these two\nfolders only organise files. InspectCode's CheckNamespace flags every new\nfile in them (code-scanning alerts 2351, 2367), and nine earlier ones were\ndismissed one by one as \"won't fix: by design\". A project-layer\nNamespaceFoldersToSkip entry states that design once.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-08T02:16:36Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/7eb92e1ba30c6572bb0f8e3f023727536755f460"
        },
        "date": 1794142608143,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 96.88,
            "unit": "%"
          },
          {
            "name": "Mutation score (tests/Wolfgang.Etl.TestKit.Tests.Unit)",
            "value": 98.9,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "da4686381433d4f8f423f89c2a07d76a7664fec6",
          "message": "build(deps): raise semgrep OpenTelemetry override floor to 1.45.2 (GHSA-mf5v-w3w3-f6cg) (#844)\n\n* test: give the endless test workers a cancellation exit and drop an unused using\n\nClears InspectCode code-scanning alerts #2404 (RedundantUsingDirective) and\n#2405/#2406 (S2190) in EnumeratorDisposalTests.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* build(deps): raise the semgrep OpenTelemetry override floor to 1.45.2\n\nopentelemetry-api 1.45.1 is affected by GHSA-mf5v-w3w3-f6cg (Dependabot\nalerts #78/#79). Recompiled semgrep.txt with uv, upgrading only the\nOpenTelemetry family.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-14T14:56:23Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/da4686381433d4f8f423f89c2a07d76a7664fec6"
        },
        "date": 1794749858737,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.Etl.Abstractions.Tests.Unit)",
            "value": 98.66,
            "unit": "%"
          },
          {
            "name": "Mutation score (tests/Wolfgang.Etl.TestKit.Tests.Unit)",
            "value": 98.9,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d2fc8df0b45afa9edea5242328bdebbf25582c99",
          "message": "chore(analyzers): S1133 off for the two obsolete contract-test forwarders (#958)\n\nSame per-file pattern as src/Wolfgang.Etl.Abstractions/.editorconfig uses for\nthe base stages' obsolete setters.\n\nRefs #889\n\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-11-16T21:24:18Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/d2fc8df0b45afa9edea5242328bdebbf25582c99"
        },
        "date": 1794865394427,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.Etl.Abstractions.Tests.Unit)",
            "value": 98.2,
            "unit": "%"
          },
          {
            "name": "Mutation score (tests/Wolfgang.Etl.ErrorPolicies.Tests.Unit)",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "Mutation score (tests/Wolfgang.Etl.TestKit.Tests.Unit)",
            "value": 98.28,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "MatheoPaiva",
            "username": "MatheoPaiva",
            "email": "64564295+MatheoPaiva@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "028d6b964dc560e2b4c08b1aa852f24b945679c8",
          "message": "docs: supersede outdated pipeline progress decisions (#914)\n\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-21T01:14:20Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/028d6b964dc560e2b4c08b1aa852f24b945679c8"
        },
        "date": 1795356642028,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.Etl.Abstractions.Tests.Unit)",
            "value": 98.22,
            "unit": "%"
          },
          {
            "name": "Mutation score (tests/Wolfgang.Etl.ErrorPolicies.Tests.Unit)",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "Mutation score (tests/Wolfgang.Etl.TestKit.Tests.Unit)",
            "value": 98.93,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f454ae0e5775edfc2a4945fe0c49032d119e60ec",
          "message": "fix: discard a failed run's final-report error with a catch filter (#1025)\n\nFinalProgressReport.TrySend ended in an empty `catch (Exception)` after\n#1021, which InspectCode reports as RCS1075 (alert 2494 on main 905f714).\nSend now wraps the single Report call in `catch (Exception) when\n(runFailed)`: the same behaviour (propagate on a run that did not fail,\ndiscard on a failed run) without the empty catch-all clause, and the\nduplicated Report call is gone.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-27T13:20:47Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/f454ae0e5775edfc2a4945fe0c49032d119e60ec"
        },
        "date": 1795933385167,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.Etl.Abstractions.Tests.Unit)",
            "value": 98.65,
            "unit": "%"
          },
          {
            "name": "Mutation score (tests/Wolfgang.Etl.ErrorPolicies.Tests.Unit)",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "Mutation score (tests/Wolfgang.Etl.TestKit.Tests.Unit)",
            "value": 98.93,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0d4d39e73cd36bc6972a0f487ea9a5efd29164a2",
          "message": "build(deps): bump the net8.0+ xunit.runner.visualstudio refs to 4.0.2 (#1029)\n\nHand bump: Dependabot cannot offer it because the test projects also\ntarget .NET Framework. Older-slot pins are untouched.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-06T02:40:40Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/0d4d39e73cd36bc6972a0f487ea9a5efd29164a2"
        },
        "date": 1796538202491,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.Etl.Abstractions.Tests.Unit)",
            "value": 98.65,
            "unit": "%"
          },
          {
            "name": "Mutation score (tests/Wolfgang.Etl.ErrorPolicies.Tests.Unit)",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "Mutation score (tests/Wolfgang.Etl.TestKit.Tests.Unit)",
            "value": 98.93,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d9c3fac592b3d3efaa0dfb979065a864b45af24e",
          "message": "test: clear the last three InspectCode findings in Tests.Unit (S3260, S3267, RedundantUsingDirective) (#1427)\n\n* test: clear the last three InspectCode findings in Tests.Unit (S3260, S3267, RedundantUsingDirective)\n\n- PropertySelectorTests.Address is never derived from: mark it sealed (S3260).\n- DisposeStagesTests.TrackingLoader: the loop body is now a call, not a bare if (S3267).\n- StageStateAssert: System.Diagnostics.CodeAnalysis is only used under NET5_0_OR_GREATER,\n  so the using sits inside the same #if (RedundantUsingDirective on the older TFMs).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: keep DisposeStagesTests line numbers stable in the S3267 fix\n\nThe helper-method version shifted the two ThrowingDisposable* Dispose lines by five,\nwhich re-minted the dismissed S3877 alerts #865/#866 as new alerts #2924/#2925 on this\nPR. The loop now filters with Where() in place (same number of lines, same behaviour:\nevery item is pulled, and with _throwOnLoad set the first one fails the load).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-12T16:18:50Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/d9c3fac592b3d3efaa0dfb979065a864b45af24e"
        },
        "date": 1797142863162,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.Etl.Abstractions.Tests.Unit)",
            "value": 98.65,
            "unit": "%"
          },
          {
            "name": "Mutation score (tests/Wolfgang.Etl.ErrorPolicies.Tests.Unit)",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "Mutation score (tests/Wolfgang.Etl.TestKit.Tests.Unit)",
            "value": 98.93,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f1a5faa683ad3de5fc1f68292d32f4bf1f349460",
          "message": "docs(release): describe the tag-push, draft-then-publish release flow (#1602)\n\nrelease.yaml now runs on `push: tags: ['v*']`, attaches the assets to a\ndraft release and publishes it last (the protected-only workflow PR).\nUpdate the docs that still said to click \"Publish release\" or that it\nruns on `release: published`:\n- RELEASE-WORKFLOW-SETUP.md: CLI and UI-draft-first flows, never click\n  Publish release, the Immutable releases setting, re-push-the-tag\n  recovery, a troubleshooting entry for the guard steps, the renamed\n  attach job, and the architecture diagram's entry point;\n- DOCFX-VERSION-PICKER.md and the Abstractions package README: trigger\n  wording;\n- both READMEs: drop `event=release` from the release badge, since runs\n  are now `push` events (matches ETL-Transformers#919).\n\nRefs #1033\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-20T02:42:34Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/f1a5faa683ad3de5fc1f68292d32f4bf1f349460"
        },
        "date": 1797747901332,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.Etl.Abstractions.Tests.Unit)",
            "value": 98.67,
            "unit": "%"
          },
          {
            "name": "Mutation score (tests/Wolfgang.Etl.ErrorPolicies.Tests.Unit)",
            "value": 96.55,
            "unit": "%"
          },
          {
            "name": "Mutation score (tests/Wolfgang.Etl.TestKit.Tests.Unit)",
            "value": 97.15,
            "unit": "%"
          },
          {
            "name": "Mutation score (tests/Wolfgang.Etl.TestKit.Xunit.Tests.Unit)",
            "value": 32.04,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "61e7f9c72cc892049e2118c5833af8f8de989699",
          "message": "build(deps): Bump the github-actions group with 3 updates (#1607)\n\nBumps the github-actions group with 3 updates: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [github/codeql-action/init](https://github.com/github/codeql-action) and [github/codeql-action/analyze](https://github.com/github/codeql-action).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.39.6 to 4.39.7\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/819595899d1cfe1cc8699600736abce75d59edb3...536ab0cf61cdc964bbc218ac93b5274e7c297b2c)\n\nUpdates `github/codeql-action/init` from 4.39.6 to 4.39.7\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/819595899d1cfe1cc8699600736abce75d59edb3...536ab0cf61cdc964bbc218ac93b5274e7c297b2c)\n\nUpdates `github/codeql-action/analyze` from 4.39.6 to 4.39.7\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/819595899d1cfe1cc8699600736abce75d59edb3...536ab0cf61cdc964bbc218ac93b5274e7c297b2c)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.39.7\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.39.7\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.39.7\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-24T01:18:23Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/61e7f9c72cc892049e2118c5833af8f8de989699"
        },
        "date": 1798352542984,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.Etl.Abstractions.Tests.Unit)",
            "value": 98.67,
            "unit": "%"
          },
          {
            "name": "Mutation score (tests/Wolfgang.Etl.ErrorPolicies.Tests.Unit)",
            "value": 96.55,
            "unit": "%"
          },
          {
            "name": "Mutation score (tests/Wolfgang.Etl.TestKit.Tests.Unit)",
            "value": 97.15,
            "unit": "%"
          },
          {
            "name": "Mutation score (tests/Wolfgang.Etl.TestKit.Xunit.Tests.Unit)",
            "value": 32.04,
            "unit": "%"
          }
        ]
      }
    ]
  }
}