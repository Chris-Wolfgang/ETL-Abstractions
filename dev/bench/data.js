window.BENCHMARK_DATA = {
  "lastUpdate": 1797873101663,
  "repoUrl": "https://github.com/Chris-Wolfgang/ETL-Abstractions",
  "entries": {
    "BenchmarkDotNet": [
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2c06923535b8d760669970004b7eac2ece2af1f3",
          "message": "Merge pull request #243 from Chris-Wolfgang/protected/abs-benchmarks-workflow\n\nperf: benchmarks gh-pages publish workflow (#164) — protected-only PR",
          "timestamp": "2026-06-23T21:08:14-04:00",
          "tree_id": "7942151e78a4919c34651826baaa0faf241563bd",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/2c06923535b8d760669970004b7eac2ece2af1f3"
        },
        "date": 1782263416100,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 15302.811548868814,
            "unit": "ns",
            "range": "± 58.8631603881769"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34198.547607421875,
            "unit": "ns",
            "range": "± 95.12442227010274"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 1486137.859375,
            "unit": "ns",
            "range": "± 1494.7625710723883"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3403820.5729166665,
            "unit": "ns",
            "range": "± 12863.918750360059"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29492.974939982098,
            "unit": "ns",
            "range": "± 120.47341917221921"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 28909.162358601887,
            "unit": "ns",
            "range": "± 119.94445496259374"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 41442.40933227539,
            "unit": "ns",
            "range": "± 213.02884720260144"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2894067.0208333335,
            "unit": "ns",
            "range": "± 14558.088746106725"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2819699.6666666665,
            "unit": "ns",
            "range": "± 5090.705051601289"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 3635955.2799479165,
            "unit": "ns",
            "range": "± 1730.5515228260963"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "29b938e468f428f3a2368d93bc1a35fa561e31b5",
          "message": "Merge pull request #247 from Chris-Wolfgang/feature/reset-run-state\n\nfix: reset per-run counters + timing each run (#246)",
          "timestamp": "2026-06-23T21:25:07-04:00",
          "tree_id": "7602a9d1bb487d169804d0644b6209910e855586",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/29b938e468f428f3a2368d93bc1a35fa561e31b5"
        },
        "date": 1782264429617,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 31706.635182698566,
            "unit": "ns",
            "range": "± 395.3932216107171"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34568.5647277832,
            "unit": "ns",
            "range": "± 69.93007120228653"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3076712.4791666665,
            "unit": "ns",
            "range": "± 3843.705544784554"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3393242.0807291665,
            "unit": "ns",
            "range": "± 48960.18219879418"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29934.69176228841,
            "unit": "ns",
            "range": "± 164.82196268167763"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 28941.132227579754,
            "unit": "ns",
            "range": "± 51.297241649865775"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 67522.33813476562,
            "unit": "ns",
            "range": "± 332.81411784215373"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2829918.6341145835,
            "unit": "ns",
            "range": "± 2134.475276187561"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2865575.8333333335,
            "unit": "ns",
            "range": "± 4591.978987410338"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6642997.669270833,
            "unit": "ns",
            "range": "± 20801.608430180397"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eb3a46349fdde7658dfcb87e857e9a9ffb2da583",
          "message": "Merge pull request #248 from Chris-Wolfgang/feature/async-disposable\n\nfeat: IAsyncDisposable/IDisposable on base classes (#92)",
          "timestamp": "2026-06-23T21:51:54-04:00",
          "tree_id": "9ca989361120e08ecde8a9579985f03efafdd549",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/eb3a46349fdde7658dfcb87e857e9a9ffb2da583"
        },
        "date": 1782266035496,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 31542.394073486328,
            "unit": "ns",
            "range": "± 114.39495081753778"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34034.97401936849,
            "unit": "ns",
            "range": "± 52.65117878895945"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3059995.4609375,
            "unit": "ns",
            "range": "± 9414.11398983909"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3342062.5533854165,
            "unit": "ns",
            "range": "± 3862.403914064617"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29365.838129679363,
            "unit": "ns",
            "range": "± 42.26355721956391"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29074.93191019694,
            "unit": "ns",
            "range": "± 71.34254898278093"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 75282.49051920573,
            "unit": "ns",
            "range": "± 2017.0391993237686"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2878086.86328125,
            "unit": "ns",
            "range": "± 1883.5057170427735"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2894422.4993489585,
            "unit": "ns",
            "range": "± 6894.159109510389"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6733863.377604167,
            "unit": "ns",
            "range": "± 6341.542743937732"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9714545ef6aa5460cd978f86b2294dedd9b79956",
          "message": "Merge pull request #251 from Chris-Wolfgang/release/v0.14.0\n\nchore: prep v0.14.0 release (version bump + changelog)",
          "timestamp": "2026-06-24T20:09:59-04:00",
          "tree_id": "47ed6dfb6df867225daa5735e08eac97805b5679",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/9714545ef6aa5460cd978f86b2294dedd9b79956"
        },
        "date": 1782346323508,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 31914.836954752605,
            "unit": "ns",
            "range": "± 96.45684721749096"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 35301.20790608724,
            "unit": "ns",
            "range": "± 68.1215231835136"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3126658.5494791665,
            "unit": "ns",
            "range": "± 9465.355887038977"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3363722.6080729165,
            "unit": "ns",
            "range": "± 17344.22430596229"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29212.665735880535,
            "unit": "ns",
            "range": "± 117.60220174411349"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29249.489018758137,
            "unit": "ns",
            "range": "± 43.15554565575019"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 72242.86814371745,
            "unit": "ns",
            "range": "± 245.43333840054717"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2875114.609375,
            "unit": "ns",
            "range": "± 5929.2768058133925"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2823102.2513020835,
            "unit": "ns",
            "range": "± 5659.149916078309"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6675932.807291667,
            "unit": "ns",
            "range": "± 7650.270471645234"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6932e5590bf64f1ea1f22214585df66c0812b481",
          "message": "Merge pull request #254 from Chris-Wolfgang/chore/code-review-fixes\n\nchore: address code-review findings (docs accuracy + minor polish)",
          "timestamp": "2026-06-25T12:18:16-04:00",
          "tree_id": "91babcdd04804edd2d66afc58a81f0bf1789fc6e",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/6932e5590bf64f1ea1f22214585df66c0812b481"
        },
        "date": 1782404424053,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 31208.53564453125,
            "unit": "ns",
            "range": "± 163.74990810645824"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34169.641927083336,
            "unit": "ns",
            "range": "± 131.02847456125437"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3096440.3802083335,
            "unit": "ns",
            "range": "± 6190.594765010549"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3297373.1959635415,
            "unit": "ns",
            "range": "± 3331.1645107508198"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29125.345825195312,
            "unit": "ns",
            "range": "± 102.37795574664851"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 28902.611251831055,
            "unit": "ns",
            "range": "± 48.46392133573189"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 71335.07458496094,
            "unit": "ns",
            "range": "± 203.39696334783056"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2834189.6966145835,
            "unit": "ns",
            "range": "± 19127.42500928163"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2934468.8971354165,
            "unit": "ns",
            "range": "± 21306.21507706952"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 7308094.278645833,
            "unit": "ns",
            "range": "± 15429.25668265705"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5e48b3c22d014d5b21b1193590b8c68b64bfce46",
          "message": "Merge pull request #255 from Chris-Wolfgang/fix/report-estimatedremaining-overflow\n\nfix: guard Report.EstimatedRemaining against TimeSpan overflow",
          "timestamp": "2026-06-25T12:30:30-04:00",
          "tree_id": "72a6334965a7d0f0ea936885bc38044b86764c3d",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/5e48b3c22d014d5b21b1193590b8c68b64bfce46"
        },
        "date": 1782405141454,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 24867.502451578777,
            "unit": "ns",
            "range": "± 71.73658215357969"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 27379.452870686848,
            "unit": "ns",
            "range": "± 200.40258647925575"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 2620272.0618489585,
            "unit": "ns",
            "range": "± 11370.031080836143"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 2679076.390625,
            "unit": "ns",
            "range": "± 14829.830116845907"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 25283.291056315105,
            "unit": "ns",
            "range": "± 77.92446234952132"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 25149.605524698894,
            "unit": "ns",
            "range": "± 48.279696381483745"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 55325.47889200846,
            "unit": "ns",
            "range": "± 71.69009930583111"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2476396.2552083335,
            "unit": "ns",
            "range": "± 483.4530738431164"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2483940.6341145835,
            "unit": "ns",
            "range": "± 2692.8593727400553"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 5344788.028645833,
            "unit": "ns",
            "range": "± 84485.45200628086"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e61f0de91b612722f465ffe0a276feba5f6a6a49",
          "message": "Merge pull request #256 from Chris-Wolfgang/release/v0.14.1\n\nchore: prep v0.14.1 release (version bump + changelog)",
          "timestamp": "2026-06-25T12:44:42-04:00",
          "tree_id": "b5b0d59a336643629a38787e4bbb12a2a32f52ef",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/e61f0de91b612722f465ffe0a276feba5f6a6a49"
        },
        "date": 1782406005471,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 31136.177124023438,
            "unit": "ns",
            "range": "± 23.321958794622816"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 33795.330881754555,
            "unit": "ns",
            "range": "± 150.87375183122174"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3094101.4596354165,
            "unit": "ns",
            "range": "± 1783.8359608792875"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3395195.6809895835,
            "unit": "ns",
            "range": "± 2409.487620028279"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29486.08614095052,
            "unit": "ns",
            "range": "± 99.78360366943589"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29338.104110717773,
            "unit": "ns",
            "range": "± 47.89527083909093"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 67393.64742024739,
            "unit": "ns",
            "range": "± 520.7973881491806"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2842683.8411458335,
            "unit": "ns",
            "range": "± 6745.750024706914"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2918058.7630208335,
            "unit": "ns",
            "range": "± 1170.7136076514787"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6799240.9765625,
            "unit": "ns",
            "range": "± 70553.48256466596"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6324df7fa2afb25ed16f6a06ec43d7702da3e972",
          "message": "Merge pull request #261 from Chris-Wolfgang/vNext\n\nrelease: v0.15.0 — ISupportDryRun",
          "timestamp": "2026-06-28T13:02:37-04:00",
          "tree_id": "734ebc7ceee3246c0f878b807e9ef4ff4b975153",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/6324df7fa2afb25ed16f6a06ec43d7702da3e972"
        },
        "date": 1782666282271,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 31607.01611328125,
            "unit": "ns",
            "range": "± 1023.7712354886028"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34506.33264160156,
            "unit": "ns",
            "range": "± 60.92196881849472"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3066810.97265625,
            "unit": "ns",
            "range": "± 3498.6290283245353"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3426570.078125,
            "unit": "ns",
            "range": "± 1356.8575655315701"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29361.308675130207,
            "unit": "ns",
            "range": "± 516.814444266043"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 28933.14805094401,
            "unit": "ns",
            "range": "± 38.399494753729414"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 67607.79602050781,
            "unit": "ns",
            "range": "± 167.8383279443381"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2850791.27734375,
            "unit": "ns",
            "range": "± 6579.038125445611"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2880390.16796875,
            "unit": "ns",
            "range": "± 3824.729241206419"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6688480.6640625,
            "unit": "ns",
            "range": "± 6183.073922613842"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e984573915d4cb92ce10a3388baddb3c7d4a53a2",
          "message": "Merge pull request #266 from Chris-Wolfgang/dependabot/github_actions/github-actions-640176b5ab\n\nchore(deps): bump actions/checkout from 6 to 7 in the github-actions group",
          "timestamp": "2026-07-09T16:32:52-04:00",
          "tree_id": "2a328ad6bc721904727b663f1f8ee5415a204be1",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/e984573915d4cb92ce10a3388baddb3c7d4a53a2"
        },
        "date": 1783629282913,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 25443.17409769694,
            "unit": "ns",
            "range": "± 61.16949716024827"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 27197.960255940754,
            "unit": "ns",
            "range": "± 106.76278428703739"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 2500247.44140625,
            "unit": "ns",
            "range": "± 4437.474362689682"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 2675990.37109375,
            "unit": "ns",
            "range": "± 4560.433118395221"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 25356.40705362956,
            "unit": "ns",
            "range": "± 76.10505747384981"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 24628.09654744466,
            "unit": "ns",
            "range": "± 239.80465021571274"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 55291.084940592445,
            "unit": "ns",
            "range": "± 870.2207663050373"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2486951.4088541665,
            "unit": "ns",
            "range": "± 777.8228987549776"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2472634.80859375,
            "unit": "ns",
            "range": "± 2505.078771066135"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 5103962.158854167,
            "unit": "ns",
            "range": "± 1336.900933996289"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "50f632659fe494aa2ebed8e243dff1d766a47aa8",
          "message": "Merge pull request #245 from Chris-Wolfgang/feature/dispose-stages\n\nfeat: opt-in Pipeline.DisposeStagesOnCompletion() (#133)",
          "timestamp": "2026-07-18T13:01:41-04:00",
          "tree_id": "b9436e8c9e35a9dfcfd99f39fbee95447ad7c399",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/50f632659fe494aa2ebed8e243dff1d766a47aa8"
        },
        "date": 1784394222430,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 30957.572347005207,
            "unit": "ns",
            "range": "± 95.00534139757345"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34574.882497151695,
            "unit": "ns",
            "range": "± 420.651981121649"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3089347.8619791665,
            "unit": "ns",
            "range": "± 33104.221525684596"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3327156.8828125,
            "unit": "ns",
            "range": "± 2352.830114467763"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29587.582041422527,
            "unit": "ns",
            "range": "± 280.466564475289"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29465.469889322918,
            "unit": "ns",
            "range": "± 98.07399399706873"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 67300.5927734375,
            "unit": "ns",
            "range": "± 310.2930901873712"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2856656.240234375,
            "unit": "ns",
            "range": "± 239.4358178709205"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2964943.6145833335,
            "unit": "ns",
            "range": "± 4659.982270866581"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6924789.651041667,
            "unit": "ns",
            "range": "± 6241.741232685318"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "22c7d450a4ab73ae2e3e98f8dde4fd8eacc8d985",
          "message": "Merge pull request #278 from Chris-Wolfgang/vNext\n\nrelease: Wolfgang.Etl.Abstractions 0.16.0 (vNext → main)",
          "timestamp": "2026-07-20T20:42:04-04:00",
          "tree_id": "a999ed440b8392f2731a23fd699eb0808e763f6c",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/22c7d450a4ab73ae2e3e98f8dde4fd8eacc8d985"
        },
        "date": 1784594648444,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 31213.568400065105,
            "unit": "ns",
            "range": "± 299.6521235887271"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 36572.21645100912,
            "unit": "ns",
            "range": "± 158.33052842976466"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3070944.2565104165,
            "unit": "ns",
            "range": "± 2678.7419978898206"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3380431.5950520835,
            "unit": "ns",
            "range": "± 40667.08439236489"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29966.721135457356,
            "unit": "ns",
            "range": "± 81.57410316157195"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29706.11447652181,
            "unit": "ns",
            "range": "± 85.83290253492184"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 68654.68408203125,
            "unit": "ns",
            "range": "± 262.3170934846805"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2863981.015625,
            "unit": "ns",
            "range": "± 8638.422022496778"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2943644.8385416665,
            "unit": "ns",
            "range": "± 1837.2466959193214"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6691726.28125,
            "unit": "ns",
            "range": "± 11809.09849091847"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0657b9e4283f3a9fb4de826c6b67d647ec2357d4",
          "message": "Merge pull request #306 from Chris-Wolfgang/release/ci-infra-0.16.1\n\nci: workflow / CI-infrastructure bundle for 0.16.1 (admin-bypass)",
          "timestamp": "2026-07-22T08:44:01-04:00",
          "tree_id": "64dee58436a866ff8ed96100eddf17aa577c7068",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/0657b9e4283f3a9fb4de826c6b67d647ec2357d4"
        },
        "date": 1784724362602,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 32059.649709065754,
            "unit": "ns",
            "range": "± 137.8791638677358"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34195.585133870445,
            "unit": "ns",
            "range": "± 93.66076639136202"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3097850.85546875,
            "unit": "ns",
            "range": "± 6485.680518413335"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3317207.0234375,
            "unit": "ns",
            "range": "± 33937.996216461244"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 30232.70036824544,
            "unit": "ns",
            "range": "± 187.50046764015784"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29509.600875854492,
            "unit": "ns",
            "range": "± 104.46812929861298"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 72690.12552897136,
            "unit": "ns",
            "range": "± 178.1186879740516"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2900995.9231770835,
            "unit": "ns",
            "range": "± 16611.657529566797"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2940362.0247395835,
            "unit": "ns",
            "range": "± 33835.18344458681"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 7102165.481770833,
            "unit": "ns",
            "range": "± 53081.30094510381"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "732efdde8618fea4bc263feda0037e2d9fb97ab2",
          "message": "Merge pull request #305 from Chris-Wolfgang/release/prep-0.16.1\n\nrelease: 0.16.1",
          "timestamp": "2026-07-22T10:04:06-04:00",
          "tree_id": "578e384a8ccb94e3c9320491470f716b06bea543",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/732efdde8618fea4bc263feda0037e2d9fb97ab2"
        },
        "date": 1784729162082,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 32688.512502034504,
            "unit": "ns",
            "range": "± 213.01288290577438"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34913.1728108724,
            "unit": "ns",
            "range": "± 92.90601829761779"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3227835.359375,
            "unit": "ns",
            "range": "± 5331.793855491133"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3403880.4401041665,
            "unit": "ns",
            "range": "± 29793.796946240178"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 31655.328531901043,
            "unit": "ns",
            "range": "± 117.35331683022335"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 32588.058044433594,
            "unit": "ns",
            "range": "± 149.83187729728172"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 70625.31201171875,
            "unit": "ns",
            "range": "± 1269.4931495812575"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 3210122.2981770835,
            "unit": "ns",
            "range": "± 297.86708111041185"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 3240046.2122395835,
            "unit": "ns",
            "range": "± 4670.818271378057"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6896450.057291667,
            "unit": "ns",
            "range": "± 10313.052399783468"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "33992ffac5727bfc63c62fd6d7301186fad152c8",
          "message": "Merge pull request #320 from Chris-Wolfgang/release/prep-0.17.0\n\nrelease: 0.17.0",
          "timestamp": "2026-07-23T21:39:13-04:00",
          "tree_id": "3acdc379432bf9b06f8ae4482e9ba7e9dad6ccb2",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/33992ffac5727bfc63c62fd6d7301186fad152c8"
        },
        "date": 1784857259931,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 32635.177775065105,
            "unit": "ns",
            "range": "± 95.51647773189825"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 35028.11218261719,
            "unit": "ns",
            "range": "± 387.8657479408494"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3220211.7493489585,
            "unit": "ns",
            "range": "± 5734.59641892182"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3439904.2486979165,
            "unit": "ns",
            "range": "± 5769.397030124281"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 33119.71512858073,
            "unit": "ns",
            "range": "± 40.01966686404218"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 31863.15596516927,
            "unit": "ns",
            "range": "± 98.21299228608584"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 69701.81351725261,
            "unit": "ns",
            "range": "± 118.3873780955796"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 3182391.859375,
            "unit": "ns",
            "range": "± 3983.3645830260316"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 3207955.4934895835,
            "unit": "ns",
            "range": "± 7473.333760456796"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6936332.84375,
            "unit": "ns",
            "range": "± 12973.308060016172"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "45799097148b7de8d814fbda158240f01cc067bd",
          "message": "Merge pull request #326 from Chris-Wolfgang/vNext\n\nrelease: Wolfgang.Etl.Abstractions 0.18.0 — per-item error handling (#84) [HOLD until 2026-07-25]",
          "timestamp": "2026-07-25T09:01:09-04:00",
          "tree_id": "7d597ea3c0643907c43fa7db075a91cec67ee978",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/45799097148b7de8d814fbda158240f01cc067bd"
        },
        "date": 1784984610248,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 31681.81527709961,
            "unit": "ns",
            "range": "± 92.93472870511734"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34341.70011393229,
            "unit": "ns",
            "range": "± 141.33996407345737"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3036697.7369791665,
            "unit": "ns",
            "range": "± 4708.394707196401"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3413362.4596354165,
            "unit": "ns",
            "range": "± 24700.402795805367"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29214.95098368327,
            "unit": "ns",
            "range": "± 85.95318478018915"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29373.47754414876,
            "unit": "ns",
            "range": "± 700.2322193031289"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 68595.50526936848,
            "unit": "ns",
            "range": "± 423.2903092461912"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 3054795.6002604165,
            "unit": "ns",
            "range": "± 4768.193788072737"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2922521.51171875,
            "unit": "ns",
            "range": "± 2840.262605891472"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 7287177.130208333,
            "unit": "ns",
            "range": "± 38994.55034843781"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3a14ba987efec2b7c0e65fdc0aae89bc33f8f5b8",
          "message": "Merge pull request #331 from Chris-Wolfgang/fix/report-timing-ctor\n\nfix: cross-assembly-safe Report timing constructor (0.18.1)",
          "timestamp": "2026-07-27T20:06:37-04:00",
          "tree_id": "8bdb1ced7eeae2d1d36ab263f92347fb1e402240",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/3a14ba987efec2b7c0e65fdc0aae89bc33f8f5b8"
        },
        "date": 1785197326245,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 31930.534067789715,
            "unit": "ns",
            "range": "± 658.2371578009119"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34010.91799926758,
            "unit": "ns",
            "range": "± 129.0833785595842"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3106942.7135416665,
            "unit": "ns",
            "range": "± 3078.2601995964997"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3369861.2369791665,
            "unit": "ns",
            "range": "± 3214.804757548345"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29861.78623453776,
            "unit": "ns",
            "range": "± 94.08997512637652"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29908.161814371746,
            "unit": "ns",
            "range": "± 70.64600581703343"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 68483.69946289062,
            "unit": "ns",
            "range": "± 285.6650714675182"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2854886.4140625,
            "unit": "ns",
            "range": "± 1462.1467840974312"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2870112.7330729165,
            "unit": "ns",
            "range": "± 326.26898943322766"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6728828.515625,
            "unit": "ns",
            "range": "± 4243.902731655375"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d4f55e21d36483278355efdcad57d48eea279c34",
          "message": "Merge pull request #337 from Chris-Wolfgang/vNext\n\nRelease v0.19.0 — overflow-safe progress counters",
          "timestamp": "2026-07-28T20:54:06-04:00",
          "tree_id": "39224f14ae5d7b1d4a2e8c5c15dbbee6ce02137c",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/d4f55e21d36483278355efdcad57d48eea279c34"
        },
        "date": 1785286563632,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 32910.385080973305,
            "unit": "ns",
            "range": "± 246.59303003672085"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34004.371744791664,
            "unit": "ns",
            "range": "± 117.01027694801975"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3169858.515625,
            "unit": "ns",
            "range": "± 5500.413298171225"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3394756.78125,
            "unit": "ns",
            "range": "± 3067.723086076393"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29437.69014485677,
            "unit": "ns",
            "range": "± 180.6071452454448"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29571.55258178711,
            "unit": "ns",
            "range": "± 74.8637522365654"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 67904.77030436198,
            "unit": "ns",
            "range": "± 161.19700302019683"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2847659.9375,
            "unit": "ns",
            "range": "± 472.1922286296104"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2848226.8541666665,
            "unit": "ns",
            "range": "± 5792.383492941568"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6883109.989583333,
            "unit": "ns",
            "range": "± 30238.32394807222"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5e5eff855352bb5ee95792a62df438772271635e",
          "message": "Merge pull request #341 from Chris-Wolfgang/chore/post-release-baseline-0.19.0\n\nPost-release: baseline → 0.19.0 (drop int→long suppressions)",
          "timestamp": "2026-07-28T21:51:08-04:00",
          "tree_id": "0736dc53373adf4496b21934bd9fe74b6a8adfe1",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/5e5eff855352bb5ee95792a62df438772271635e"
        },
        "date": 1785289988073,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 34346.27861531576,
            "unit": "ns",
            "range": "± 767.7271166066424"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 35690.69081624349,
            "unit": "ns",
            "range": "± 121.99168762232769"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3607541.7135416665,
            "unit": "ns",
            "range": "± 4820.553954320889"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3485849.25,
            "unit": "ns",
            "range": "± 1446.7723543303268"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 31901.971710205078,
            "unit": "ns",
            "range": "± 107.64253574413279"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 32595.139221191406,
            "unit": "ns",
            "range": "± 132.60242047288244"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 74138.58180745442,
            "unit": "ns",
            "range": "± 339.1681844140048"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 3219619.8020833335,
            "unit": "ns",
            "range": "± 3141.7580180829386"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 3208296.451171875,
            "unit": "ns",
            "range": "± 1993.4468905203664"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8852946.604166666,
            "unit": "ns",
            "range": "± 19787.514036475975"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9bbcaed318006bc970b34e9430583b1e12098914",
          "message": "Merge pull request #342 from Chris-Wolfgang/vNext-plus-one\n\nRelease v0.20.0 — retry seam, middleware, error aggregation",
          "timestamp": "2026-07-29T20:59:36-04:00",
          "tree_id": "6d0f66ea27f741762df0d8b106e21fa794d64a14",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/9bbcaed318006bc970b34e9430583b1e12098914"
        },
        "date": 1785373304561,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 33264.83210245768,
            "unit": "ns",
            "range": "± 858.3482366946234"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34792.25638834635,
            "unit": "ns",
            "range": "± 64.48475901895517"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3117587.5625,
            "unit": "ns",
            "range": "± 78193.90704888884"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3403166.25390625,
            "unit": "ns",
            "range": "± 3988.759794655839"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29909.5511525472,
            "unit": "ns",
            "range": "± 138.77199709350862"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29191.49988301595,
            "unit": "ns",
            "range": "± 134.40664293862665"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 81575.67272949219,
            "unit": "ns",
            "range": "± 1298.3885923522498"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2939807.4361979165,
            "unit": "ns",
            "range": "± 6446.269778291123"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2862787.6510416665,
            "unit": "ns",
            "range": "± 2886.522125540834"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6625909.760416667,
            "unit": "ns",
            "range": "± 5634.876130157398"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5e5e9585b917785988ace8354c41942e02477cf0",
          "message": "Merge pull request #343 from Chris-Wolfgang/chore/post-release-baseline-0.20.0\n\nPost-release: baseline → 0.20.0",
          "timestamp": "2026-07-29T21:44:04-04:00",
          "tree_id": "a4a03457e162855e2850e7a4f00aea4039ce212c",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/5e5e9585b917785988ace8354c41942e02477cf0"
        },
        "date": 1785375973439,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 31583.873189290363,
            "unit": "ns",
            "range": "± 115.28689686427228"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 35160.96792602539,
            "unit": "ns",
            "range": "± 104.53835631316898"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3107534.1640625,
            "unit": "ns",
            "range": "± 17584.772051305485"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3448047.61328125,
            "unit": "ns",
            "range": "± 4145.027564723044"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29626.396423339844,
            "unit": "ns",
            "range": "± 122.33354576748134"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 28745.347229003906,
            "unit": "ns",
            "range": "± 56.763752733836895"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 69584.28100585938,
            "unit": "ns",
            "range": "± 220.36328762445214"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2835179.5182291665,
            "unit": "ns",
            "range": "± 5152.038095929195"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2925295.2018229165,
            "unit": "ns",
            "range": "± 3396.484964473814"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6793926.755208333,
            "unit": "ns",
            "range": "± 24027.364375768884"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0b4e021245d0e9a77325da1f4927d080778529f0",
          "message": "Merge pull request #349 from Chris-Wolfgang/vNext\n\nRelease 0.21.0",
          "timestamp": "2026-08-03T14:13:29-04:00",
          "tree_id": "8afdfd7100f226e5f0dcf9fc19117733741a11d6",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/0b4e021245d0e9a77325da1f4927d080778529f0"
        },
        "date": 1785780948422,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 31739.802724202473,
            "unit": "ns",
            "range": "± 301.7022761879442"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34488.93621826172,
            "unit": "ns",
            "range": "± 93.33746794560396"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3124715.6940104165,
            "unit": "ns",
            "range": "± 9282.169049371676"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3391397.7330729165,
            "unit": "ns",
            "range": "± 370.5264434506989"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29440.852060953777,
            "unit": "ns",
            "range": "± 101.35993870949059"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29524.820373535156,
            "unit": "ns",
            "range": "± 161.11819784502399"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 69229.44856770833,
            "unit": "ns",
            "range": "± 174.2017859194949"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2909190.2252604165,
            "unit": "ns",
            "range": "± 10940.777310382022"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2910457.6940104165,
            "unit": "ns",
            "range": "± 2853.2617680686776"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 7096662.15625,
            "unit": "ns",
            "range": "± 29807.687845401626"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a03ef2fedf6c89a31bb1cd7c9936cbb36f628c02",
          "message": "Merge pull request #357 from Chris-Wolfgang/chore/fold-testkit\n\nRelease 0.22.0 — fold ETL-Test-Kit into this repo (#356)",
          "timestamp": "2026-08-13T09:34:05-04:00",
          "tree_id": "51e4b88cfe29fbea79eef3dbc28cee1818b301e2",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/a03ef2fedf6c89a31bb1cd7c9936cbb36f628c02"
        },
        "date": 1786628163253,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 33471.8779703776,
            "unit": "ns",
            "range": "± 20.18028438729984"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34943.3779296875,
            "unit": "ns",
            "range": "± 1031.666046386766"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3231163.9069010415,
            "unit": "ns",
            "range": "± 7840.546767812861"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3397719.4654947915,
            "unit": "ns",
            "range": "± 28863.376913568358"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 32600.56509399414,
            "unit": "ns",
            "range": "± 115.09383110930203"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 31778.29941813151,
            "unit": "ns",
            "range": "± 225.02069810452966"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 81979.81184895833,
            "unit": "ns",
            "range": "± 421.7887800130081"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 3218792.5442708335,
            "unit": "ns",
            "range": "± 2829.9844480008574"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 3215802.41796875,
            "unit": "ns",
            "range": "± 1533.5868509907941"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8103550.541666667,
            "unit": "ns",
            "range": "± 2795.965619633963"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9f7a22382c7e9c14e57c50983a9206e1c872c549",
          "message": "Merge pull request #384 from Chris-Wolfgang/chore/baseline-0.22.0\n\nchore(release): align all four PackageValidation baselines to 0.22.0",
          "timestamp": "2026-08-14T15:20:57-04:00",
          "tree_id": "60131ce865720bf0ec5b76b065ba9b25343fd5c5",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/9f7a22382c7e9c14e57c50983a9206e1c872c549"
        },
        "date": 1786735374605,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 32261.896341959637,
            "unit": "ns",
            "range": "± 364.15799521714877"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 35381.66305541992,
            "unit": "ns",
            "range": "± 290.01444589193056"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3147298.1979166665,
            "unit": "ns",
            "range": "± 4080.1891642462997"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3460913.9778645835,
            "unit": "ns",
            "range": "± 12980.283555153379"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 30769.176920572918,
            "unit": "ns",
            "range": "± 67.1035212022148"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29653.87747701009,
            "unit": "ns",
            "range": "± 69.75862046871877"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 84119.70609537761,
            "unit": "ns",
            "range": "± 199.43699171620807"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2858407.7447916665,
            "unit": "ns",
            "range": "± 718.8118438209126"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2921320.4205729165,
            "unit": "ns",
            "range": "± 6424.736099927367"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8379163.734375,
            "unit": "ns",
            "range": "± 2341.3678513388713"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "14b501ec91d5b9fbd80bdb0a2f12591dc7b98cf8",
          "message": "Merge pull request #387 from Chris-Wolfgang/vNext\n\nRelease 0.23.0 — WorkerResilience (#348) + code-scanning cleanup",
          "timestamp": "2026-08-15T15:10:19-04:00",
          "tree_id": "76dbc4cd9d9837465be4ba61e290813ae96bbd92",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/14b501ec91d5b9fbd80bdb0a2f12591dc7b98cf8"
        },
        "date": 1786821141292,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 31437.94061279297,
            "unit": "ns",
            "range": "± 27.96641033811806"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 35441.39617919922,
            "unit": "ns",
            "range": "± 192.632709964561"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3098821.1002604165,
            "unit": "ns",
            "range": "± 9825.677890218283"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3367759.9244791665,
            "unit": "ns",
            "range": "± 13412.899773968795"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29370.526423136394,
            "unit": "ns",
            "range": "± 120.41734342174317"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 28920.124740600586,
            "unit": "ns",
            "range": "± 55.27250065737482"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 83099.82495117188,
            "unit": "ns",
            "range": "± 222.44344040847193"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2850184.8151041665,
            "unit": "ns",
            "range": "± 11499.41639210105"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2887731.9557291665,
            "unit": "ns",
            "range": "± 15540.280690202235"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8131420.734375,
            "unit": "ns",
            "range": "± 6753.498115722863"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "23c2c320c65c6abc5d5bc11c1b4272a82404c967",
          "message": "Merge pull request #392 from Chris-Wolfgang/vNext\n\nchore: bump PackageValidation baselines to 0.23.0 (main)",
          "timestamp": "2026-08-15T16:58:03-04:00",
          "tree_id": "6f28a413495a08fd1b62609dbf120480d645b218",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/23c2c320c65c6abc5d5bc11c1b4272a82404c967"
        },
        "date": 1786827605742,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 31800.580780029297,
            "unit": "ns",
            "range": "± 307.54830997169506"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 36281.488749186195,
            "unit": "ns",
            "range": "± 253.8979487087474"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3127990.4661458335,
            "unit": "ns",
            "range": "± 11429.375798740686"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3916759.8196614585,
            "unit": "ns",
            "range": "± 15055.495493975353"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29872.644785563152,
            "unit": "ns",
            "range": "± 118.63128704029951"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 28800.820571899414,
            "unit": "ns",
            "range": "± 74.11664119421287"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 82518.81917317708,
            "unit": "ns",
            "range": "± 99.99541646215732"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2845985.0143229165,
            "unit": "ns",
            "range": "± 2552.770328339048"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2865319.8111979165,
            "unit": "ns",
            "range": "± 20383.721023751135"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8191735.723958333,
            "unit": "ns",
            "range": "± 1123.8189825546328"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e876d612b36696607440db69ca6b6c01d310a44c",
          "message": "Merge pull request #407 from Chris-Wolfgang/fix/benchmark-lockfile-churn\n\nfix: clean lockfile churn breaking the benchmark workflows (gh-pages switch)",
          "timestamp": "2026-08-17T08:38:12-04:00",
          "tree_id": "093218982f2d56985dad99c65d911fab322db47b",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/e876d612b36696607440db69ca6b6c01d310a44c"
        },
        "date": 1786970414042,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 31903.78672281901,
            "unit": "ns",
            "range": "± 144.72965526012857"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34751.544413248695,
            "unit": "ns",
            "range": "± 203.21047918256886"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3173447.02734375,
            "unit": "ns",
            "range": "± 5514.84562726297"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3456607.87890625,
            "unit": "ns",
            "range": "± 4092.332152079959"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29015.653350830078,
            "unit": "ns",
            "range": "± 66.90881584431567"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29097.257415771484,
            "unit": "ns",
            "range": "± 34.33747458756494"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 85416.88513183594,
            "unit": "ns",
            "range": "± 1048.0419648363127"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2875124.4192708335,
            "unit": "ns",
            "range": "± 2820.0048603268488"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2873499.3216145835,
            "unit": "ns",
            "range": "± 1566.7688225288678"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8068340.53125,
            "unit": "ns",
            "range": "± 9875.29665358656"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5186db0108d70de1e05bdd7c80fead246b414179",
          "message": "Merge pull request #406 from Chris-Wolfgang/vNext\n\nRelease 0.23.1",
          "timestamp": "2026-08-17T18:27:23-04:00",
          "tree_id": "512f3f4a93b74566cf729632273079e8019d7df1",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/5186db0108d70de1e05bdd7c80fead246b414179"
        },
        "date": 1787005768447,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 33511.38164265951,
            "unit": "ns",
            "range": "± 121.16583148247912"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 35223.92938232422,
            "unit": "ns",
            "range": "± 174.25090942486918"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3226846.8424479165,
            "unit": "ns",
            "range": "± 1713.7169739208118"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3335411.8841145835,
            "unit": "ns",
            "range": "± 2517.3013795519155"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29808.294474283855,
            "unit": "ns",
            "range": "± 131.02264257398073"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29762.065439860027,
            "unit": "ns",
            "range": "± 99.2941933996938"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 84486.51436360677,
            "unit": "ns",
            "range": "± 336.75281547310556"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2855788.0455729165,
            "unit": "ns",
            "range": "± 2140.497536501959"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2959976.84765625,
            "unit": "ns",
            "range": "± 8008.527434948032"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 9407115.291666666,
            "unit": "ns",
            "range": "± 21711.610142582238"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2b9ca55989c934f9cc2793121086a44a0da16da1",
          "message": "Merge pull request #421 from Chris-Wolfgang/vNext\n\nRelease 0.23.2",
          "timestamp": "2026-08-18T14:09:28-04:00",
          "tree_id": "818e990de6a3a9ead077dbc823b7c8c6927a55ed",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/2b9ca55989c934f9cc2793121086a44a0da16da1"
        },
        "date": 1787076686611,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 31941.615783691406,
            "unit": "ns",
            "range": "± 531.698054050727"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34885.07734171549,
            "unit": "ns",
            "range": "± 111.25141048986065"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3165365.1953125,
            "unit": "ns",
            "range": "± 3272.5724322457777"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3466908.1744791665,
            "unit": "ns",
            "range": "± 2160.342846739653"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 30409.424173990887,
            "unit": "ns",
            "range": "± 821.5457191306077"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29108.52246602376,
            "unit": "ns",
            "range": "± 56.43634834694361"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 82429.61051432292,
            "unit": "ns",
            "range": "± 309.00074671186957"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2855155.029296875,
            "unit": "ns",
            "range": "± 7420.317434770811"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2826378.8815104165,
            "unit": "ns",
            "range": "± 2601.2001881317738"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8001211.21875,
            "unit": "ns",
            "range": "± 33412.231794936335"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0e843945b98370e3973c8f0d229a0cc1b497e7e2",
          "message": "Merge pull request #425 from Chris-Wolfgang/chore/baseline-0.23.2\n\nchore: bump PackageValidation baselines to 0.23.2 (no version change)",
          "timestamp": "2026-08-18T21:08:05-04:00",
          "tree_id": "3e4e44523e2a19eedc7a52729dd48b2e3ea608c5",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/0e843945b98370e3973c8f0d229a0cc1b497e7e2"
        },
        "date": 1787101809236,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 32193.258728027344,
            "unit": "ns",
            "range": "± 656.9553182984853"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 35698.08504231771,
            "unit": "ns",
            "range": "± 137.5391388325523"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3162559.00390625,
            "unit": "ns",
            "range": "± 4527.364080952584"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3376237.1223958335,
            "unit": "ns",
            "range": "± 8282.149531846426"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29751.945119222004,
            "unit": "ns",
            "range": "± 155.089617437925"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 28961.55145263672,
            "unit": "ns",
            "range": "± 120.576117905684"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 81686.82682291667,
            "unit": "ns",
            "range": "± 163.44912601062592"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2875148.3125,
            "unit": "ns",
            "range": "± 6159.261124918694"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2932113.671875,
            "unit": "ns",
            "range": "± 10276.737699830326"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8228873.229166667,
            "unit": "ns",
            "range": "± 16100.182434317143"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d8a846d07ac4ead047bc74f3604b1553b0a33d43",
          "message": "Merge pull request #430 from Chris-Wolfgang/vNext\n\nRelease 0.23.3",
          "timestamp": "2026-08-20T22:38:36-04:00",
          "tree_id": "488d5288e3296d4b5b818a103f0c81f57a741fc6",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/d8a846d07ac4ead047bc74f3604b1553b0a33d43"
        },
        "date": 1787280037194,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 32639.121470133465,
            "unit": "ns",
            "range": "± 478.5666780075057"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 35884.88543701172,
            "unit": "ns",
            "range": "± 85.63791382131966"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3105382.15625,
            "unit": "ns",
            "range": "± 1091.871989750329"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3388120.4752604165,
            "unit": "ns",
            "range": "± 1873.5742712000936"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 30123.428064982098,
            "unit": "ns",
            "range": "± 377.62531952574585"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29345.31621805827,
            "unit": "ns",
            "range": "± 92.86166167974733"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 92536.99104817708,
            "unit": "ns",
            "range": "± 142.31413280578664"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2899623.9765625,
            "unit": "ns",
            "range": "± 4123.284480542903"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2902067.9869791665,
            "unit": "ns",
            "range": "± 43121.239055283506"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8305891.96875,
            "unit": "ns",
            "range": "± 6335.406558614803"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a6987f4cae434922e189c0d0d1bcf713343a39b5",
          "message": "Merge pull request #439 from Chris-Wolfgang/chore/baseline-0.23.3\n\nchore(pack): advance PackageValidation baseline to 0.23.3",
          "timestamp": "2026-08-28T09:17:29-04:00",
          "tree_id": "36b7341fa8650901422b8a753d6130ab3ec82229",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/a6987f4cae434922e189c0d0d1bcf713343a39b5"
        },
        "date": 1787923176444,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 32405.371083577473,
            "unit": "ns",
            "range": "± 105.3064308353556"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 35510.485107421875,
            "unit": "ns",
            "range": "± 152.8583812973163"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3200594.2122395835,
            "unit": "ns",
            "range": "± 3615.8032911276573"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3551832.28515625,
            "unit": "ns",
            "range": "± 3053.2579160516007"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29770.02052307129,
            "unit": "ns",
            "range": "± 68.8173078574188"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29147.501200358074,
            "unit": "ns",
            "range": "± 67.10825606912064"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 82903.7920735677,
            "unit": "ns",
            "range": "± 208.6027206506947"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2843321.8802083335,
            "unit": "ns",
            "range": "± 1721.7832741027366"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2884368.9479166665,
            "unit": "ns",
            "range": "± 10026.268405142719"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8161874.380208333,
            "unit": "ns",
            "range": "± 61661.71536463339"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2a8dcc9e50d5d5495449a9b731c4497f74fca808",
          "message": "Merge pull request #446 from Chris-Wolfgang/protected/423-workflow-timeouts\n\nmaint(ci): add fail-fast timeout-minutes to 11 workflows — protected-only",
          "timestamp": "2026-08-28T19:41:48-04:00",
          "tree_id": "4f89399a76a09db06cd2c75cb05c11de01884e8e",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/2a8dcc9e50d5d5495449a9b731c4497f74fca808"
        },
        "date": 1787960619012,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 33152.15584309896,
            "unit": "ns",
            "range": "± 74.42253095545618"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34883.86951700846,
            "unit": "ns",
            "range": "± 270.63914765271215"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3311788.1315104165,
            "unit": "ns",
            "range": "± 16195.801878302338"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3353642.3404947915,
            "unit": "ns",
            "range": "± 4964.934733314425"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 32737.667622884113,
            "unit": "ns",
            "range": "± 99.61515510201956"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 32530.289510091145,
            "unit": "ns",
            "range": "± 176.80798570955477"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 83308.96950276692,
            "unit": "ns",
            "range": "± 272.8580502981411"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 3208386.046875,
            "unit": "ns",
            "range": "± 8818.216003460584"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 3493050.4427083335,
            "unit": "ns",
            "range": "± 3205.84455295388"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8063269.708333333,
            "unit": "ns",
            "range": "± 6942.753565050598"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "93fc736132cb96c8d9822771d2b01a96ba4420c6",
          "message": "Merge pull request #448 from Chris-Wolfgang/vNext\n\nRelease 0.23.4 — coverage, CI hardening, and a real zero-tests fix",
          "timestamp": "2026-08-29T18:26:37-04:00",
          "tree_id": "68a7807251e69ee4e0a75c75437cb60ecfcefbdf",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/93fc736132cb96c8d9822771d2b01a96ba4420c6"
        },
        "date": 1788042515857,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 33889.70786539713,
            "unit": "ns",
            "range": "± 830.3864578999606"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34609.53389485677,
            "unit": "ns",
            "range": "± 116.88833969552442"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3256373.8372395835,
            "unit": "ns",
            "range": "± 5051.665926651925"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3337344.7220052085,
            "unit": "ns",
            "range": "± 2504.3866437117863"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 31630.97471110026,
            "unit": "ns",
            "range": "± 102.53484705465846"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 32540.54865519206,
            "unit": "ns",
            "range": "± 144.961480388436"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 78093.75136311848,
            "unit": "ns",
            "range": "± 221.86144122701356"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 3209895.8268229165,
            "unit": "ns",
            "range": "± 6091.457162889243"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 3285814.0598958335,
            "unit": "ns",
            "range": "± 2550.154631184043"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8180048.708333333,
            "unit": "ns",
            "range": "± 23244.817269094987"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b223d1a3aeda11a502010c82a1a8394af6e97f2d",
          "message": "Merge pull request #450 from Chris-Wolfgang/chore/baseline-0.23.4\n\nchore(pack): advance PackageValidation baseline to 0.23.4",
          "timestamp": "2026-08-29T19:27:56-04:00",
          "tree_id": "7b12dc398aa5240aa388348165de32cb8c11f5d5",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/b223d1a3aeda11a502010c82a1a8394af6e97f2d"
        },
        "date": 1788046190713,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 33349.0617574056,
            "unit": "ns",
            "range": "± 384.3338719710043"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 35389.802185058594,
            "unit": "ns",
            "range": "± 108.66662028329391"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3105726.2838541665,
            "unit": "ns",
            "range": "± 1800.530410795096"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3395312.1341145835,
            "unit": "ns",
            "range": "± 15189.550764052632"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29613.215260823566,
            "unit": "ns",
            "range": "± 82.52343596946655"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29486.92791748047,
            "unit": "ns",
            "range": "± 109.78649254373985"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 83015.55013020833,
            "unit": "ns",
            "range": "± 458.0728976113841"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2892520.7161458335,
            "unit": "ns",
            "range": "± 4727.303384370142"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2883051.57421875,
            "unit": "ns",
            "range": "± 16073.432288863438"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8202205.151041667,
            "unit": "ns",
            "range": "± 16044.558794692397"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e1c083ba99a1426984f13311527266a5dddea853",
          "message": "Merge pull request #458 from Chris-Wolfgang/fix/sourcelink-cve-2026-62900\n\nfix(deps): Microsoft.SourceLink.GitHub 8.0.0 → 10.0.401 (CVE-2026-62900)",
          "timestamp": "2026-09-11T08:44:44-04:00",
          "tree_id": "0b169db3a4c7a44f40250bb5fd27e1bb99d452e7",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/e1c083ba99a1426984f13311527266a5dddea853"
        },
        "date": 1789130810692,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 31796.615234375,
            "unit": "ns",
            "range": "± 88.62777469048338"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34752.14018758138,
            "unit": "ns",
            "range": "± 116.49667773471708"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3153651.12109375,
            "unit": "ns",
            "range": "± 6090.108902540985"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3482737.3463541665,
            "unit": "ns",
            "range": "± 46017.864015236686"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29626.53611755371,
            "unit": "ns",
            "range": "± 101.57271284831161"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29243.02215576172,
            "unit": "ns",
            "range": "± 205.48304822062852"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 97217.30033365886,
            "unit": "ns",
            "range": "± 369.69257184016243"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2877790.87890625,
            "unit": "ns",
            "range": "± 6491.063861268904"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2870840.91015625,
            "unit": "ns",
            "range": "± 2844.665193797695"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8429465.088541666,
            "unit": "ns",
            "range": "± 55572.00887950597"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5745bf45337b30da463ae362d8536c369592baff",
          "message": "Merge pull request #457 from Chris-Wolfgang/feat/456-isupportdryrun-readonly\n\nfeat!: remove ISupportDryRun",
          "timestamp": "2026-09-11T12:36:25-04:00",
          "tree_id": "05c12aeade32daaad0414d615402aacabb4ae43b",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/5745bf45337b30da463ae362d8536c369592baff"
        },
        "date": 1789144703863,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 33211.41327921549,
            "unit": "ns",
            "range": "± 144.704654190219"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34319.38602701823,
            "unit": "ns",
            "range": "± 101.9742468093821"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3241258.0859375,
            "unit": "ns",
            "range": "± 571.4761305903097"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3389418.9192708335,
            "unit": "ns",
            "range": "± 4862.928965460322"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 32598.009684244793,
            "unit": "ns",
            "range": "± 171.45138200376672"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 31863.78057861328,
            "unit": "ns",
            "range": "± 111.67640171903086"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 82200.68927001953,
            "unit": "ns",
            "range": "± 375.3757725515198"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 3235270.1354166665,
            "unit": "ns",
            "range": "± 41087.175726277506"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 3232338.4576822915,
            "unit": "ns",
            "range": "± 4640.6165039582065"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8154517.744791667,
            "unit": "ns",
            "range": "± 5175.779299394287"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f59739eecb7120128638f38bcbbad225e04fba87",
          "message": "Merge pull request #460 from Chris-Wolfgang/normalized-ctor\n\nfeat: per-stage options records and base constructors that accept them (ADR-0009)",
          "timestamp": "2026-09-13T19:02:37-04:00",
          "tree_id": "88f725334bb5dbe7c79aa749f53be6569ea7ffb1",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/f59739eecb7120128638f38bcbbad225e04fba87"
        },
        "date": 1789340674817,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 27612.17901611328,
            "unit": "ns",
            "range": "± 457.42849624744264"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 29881.994862874348,
            "unit": "ns",
            "range": "± 391.7440246436953"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 2773177.1790364585,
            "unit": "ns",
            "range": "± 41716.784575071986"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 2932528.7213541665,
            "unit": "ns",
            "range": "± 24573.84522330158"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 21874.726704915363,
            "unit": "ns",
            "range": "± 499.8092208318859"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 21767.207000732422,
            "unit": "ns",
            "range": "± 349.40064960805415"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 69833.89241536458,
            "unit": "ns",
            "range": "± 741.8331796728368"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2173298.396484375,
            "unit": "ns",
            "range": "± 32794.03627948321"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2163320.2819010415,
            "unit": "ns",
            "range": "± 16084.653581029384"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6837642.986979167,
            "unit": "ns",
            "range": "± 14127.058345506144"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "65bd49cbbd38fd25a6c0b581178266ccb75a7e4d",
          "message": "Merge pull request #464 from Chris-Wolfgang/keep-hidden-ctors\n\nrefactor(ctors): keep the hidden parameterless base ctors permanently; chain to this(options: null); prove identity by reflection",
          "timestamp": "2026-09-14T20:22:07-04:00",
          "tree_id": "46f0a40da3f2088ef8633bb0baa3c1ee2e977615",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/65bd49cbbd38fd25a6c0b581178266ccb75a7e4d"
        },
        "date": 1789431852997,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 33804.43271891276,
            "unit": "ns",
            "range": "± 801.4899169932419"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 35381.165364583336,
            "unit": "ns",
            "range": "± 91.13464482935477"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3157720.7884114585,
            "unit": "ns",
            "range": "± 7403.180515759541"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3772987.9153645835,
            "unit": "ns",
            "range": "± 11463.50273448644"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29242.609771728516,
            "unit": "ns",
            "range": "± 122.82220673217705"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29167.88383992513,
            "unit": "ns",
            "range": "± 186.3082158822811"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 84280.28068033855,
            "unit": "ns",
            "range": "± 318.5380330471152"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2961440.5110677085,
            "unit": "ns",
            "range": "± 558.8244480496504"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2873747.7259114585,
            "unit": "ns",
            "range": "± 3057.5955537858845"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8300260.03125,
            "unit": "ns",
            "range": "± 9900.02991799506"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "distinct": true,
          "id": "4f1ec5e9c76a9952f14b803ba9b1e7581318986c",
          "message": "release: 0.24.0\n\nMINOR from 0.23.4. Construction-time configuration for every base stage\n(ADR-0009): ExtractorOptions / LoaderOptions / TransformerOptions records\nand constructors accepting them on all six base classes, with the\nparameterless constructors retained permanently and hidden. Guard\nexceptions unified across target frameworks via C# 14 static extension\npolyfills. Pre-1.0 removals: ISupportDryRun, and the generic\nSupportsDryRunContractTests<TSut> (now non-generic).\n\nThis commit folds PublicAPI.Unshipped into Shipped for Abstractions and\nTestKit.Xunit and dates the CHANGELOG. The Version bump lives in the\nprotected-file PR (Directory.Build.props), as for 0.23.4.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-09-16T17:30:19-04:00",
          "tree_id": "296c8e0c4f6d6b279f7d4ec314e2f152c50c0726",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/4f1ec5e9c76a9952f14b803ba9b1e7581318986c"
        },
        "date": 1789594336169,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 33227.087565104164,
            "unit": "ns",
            "range": "± 169.24929311363303"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34641.823333740234,
            "unit": "ns",
            "range": "± 136.80285866999688"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3318417.5859375,
            "unit": "ns",
            "range": "± 31701.36502756203"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3409707.2721354165,
            "unit": "ns",
            "range": "± 28564.504183587203"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 32093.320170084637,
            "unit": "ns",
            "range": "± 256.93580851019937"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 32444.529205322266,
            "unit": "ns",
            "range": "± 135.74492000830534"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 83292.06341552734,
            "unit": "ns",
            "range": "± 232.92296281083176"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 3196354.5872395835,
            "unit": "ns",
            "range": "± 1454.6146657275647"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 3254231.3893229165,
            "unit": "ns",
            "range": "± 13333.763366999401"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8160440.890625,
            "unit": "ns",
            "range": "± 6561.657675238894"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "55a3018429a6dde4678f283258e256fc2dcd1b96",
          "message": "build: drop NuGet lock files and RestorePackagesWithLockFile (#477)\n\nThe 39 packages.lock.json files were never enforced (RestoreLockedMode was\nnever set), so they were pure restore churn. Fleet decision 2026-09-16: lock\nfiles add only a content hash on exact-pinned nuget.org packages and, where\nenforced, break every PR on each SDK patch (D20-Dice NU1004 on the injected\nMicrosoft.NET.ILLink.Tasks). The Scorecard nugetCommand finding is suppressed\nfleet-wide in repo-template#557.\n\nRemoved the property from Directory.Build.props and deleted the lock files.\nVerified a restore creates none. The \"restore tracked files\" comments in\nbenchmarks.yaml / pr-benchmarks.yaml still mention the lock files; harmless,\nleft for the next workflow PR.\n\nCo-authored-by: Chris Wolfgang <cwolfgan@ptd.net>\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-16T20:57:55-04:00",
          "tree_id": "ca3ebc68654c8040fb4815d0db10222468714249",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/55a3018429a6dde4678f283258e256fc2dcd1b96"
        },
        "date": 1789606787953,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 33240.106282552086,
            "unit": "ns",
            "range": "± 120.70627040181812"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34659.209340413414,
            "unit": "ns",
            "range": "± 116.54088676991505"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3256850.77734375,
            "unit": "ns",
            "range": "± 1991.1497916640094"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3391937.650390625,
            "unit": "ns",
            "range": "± 1783.3050432137204"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 32048.78584798177,
            "unit": "ns",
            "range": "± 604.5208294832626"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 31844.447408040363,
            "unit": "ns",
            "range": "± 155.87988434140843"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 79208.46779378255,
            "unit": "ns",
            "range": "± 262.53913146457336"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 3222946.1497395835,
            "unit": "ns",
            "range": "± 7126.934439180095"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 3235754.71875,
            "unit": "ns",
            "range": "± 46454.77102661182"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8218857.239583333,
            "unit": "ns",
            "range": "± 77241.85214186192"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eedec58d80275de7a32bcedcf959997b04a3156c",
          "message": "ci: pin every workflow action to a commit SHA with an exact # vX.Y.Z comment (#476)\n\nRan repo-template's scripts/pin-actions.ps1 -PinTags: tag references become\nSHA pins and major-only comments (# v7) become the exact tag on the pinned\ncommit (# v7.0.1), so zizmor's ref-version-mismatch stops firing when the\nmajor tag moves on. Only the ref/comment text changed. Dependabot keeps the\nprecision it finds, so this stays converted.\n\n13 already exact, 71 line(s) rewritten, 0 tag reference(s), 0 pinned SHA(s) with no tag\n\nRefs Chris-Wolfgang/repo-template#447\n\nCo-authored-by: Chris Wolfgang <cwolfgan@ptd.net>\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-16T21:31:09-04:00",
          "tree_id": "942663bde285f083cc071a7b9bbf761717235fdf",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/eedec58d80275de7a32bcedcf959997b04a3156c"
        },
        "date": 1789608791530,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 32280.99863688151,
            "unit": "ns",
            "range": "± 100.75668824690568"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34784.139709472656,
            "unit": "ns",
            "range": "± 88.5430422918405"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3161952.2005208335,
            "unit": "ns",
            "range": "± 4654.2790647417005"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3386020.0911458335,
            "unit": "ns",
            "range": "± 6476.923909596963"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 30244.0239054362,
            "unit": "ns",
            "range": "± 141.44041764943236"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29517.173431396484,
            "unit": "ns",
            "range": "± 49.878528907423515"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 85846.08439127605,
            "unit": "ns",
            "range": "± 185.3444319214805"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2850144.2350260415,
            "unit": "ns",
            "range": "± 3474.4232776987537"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2901980.0026041665,
            "unit": "ns",
            "range": "± 7316.521670522797"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8285179.697916667,
            "unit": "ns",
            "range": "± 31904.111304753143"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1e40d76a3fee20e212cd4ef2efeceb629250f186",
          "message": "chore: take template updates via scripts/upgrade.ps1 (safe bucket) + .template-version (#478)\n\n* chore: take template updates via scripts/upgrade.ps1 (safe bucket) and stamp .template-version\n\nBase = repo-template a5b7a4f7a (last template sync in this repo's history).\nIn sync : 3 file(s);Safe    : 25 file(s);Review  : 18 file(s);Removed : 1 file(s) no longer in the template;\n\nApplied the safe bucket (template changed, local untouched since the base, or\nnew in the template), plus: license-audit.yaml taken from the template where\nthe local allowlist was a subset (old .github/license/ layout removed),\ntfm-parity wired into pr.yaml Stage 2 + build-pr.ps1 where the anchors exist,\nand .template-version stamped with this repo's placeholder values. Review\nbucket (customised here AND changed upstream) untouched; sidecars discarded.\n\nRelease build of the solution after the change: ok (with .editorconfig HELD BACK: template version fails the Release build - see log)\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* ci: inline zizmor ignore for pull_request_target (accepted design) so the new actions-audit gate passes\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* build: take the template .editorconfig (CA2007 enforced in src/); ConfigureAwait(false) on the six await-using enumerator sites in TestKit.Xunit\n\nThe sweep held .editorconfig back because the template's version (CA2007 =\nwarning in src/, TreatWarningsAsErrors in Release) failed on six\n`await using var enumerator = ….GetAsyncEnumerator();` lines in the shipped\nTestKit.Xunit contract-test bases. Split each into `var enumerator = …;` +\n`await using var enumeratorDisposal = enumerator.ConfigureAwait(false);` so\nthe enumerator keeps its type and disposal does not capture the caller's\nsynchronization context — the library-code rule the .editorconfig enforces.\nNo behaviour change for consumers on a context-free test host; correct for\nconsumers that block on a context. Release build clean; Abstractions and\nTestKit unit suites pass on every TFM.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* fix(license-audit): map xunit's license.txt URL to Apache-2.0 (TestKit.Xunit pulls xunit.abstractions; same as repo-template)\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* chore: review follow-ups — Validate-DocsDeploy resolves links (as repo-template#563); doc says the validator is a manual post-deploy check\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* chore: review follow-ups (round 2)\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Chris Wolfgang <cwolfgan@ptd.net>\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-17T17:10:32-04:00",
          "tree_id": "3ecb8af0bbe2a463791a96c1069ba15f84f6153e",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/1e40d76a3fee20e212cd4ef2efeceb629250f186"
        },
        "date": 1789679556752,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 32279.670633951824,
            "unit": "ns",
            "range": "± 402.225202155271"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 35534.12316894531,
            "unit": "ns",
            "range": "± 114.57460445033043"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3167401.578125,
            "unit": "ns",
            "range": "± 3480.1351296530343"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3410260.7591145835,
            "unit": "ns",
            "range": "± 6140.697683895801"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29644.99819437663,
            "unit": "ns",
            "range": "± 116.93136368171547"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29181.739552815754,
            "unit": "ns",
            "range": "± 91.3628702829186"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 82610.88431803386,
            "unit": "ns",
            "range": "± 354.9310820529048"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2921453.59765625,
            "unit": "ns",
            "range": "± 2923.0113285222333"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2886328.6953125,
            "unit": "ns",
            "range": "± 1947.3337494626505"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8107503.541666667,
            "unit": "ns",
            "range": "± 8254.651883771316"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "732de01f9e5540609dc8c23686ed79165e1f5cd5",
          "message": "chore(publicapi): record the 18 synthesized members of Report and EtlPipelineProgress (#479)\n\n* chore(publicapi): record the synthesized members of Report and EtlPipelineProgress\n\nThe 18 compiler-synthesized members of the two shipped records (<Clone>$, copy ctor, Deconstruct, Equals ×2, GetHashCode, ToString, PrintMembers, EqualityContract, == / !=) have shipped unrecorded since the records were introduced because RS0016 is muzzled by the blanket analyzer severity (#459). Harvested by raising RS0016 to warning on this project alone across all 11 target frameworks (identical set on every one) and appended to PublicAPI.Shipped.txt — they are already public, so Shipped, not Unshipped. RS0017 accepts the <Clone>$ lines in the form RS0016 emits on PublicApiAnalyzers 5.6.0 (the blocker recorded in Chris-Wolfgang/Etl-Csv#263 no longer reproduces). ErrorPolicies, TestKit and TestKit.Xunit report nothing.\n\nRefs #459.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* chore: changelog fragment (internal) for the PublicAPI backfill\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-17T19:24:03-04:00",
          "tree_id": "cdb7740f29362790d2f71a9d74cc6444d442d537",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/732de01f9e5540609dc8c23686ed79165e1f5cd5"
        },
        "date": 1789687559325,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 33342.73376464844,
            "unit": "ns",
            "range": "± 106.53539338959853"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34876.67784627279,
            "unit": "ns",
            "range": "± 991.9455625322026"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3352254.9537760415,
            "unit": "ns",
            "range": "± 76548.07728985148"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3360102.7102864585,
            "unit": "ns",
            "range": "± 5174.696048400712"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 33041.55806477865,
            "unit": "ns",
            "range": "± 116.71954475744627"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 32504.323099772137,
            "unit": "ns",
            "range": "± 226.46133760845788"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 79203.97163899739,
            "unit": "ns",
            "range": "± 256.2544293646029"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 3208742.4752604165,
            "unit": "ns",
            "range": "± 2696.621808946528"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 3211542.4713541665,
            "unit": "ns",
            "range": "± 4153.568057663132"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8486986.302083334,
            "unit": "ns",
            "range": "± 370882.00087997626"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "64526f48c9b6c8383e660ccacc8556047a961c93",
          "message": "Release v0.25.0 — base-stage setters deprecated (constructor-only ahead); CreateSut takes the base config; bulk increments; TestKit ships net5–7 (#481)\n\n* feat!: make the base-stage configuration init-only (ReportingInterval / MaximumItemCount / SkipItemCount) (#480)\n\n* feat!: make the base-stage configuration init-only (ReportingInterval / MaximumItemCount / SkipItemCount)\n\nCompletes ADR-0009 for the base classes (#351, #438): the nine configuration properties on ExtractorBase, LoaderBase and TransformerBase become { get; init; }, so a stage's configuration is fixed at construction — through the options record or an object initializer — and can no longer be mutated mid-run. ReportingInterval in particular was read once at start-up, so a later assignment was silently inert. Validation and defaults are unchanged.\n\nset → init is a binary break with no possible shim (the accessor gains a modreq(IsExternalInit) signature); pre-1.0, so a MINOR bump, and the ETL-* family republishes against it in lockstep.\n\nTestKit.Xunit: the three base contract classes can no longer assign the properties after construction, so CreateSut takes the base configuration — CreateSut(int itemCount, int maximumItemCount, int skipItemCount, int reportingInterval), no defaults so overrides stay honest — with a protected CreateSut(int itemCount) forwarder for derived tests and a private CreateConfiguredSut for the 41 contract sites; CreateSutOverSource gains maximumItemCount. Six contract tests renamed (set → configured). Abstractions' own tests and the TestKit doubles' tests fold their 30 post-construction assignments into object initializers; GuardParityTests probe the init accessors through construction.\n\nTestKit and TestKit.Xunit now also ship net5.0/net6.0/net7.0 assets: both assign inherited init properties, and the IsExternalInit modreq differs between Abstractions' netstandard2.0 and net5.0+ builds (the Etl-Csv 0.9.0 defect).\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* chore: changelog fragments instead of a CHANGELOG.md edit; TestKit.Xunit ships net5.0/6.0/7.0 too\n\nThe template upgrade (#478) moved this repo to changelog/unreleased fragments assembled at release time. The TestKit.Xunit TargetFrameworks change the CHANGELOG entry described had not actually been applied (review catch on #480).\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>\n\n* release: v0.25.0\n\nMINOR (pre-1.0) with breaking changes: the base-stage configuration (ReportingInterval / MaximumItemCount / SkipItemCount) is init-only on ExtractorBase, LoaderBase and TransformerBase (#351, #438, completing ADR-0009), and the TestKit.Xunit base contract classes take that configuration through CreateSut. TestKit and TestKit.Xunit ship net5.0/6.0/7.0 assets. PublicAPI folded (Abstractions: 9 set accessors removed, 9 init added; TestKit.Xunit: CreateSut signatures + 28 renamed contract tests); CHANGELOG assembled from the 4 fragments; PackageValidationBaselineVersion 0.23.4 -> 0.24.0 (the post-0.24 bump was never done) and CompatibilitySuppressions.xml regenerated against it: Abstractions 99 x CP0002 (9 accessors x 11 TFMs), TestKit.Xunit CP0002/CP0005/CP0012 for the CreateSut change, TestKit none.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* feat: bulk IncrementCurrentItemCount(int) / IncrementCurrentSkippedItemCount(int) on the three bases (#475)\n\nOne interlocked add for stages whose source skips or batches for them (DbClient's server-side OFFSET paging, a seek past a header block) instead of count per-item calls. Zero is a no-op; a negative count throws ArgumentOutOfRangeException (ThrowIfLessThan, polyfilled on the older targets). Placed beside the parameterless overloads (S4136), and every cref to the parameterless members now names the overload — the same CS0419 will meet consumers that reference them by bare name, noted in the CHANGELOG entry. Rides the 0.25.0 cut (additive; PublicAPI entries added straight to Shipped, no new PackageValidation suppressions).\n\nCloses #475.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* docs: review fixes on the 0.25.0 cut — ctor remarks no longer say the setters remain assignable; contract-test examples forward the base config; 24 renamed tests, not six\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* refactor!: deprecate the base-stage setters instead of flipping them to init (same shape as the consumers)\n\nReverses the set -> init flip in this cut: ReportingInterval / MaximumItemCount / SkipItemCount on the three bases keep their setters with [Obsolete] on the accessor (\"Configure X through ExtractorOptions passed to the constructor\"), backed by explicit fields the constructor writes directly (the record already validated). No binary break in 0.25; the setters — and the configuration properties as public surface — go in the fleet-wide removal wave (not before 2026-12-15), after which the constructor is the only way to configure a stage.\n\nTestKit's own ADR-0009 step: every double gains constructor overloads taking the base options record (public and protected timer-injecting ones; 27 new PublicAPI entries), and every test that configured a double through an object initializer now passes the record. Test-local doubles take an optional record too. GuardParityTests keep probing the deprecated setters' guards under a narrow CS0618 suppression until removal. PublicAPI: the 9 init lines revert to set; CompatibilitySuppressions.xml for Abstractions is empty again.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* docs: the deprecated setters go, the getters stay (read-only after the removal wave)\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* test: run each bulk-increment double once — counts added before a run are cleared at start\n\nAbstractions.Tests.Unit is gated at 99 % and had slipped to 98.9 %: the three doubles in BulkIncrementTests never ran, leaving their worker bodies and CreateProgressReport uncovered. One real test covers them (bulk-added counts reset when a run starts; every stage reports on completion). Assembly back to 99.1 %.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-18T12:18:32-04:00",
          "tree_id": "6ee4ce1a2d79decfcce3661ce81b9eee24550780",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/64526f48c9b6c8383e660ccacc8556047a961c93"
        },
        "date": 1789748432661,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 31988.785247802734,
            "unit": "ns",
            "range": "± 190.5340239278981"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 35647.11022949219,
            "unit": "ns",
            "range": "± 62.668600672917215"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3123230.5026041665,
            "unit": "ns",
            "range": "± 1155.9797510289798"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3510482.0247395835,
            "unit": "ns",
            "range": "± 2433.1896914586346"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29858.053161621094,
            "unit": "ns",
            "range": "± 62.2608864232474"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29153.439127604168,
            "unit": "ns",
            "range": "± 119.39431906478522"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 79589.09193929036,
            "unit": "ns",
            "range": "± 170.2617222772989"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2849419.10546875,
            "unit": "ns",
            "range": "± 7356.3410167182365"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2882699.3854166665,
            "unit": "ns",
            "range": "± 1900.3095536260018"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8213344.411458333,
            "unit": "ns",
            "range": "± 9193.722245963341"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9d04577eb39b37ae4e8ac337bb626cc17fdaaaaa",
          "message": "chore(pack): advance PackageValidation baseline to 0.25.0 (#535)\n\nv0.25.0 is published and indexed on nuget.org; CompatibilitySuppressions.xml regenerated against it (the CreateSut entries were one-release-lived and are now pruned).\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-19T07:57:26-04:00",
          "tree_id": "bbd68a4d0a9eb938dbaa22515e6c0160d2acd924",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/9d04577eb39b37ae4e8ac337bb626cc17fdaaaaa"
        },
        "date": 1789819167393,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 31180.103546142578,
            "unit": "ns",
            "range": "± 196.17754625906903"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 35573.23967488607,
            "unit": "ns",
            "range": "± 87.84085851180481"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3141227.6380208335,
            "unit": "ns",
            "range": "± 1241.517830405067"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3430947.14453125,
            "unit": "ns",
            "range": "± 20404.736347658727"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29789.39808654785,
            "unit": "ns",
            "range": "± 46.340612841869174"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29376.90855407715,
            "unit": "ns",
            "range": "± 149.27277966172034"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 100973.73067220052,
            "unit": "ns",
            "range": "± 3809.1442735259698"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2945701.9505208335,
            "unit": "ns",
            "range": "± 1556.5189644286959"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2853493.5143229165,
            "unit": "ns",
            "range": "± 3597.1303357084767"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8173186.713541667,
            "unit": "ns",
            "range": "± 8434.29203084674"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e7da54fe0dd5a81bc5eeb6141ba3d029928f1859",
          "message": "docs(testkit): constructor crefs in the Type{T}(…) form InspectCode resolves (#594)\n\nResolves 27 InspectCode alerts in the TestKit doubles — doc comments only.\n\nVerified locally: Release build 0 errors.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-19T14:29:57-04:00",
          "tree_id": "b32c5020ec9e69905b570968ea8f82a1af48da57",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/e7da54fe0dd5a81bc5eeb6141ba3d029928f1859"
        },
        "date": 1789842885246,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 31653.489400227863,
            "unit": "ns",
            "range": "± 96.91145079439244"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 35212.66280110677,
            "unit": "ns",
            "range": "± 100.30714030165832"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3159333.041015625,
            "unit": "ns",
            "range": "± 4702.327283263205"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3707703.2265625,
            "unit": "ns",
            "range": "± 30964.27846354012"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29780.711029052734,
            "unit": "ns",
            "range": "± 136.47427769577652"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29072.24282836914,
            "unit": "ns",
            "range": "± 69.86499060013894"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 82045.8427734375,
            "unit": "ns",
            "range": "± 216.4969215776102"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2872579.3489583335,
            "unit": "ns",
            "range": "± 5231.575677697615"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2837780.6848958335,
            "unit": "ns",
            "range": "± 273.8162163716821"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8207637.072916667,
            "unit": "ns",
            "range": "± 108970.89801271526"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3dc5941886aa404f3d6d9a350902b8ed2f828752",
          "message": "refactor: drop the dead `= null` default on the six options constructors (S3427) (#595)\n\nResolves the 6 S3427 alerts on the base stages' options constructors.\n\nVerified locally: Release build 0 errors; unit suites green on net462 / net10.0.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-19T15:27:14-04:00",
          "tree_id": "84f4e7a3eaab5860e405e4aef9783dafe20e0596",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/3dc5941886aa404f3d6d9a350902b8ed2f828752"
        },
        "date": 1789846158446,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 44257.37466430664,
            "unit": "ns",
            "range": "± 120.01520668257537"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 45660.46260579427,
            "unit": "ns",
            "range": "± 151.47891544704467"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 4370885.231770833,
            "unit": "ns",
            "range": "± 9707.433115085481"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 4592653.817708333,
            "unit": "ns",
            "range": "± 1951.0093205612395"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 36217.97878011068,
            "unit": "ns",
            "range": "± 82.80645915037333"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 36529.26510620117,
            "unit": "ns",
            "range": "± 166.29206882365338"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 103448.23838297527,
            "unit": "ns",
            "range": "± 483.4903657122217"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 3586988.4765625,
            "unit": "ns",
            "range": "± 4176.989877688084"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 3590625.2864583335,
            "unit": "ns",
            "range": "± 4156.028943337068"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 10242864.171875,
            "unit": "ns",
            "range": "± 23190.124868086867"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "225bd062488ad48c4e259a963565cee45a772f8f",
          "message": "chore(analyzers): S1133 off for the base stages' scheduled [Obsolete] setters (#596)\n\nResolves the 9 S1133 alerts on the deliberate base-stage obsolete setters.\n\nVerified locally: Release build 0 errors.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-19T18:28:34-04:00",
          "tree_id": "2b2b1fea1d3311366a2c368a4dcc032a5b7b5719",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/225bd062488ad48c4e259a963565cee45a772f8f"
        },
        "date": 1789857038147,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 32318.462595621746,
            "unit": "ns",
            "range": "± 162.73311563129434"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 35525.18418375651,
            "unit": "ns",
            "range": "± 82.74727209422836"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3132119.28125,
            "unit": "ns",
            "range": "± 20091.06301590814"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3414274.125,
            "unit": "ns",
            "range": "± 1979.6389613352046"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29996.60759480794,
            "unit": "ns",
            "range": "± 101.98501816322162"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29580.75942484538,
            "unit": "ns",
            "range": "± 99.38620880904156"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 83541.12532552083,
            "unit": "ns",
            "range": "± 328.8088781119434"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2963248.8958333335,
            "unit": "ns",
            "range": "± 1852.3984513318244"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2875435.01953125,
            "unit": "ns",
            "range": "± 4380.1624353484"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8464893.854166666,
            "unit": "ns",
            "range": "± 13310.86454981636"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "57e8ee4672833c8c0284b7a778aff4e83b914ce3",
          "message": "chore: CheckNamespace — polyfills disabled once, three test files moved to the folder namespace (#597)\n\nResolves the 4 CheckNamespace alerts.\n\nVerified locally: Release build 0 errors; unit suites green on net462 / net10.0.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-19T19:04:32-04:00",
          "tree_id": "7ee7a4ad6a8301e87e965ad3be232c5ac8120e63",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/57e8ee4672833c8c0284b7a778aff4e83b914ce3"
        },
        "date": 1789859186393,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 25814.194478352863,
            "unit": "ns",
            "range": "± 41.94079656666468"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 26619.223022460938,
            "unit": "ns",
            "range": "± 97.32526638805696"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 2514468.4192708335,
            "unit": "ns",
            "range": "± 1543.7726179031538"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 2726815.48046875,
            "unit": "ns",
            "range": "± 2390.466429237891"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 24553.623565673828,
            "unit": "ns",
            "range": "± 137.68756848804327"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 24518.875615437824,
            "unit": "ns",
            "range": "± 57.244657948608385"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 62466.78497314453,
            "unit": "ns",
            "range": "± 252.8960418806012"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2471510.4596354165,
            "unit": "ns",
            "range": "± 1053.7358508721668"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2496481.6471354165,
            "unit": "ns",
            "range": "± 2342.839228183183"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6307302.940104167,
            "unit": "ns",
            "range": "± 2060.7307099471464"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a445023137786d7976005e7eb130b374293288e3",
          "message": "fix(benchmarks): gate against the median of the last five main runs, not the single latest (#606)\n\nThe gate compared a PR run against only the newest gh-pages data point. Identical code on main has measured 2.5-4.4 ms for Extract_NoProgress(100000) across its last eight runs; when the newest happened to be the 2.5 ms outlier, every following PR (three in a row, none touching src/) tripped the 1.5x ratio and the absolute floor. The baseline is now the per-benchmark median of the last BASELINE_RUNS (5) main entries. Checked against the failing run's real numbers: 1.27x -> passes; a synthetic 1.6x over the median still fails.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-20T12:21:46-04:00",
          "tree_id": "01a451e805eea4b3d72238d0090cf0bbe0617454",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/a445023137786d7976005e7eb130b374293288e3"
        },
        "date": 1789921427540,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 31849.83039347331,
            "unit": "ns",
            "range": "± 272.90040911017553"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 35795.2223815918,
            "unit": "ns",
            "range": "± 55.40819382710325"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3130408.1276041665,
            "unit": "ns",
            "range": "± 16338.51383938957"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3437195.6223958335,
            "unit": "ns",
            "range": "± 4645.004147025489"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29591.8162689209,
            "unit": "ns",
            "range": "± 135.2491901731577"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29487.110107421875,
            "unit": "ns",
            "range": "± 66.42865405427189"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 84031.43322753906,
            "unit": "ns",
            "range": "± 379.54526768367566"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2844778.837890625,
            "unit": "ns",
            "range": "± 2153.1248260152493"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2923127.9192708335,
            "unit": "ns",
            "range": "± 1932.4256568706255"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8138999.515625,
            "unit": "ns",
            "range": "± 11575.377718478108"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cafc0b8e42d0e076e3aff56bbbf065911ebd3566",
          "message": "test: kill or document the 13 Stryker survivors (#452) (#604)\n\nAbstractions (10): six EnsureStarted() statement mutants in the bulk IncrementCurrentItemCount(int) / IncrementCurrentSkippedItemCount(int) overloads are now killed by tests asserting StartedAt flips from null on the first bulk increment (one per base per overload); the four ConfigureAwait(false) boolean mutants on the ExtractAsync / TransformAsync loops are equivalent under the test host and carry a 'Stryker disable once Boolean' with the reason.\nTestKit (3): FaultyExtractor's up-front Task.Yield (Statement) and FaultyLoader's ConfigureAwait (Boolean) are equivalent and documented; RetryingExtractor's finally Block mutant was not covered by the existing disable-once because that comment sat inside the block — it now sits above the finally.\n\nLocal Stryker on the six mutated files: Abstractions 182 killed / 0 survived, TestKit 172 killed / 0 survived.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-20T14:50:23-04:00",
          "tree_id": "ca9f5eeaa9e5a3188138c4b53c53e05b03451ab5",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/cafc0b8e42d0e076e3aff56bbbf065911ebd3566"
        },
        "date": 1789930347313,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 31725.489969889324,
            "unit": "ns",
            "range": "± 76.41762938788332"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 35253.801137288414,
            "unit": "ns",
            "range": "± 116.42850551000663"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3295444.53125,
            "unit": "ns",
            "range": "± 4679.930504801316"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3407526.7252604165,
            "unit": "ns",
            "range": "± 1978.4997616834337"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29877.24326578776,
            "unit": "ns",
            "range": "± 116.98628806174098"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29243.752410888672,
            "unit": "ns",
            "range": "± 399.52091800909074"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 82758.24007161458,
            "unit": "ns",
            "range": "± 238.74688227838317"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2871473.96484375,
            "unit": "ns",
            "range": "± 17526.39132788767"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2947196.1243489585,
            "unit": "ns",
            "range": "± 597.8178486892016"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8231340.473958333,
            "unit": "ns",
            "range": "± 32814.818197891596"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e0f4d0e74904f48a62e64b7349a01698af4168e3",
          "message": "ci: template sync - the protected configuration files (#630) (#631)\n\nThe sixteen protected files of the #611 template sync, squashed from the\nper-file PRs #610 and #614-#622 (their descriptions carry the per-file\nresolutions):\n\n- workflows: actions-audit, license-audit, sbom (unconditional tool restore),\n  security-alerts, build-all-versions, benchmarks, docfx, sourcelink, semgrep,\n  release, stryker, scorecard (DangerousWorkflowID no longer suppressed)\n- coverlet.runsettings (template comma lists + local Test.Sdk.Program exclude)\n- Directory.Build.props (LangVersion latestMajor, src doc-file default,\n  notices pack item, dynamic copyright year; lockstep version block kept)\n- scripts/build-pr.ps1 (template; -TestCoverageThreshold 99 mirrors pr.yaml)\n- scripts/tfm-parity.ps1 (pure drift)\n\nConfiguration-only under the standalone guard.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-21T11:31:27-04:00",
          "tree_id": "d34cb16fa2fa53a62e0785a3d0dbdb12e69a1884",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/e0f4d0e74904f48a62e64b7349a01698af4168e3"
        },
        "date": 1790004803495,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 31440.659830729168,
            "unit": "ns",
            "range": "± 197.5621371424318"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 35306.16638183594,
            "unit": "ns",
            "range": "± 118.61304993237083"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3103503.3997395835,
            "unit": "ns",
            "range": "± 23874.59803822126"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3492031.0520833335,
            "unit": "ns",
            "range": "± 9759.161973515622"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29873.807657877605,
            "unit": "ns",
            "range": "± 105.84779090843806"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29459.10221862793,
            "unit": "ns",
            "range": "± 81.16014744289042"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 81929.15787760417,
            "unit": "ns",
            "range": "± 288.34733168519483"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2867021.765625,
            "unit": "ns",
            "range": "± 3856.130975762349"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2879254.0696614585,
            "unit": "ns",
            "range": "± 6641.582991568027"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8155616.182291667,
            "unit": "ns",
            "range": "± 13273.994235899409"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "44744013eb19ac8391d7f474fc416ff5793b40c0",
          "message": "fix(pack): ship the generated per-package THIRD-PARTY-NOTICES.md only (#633)\n\n* fix(pack): ship the generated per-package THIRD-PARTY-NOTICES.md only\n\nThe template sync (#631) packs each project's obj/THIRD-PARTY-NOTICES.md,\nrendered from that package's own NuGet closure by scripts/third-party-notices.ps1,\nwhich release.yaml now runs before packing. The four csprojs still packed the\nrepository-wide THIRD-PARTY-NOTICES.md to the same package path, so\n`dotnet pack` failed with NU5118 (warning-as-error, duplicate file) - the\nrelease would have died at the pack step. Found by packing locally; the PR\npipeline never packs.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* changelog: fragment type is 'fix'\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-21T14:24:42-04:00",
          "tree_id": "2c5ea1fcfb335662d8e7214eff49539dd274f0d9",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/44744013eb19ac8391d7f474fc416ff5793b40c0"
        },
        "date": 1790015210330,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 31168.892873128254,
            "unit": "ns",
            "range": "± 104.19965067301725"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 35712.21718343099,
            "unit": "ns",
            "range": "± 148.114417766669"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3167459.9921875,
            "unit": "ns",
            "range": "± 2481.6277697303735"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3456386.5872395835,
            "unit": "ns",
            "range": "± 17041.100565892502"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29032.092987060547,
            "unit": "ns",
            "range": "± 85.09387981418223"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29549.497136433918,
            "unit": "ns",
            "range": "± 141.79344549415364"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 83890.20279947917,
            "unit": "ns",
            "range": "± 275.6867655149511"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2851451.8880208335,
            "unit": "ns",
            "range": "± 1939.2269988563653"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2959838.7174479165,
            "unit": "ns",
            "range": "± 660.1062273523585"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 7912875.106770833,
            "unit": "ns",
            "range": "± 13117.178291214412"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1bac1039a3f833629f28f221443429aeac26e27d",
          "message": "revert: keep the `= null` default on the six options constructors for 0.26 (#638) (#639) (#640)\n\nReverts #595 (3dc5941). Removing the default is source- and binary-compatible\nfor existing callers, but it changes the recorded public signature of six\nconstructors and 0.26 is to ship with no API-surface change. The removal is\nrescheduled to the 2026-12-15 wave (#636); S3427 is silenced for these files\nuntil then (previous commit). PublicAPI.Unshipped.txt is empty again.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-21T16:07:24-04:00",
          "tree_id": "07bd84b302d94dc4b7943682c24e47045a8be6ad",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/1bac1039a3f833629f28f221443429aeac26e27d"
        },
        "date": 1790021589963,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 31529.35762532552,
            "unit": "ns",
            "range": "± 213.76957314610962"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 35668.65981038412,
            "unit": "ns",
            "range": "± 104.64532631667299"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3110922.6783854165,
            "unit": "ns",
            "range": "± 14529.825704142399"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3458243.7552083335,
            "unit": "ns",
            "range": "± 16398.20015421336"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29428.959014892578,
            "unit": "ns",
            "range": "± 114.30575287488844"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29500.280604044598,
            "unit": "ns",
            "range": "± 55.720754883580554"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 84693.5127766927,
            "unit": "ns",
            "range": "± 395.71663184203317"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2841414.4557291665,
            "unit": "ns",
            "range": "± 869.6834704363441"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2929260.4830729165,
            "unit": "ns",
            "range": "± 6415.752317181146"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8157341.375,
            "unit": "ns",
            "range": "± 33162.8309387383"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "809659174dbcd2fead5de5a35627dd0735023a2a",
          "message": "build(analyzers): S3427 off for the six base-stage files until the 2026-12-15 wave (#637)\n\nThe `= null` default on the options constructors is redundant next to the\nparameterless constructor (S3427), but dropping it changes the recorded public\nsignature; 0.26 ships with none, so the defaults come back in the next PR and\nthe rule is silenced for exactly those six files until #636 removes them.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-21T16:57:24-04:00",
          "tree_id": "a5d8e5936c08e1130950cdc2add3282734c261c8",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/809659174dbcd2fead5de5a35627dd0735023a2a"
        },
        "date": 1790024367144,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 32090.118723551434,
            "unit": "ns",
            "range": "± 268.3440399882079"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34947.16353352865,
            "unit": "ns",
            "range": "± 287.70603998478833"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3125370.37890625,
            "unit": "ns",
            "range": "± 10283.758764241857"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3479824.7786458335,
            "unit": "ns",
            "range": "± 31956.050521492958"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29433.627817789715,
            "unit": "ns",
            "range": "± 133.3273593305237"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29187.01641337077,
            "unit": "ns",
            "range": "± 138.92488892052378"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 82787.98689778645,
            "unit": "ns",
            "range": "± 749.2722343824316"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2852435.7766927085,
            "unit": "ns",
            "range": "± 15690.16865538636"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2922864.2408854165,
            "unit": "ns",
            "range": "± 33395.09958616592"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8209918.479166667,
            "unit": "ns",
            "range": "± 12531.28352281143"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c70e1452a3aeef1ad484dcaaeffd175b7abaa0fc",
          "message": "build(analyzers): escape the braces in the per-file .editorconfig sections so they match (#643)\n\n`[ExtractorBase{TSource}.cs]` never matched: in an .editorconfig section\nheader `{a,b}` is an alternation and `,` its separator, so the three\nbrace-named base-stage files kept their S3427 findings after #637 (three\nalerts stayed open on main). With `\\{`, `\\}` and `\\,` all six sections\nmatch - verified by raising S3427 to warning globally: 0 findings.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-21T21:20:07-04:00",
          "tree_id": "1ad56d2a070ed496e243f4ed5fa96331772d0fb4",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/c70e1452a3aeef1ad484dcaaeffd175b7abaa0fc"
        },
        "date": 1790040141362,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 30317.58851114909,
            "unit": "ns",
            "range": "± 329.1547192678938"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 40513.44648234049,
            "unit": "ns",
            "range": "± 2957.7614386096807"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3052761.6640625,
            "unit": "ns",
            "range": "± 481.8852596868034"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3189280.8111979165,
            "unit": "ns",
            "range": "± 12808.012298250658"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 26321.715189615887,
            "unit": "ns",
            "range": "± 30.82809737186524"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 27212.01264444987,
            "unit": "ns",
            "range": "± 1453.9666542598302"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 78411.16837565105,
            "unit": "ns",
            "range": "± 419.58489383478667"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2622190.3561197915,
            "unit": "ns",
            "range": "± 2152.8757902863513"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2596412.5208333335,
            "unit": "ns",
            "range": "± 6209.076329992946"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 7370908.359375,
            "unit": "ns",
            "range": "± 130826.48443776694"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "00b144e37f670362a046abafbb46ebcd800273e1",
          "message": "chore(pack): advance PackageValidation baseline to 0.26.0 (#646)\n\nAll four packages: 0.25.0 -> 0.26.0, now that nuget.org's flatcontainer has\nindexed 0.26.0 (verified 03:27 UTC). PublicAPI.Unshipped.txt is empty in\nevery package - nothing to fold. Local `dotnet pack` resolves the new\nbaseline: 4 packages, no ApiCompat findings.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-22T09:01:58-04:00",
          "tree_id": "396728f25a7f73e34e8937258e1ba4800346e1d4",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/00b144e37f670362a046abafbb46ebcd800273e1"
        },
        "date": 1790082239652,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 32526.91681925456,
            "unit": "ns",
            "range": "± 1037.740103890944"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 35067.08194986979,
            "unit": "ns",
            "range": "± 61.169621618841234"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3163548.435546875,
            "unit": "ns",
            "range": "± 1021.3737285019258"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3434816.109375,
            "unit": "ns",
            "range": "± 14843.557958610218"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29645.204467773438,
            "unit": "ns",
            "range": "± 63.71813817687708"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29104.80660502116,
            "unit": "ns",
            "range": "± 25.538767384108315"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 81832.35754394531,
            "unit": "ns",
            "range": "± 208.22896419621134"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2832997.8841145835,
            "unit": "ns",
            "range": "± 3441.8243734012735"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2831304.5807291665,
            "unit": "ns",
            "range": "± 2645.8229452808937"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8143960.010416667,
            "unit": "ns",
            "range": "± 4843.6215446760625"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3f96c300222732e712293710f9f2f0ea6d21a432",
          "message": "build: silence the TFM-support warnings on the three src projects that lacked it (#654)\n\nA Release build of this solution emitted 23 warnings, all of the same kind: 10.x\nBCL packages (System.IO.Hashing, Microsoft.Bcl.Memory, System.Linq.AsyncEnumerable)\nannouncing they do not list net5.0/net6.0/net7.0 among their tested frameworks.\nThey resolve the netstandard2.0 asset on those TFMs and work.\n\nThis is the fleet's only outlier. Wolfgang.Etl.ErrorPolicies already sets\nSuppressTfmSupportBuildWarnings here, and so does the single src project in every\nother ETL repo; only Abstractions, TestKit and TestKit.Xunit were missing it.\n\nThe suppression is narrow, not blanket. These warnings are raw <Warning> emissions\nfrom the packages' buildTransitive targets and carry NO warning code -- the message\nrenders as \"warning :\" with the code empty -- so NoWarn cannot name them. The\nproperty is the lever the warning text itself points at, and it affects nothing\nelse.\n\nSolution-wide Release build goes 23 warnings to 0, still 0 errors. Unit suite\nunchanged: 583/583 on net10.0. No compilation or packaging change.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-24T22:08:01-04:00",
          "tree_id": "20b50934993d0f3e3e0673a19547b20f17b9c8c8",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/3f96c300222732e712293710f9f2f0ea6d21a432"
        },
        "date": 1790302213502,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 42838.45916748047,
            "unit": "ns",
            "range": "± 550.8950551037819"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 44964.771545410156,
            "unit": "ns",
            "range": "± 189.85005843113734"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 4160000.25,
            "unit": "ns",
            "range": "± 16780.756725079365"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 4385504.029947917,
            "unit": "ns",
            "range": "± 6563.660277755134"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 35486.54056803385,
            "unit": "ns",
            "range": "± 99.84033549094384"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 35311.31457519531,
            "unit": "ns",
            "range": "± 155.74085700326927"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 106064.11254882812,
            "unit": "ns",
            "range": "± 229.5753925207672"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 3499997.4934895835,
            "unit": "ns",
            "range": "± 1599.3257384862618"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 3478795.7838541665,
            "unit": "ns",
            "range": "± 1478.9346126127389"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 10526945.651041666,
            "unit": "ns",
            "range": "± 34507.031780456644"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "816f07a2d98c7011e0fe44bf52e53ba926dc5fb8",
          "message": "chore(pack): advance PackageValidation baseline to 0.26.1 (#719)\n\n0.26.1 is published and the NuGet flatcontainer lists it for all four\npackages, so PackageValidation can compare against it.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-12T22:59:37-04:00",
          "tree_id": "a67f873dc222d3a4b93e54e332897a37f330bba7",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/816f07a2d98c7011e0fe44bf52e53ba926dc5fb8"
        },
        "date": 1791860494872,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 32085.733764648438,
            "unit": "ns",
            "range": "± 423.8997128045187"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34759.01194254557,
            "unit": "ns",
            "range": "± 166.61467680924866"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3132746.7278645835,
            "unit": "ns",
            "range": "± 9576.804052723586"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3421625.87890625,
            "unit": "ns",
            "range": "± 4928.140726921033"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29452.695546468098,
            "unit": "ns",
            "range": "± 93.07647502975242"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 28932.991856892902,
            "unit": "ns",
            "range": "± 135.55711523341245"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 82890.09790039062,
            "unit": "ns",
            "range": "± 116.45160561281462"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2863902.3209635415,
            "unit": "ns",
            "range": "± 4290.940035813892"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2873164.34765625,
            "unit": "ns",
            "range": "± 1207.3341552763875"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8295472.40625,
            "unit": "ns",
            "range": "± 3694.255846946082"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8998b3f89f61c562d0d835a11dee5de34931bab8",
          "message": "docs: README and package README samples compile; TFM claims match the csprojs (#730) (#743)\n\n- TestKit README: quick start no longer uses the non-existent\n  SyncProgress<T>; EtlScenario and SynchronousProgress are introduced as\n  TestKit.Xunit types with a sample that matches EtlScenario<T>; TFM list\n  matches the csproj.\n- TestKit.Xunit README: the usage sample overrides the abstract\n  four-argument CreateSut (the one-argument overload is a non-virtual\n  forwarder), and the helper types are listed.\n- Abstractions README: the quick-start extractor awaits (no CS1998) and\n  builds Report with the timing constructor instead of init-setters.\n- Root README: PR badge filters on event=pull_request; NumberExtractor has its\n  usings and awaits; per-package TFM table (no netstandard2.1 anywhere);\n  tests/ lists the SourceLink and AOT-smoke projects.\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-06T12:10:40-05:00",
          "tree_id": "8809e2982f9dd43fb6baf96aa934e08a0ef2d8d8",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/8998b3f89f61c562d0d835a11dee5de34931bab8"
        },
        "date": 1793985163899,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 32176.470581054688,
            "unit": "ns",
            "range": "± 91.273974823817"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 35797.1982014974,
            "unit": "ns",
            "range": "± 275.5230582244228"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3103675.6640625,
            "unit": "ns",
            "range": "± 1260.9357820656571"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3471004.46875,
            "unit": "ns",
            "range": "± 58640.31944675215"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29364.11698404948,
            "unit": "ns",
            "range": "± 51.67519516388989"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29061.314188639324,
            "unit": "ns",
            "range": "± 84.1354639170911"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 83260.36315917969,
            "unit": "ns",
            "range": "± 144.73461502669522"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2905510.6477864585,
            "unit": "ns",
            "range": "± 1449.1214239995018"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2925337.66796875,
            "unit": "ns",
            "range": "± 7884.5469985104"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8066488.703125,
            "unit": "ns",
            "range": "± 38473.768244324194"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c5d8ffeca2b262ec10bc7e1d5cead5a7bca6b289",
          "message": "docs: bring docs/, ADRs, copilot instructions and CHANGELOG in line with the repo (#733) (#742)\n\n- WORKFLOW_SECURITY.md describes the current design: pr.yaml on\n  pull_request with the PR's own config, gate integrity in the\n  pull_request_target protected-files.yaml guard (which never checks out PR\n  code), and the guard's real protected-file list.\n- RELEASE-WORKFLOW-SETUP.md: NuGet trusted publishing (OIDC) replaces the\n  NUGET_API_KEY secret steps; coverage threshold 95%.\n- mutation-testing.md: the enforced Stryker floor is 80 (stryker-config.json).\n- ADRs: the three imported from ETL-Test-Kit are renumbered 0010-0012 (0010\n  superseded by ADR-0007), indexed, and README/index cover all four packages.\n- .github/copilot-instructions.md is filled in.\n- CHANGELOG.md: Keep a Changelog version links, and a note on the two extra\n  headings changelog.ps1 emits (Breaking changes, Internal).\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-06T17:09:56-05:00",
          "tree_id": "970ae5c03e9353f29509be4223d65575cf9aed8f",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/c5d8ffeca2b262ec10bc7e1d5cead5a7bca6b289"
        },
        "date": 1794003159339,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 87051.10561116536,
            "unit": "ns",
            "range": "± 167.90064286375554"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 124268.81111653645,
            "unit": "ns",
            "range": "± 595.3524981684069"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 8856905.151041666,
            "unit": "ns",
            "range": "± 13223.759492696729"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 10617754.338541666,
            "unit": "ns",
            "range": "± 13167.041548956124"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 25556.775472005207,
            "unit": "ns",
            "range": "± 76.65870109842216"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 27420.125915527344,
            "unit": "ns",
            "range": "± 92.83488038116847"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 2492234.98046875,
            "unit": "ns",
            "range": "± 2106.709345471365"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 2637601.6627604165,
            "unit": "ns",
            "range": "± 1854.3077015279864"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 25589.36444091797,
            "unit": "ns",
            "range": "± 266.9926975480704"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 25188.138153076172,
            "unit": "ns",
            "range": "± 34.52648557806669"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 53855.64737955729,
            "unit": "ns",
            "range": "± 287.189109827837"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2488299.705078125,
            "unit": "ns",
            "range": "± 2311.1046953309497"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2490206.7421875,
            "unit": "ns",
            "range": "± 883.6187158950155"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 5276985.122395833,
            "unit": "ns",
            "range": "± 10041.755261717266"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "dd8f75c379c68ab9b885f03bef06a01bc84cc2d4",
          "message": "chore: project-file hygiene across src, examples and the solution (#734) (#753)\n\n- Abstractions drops System.ComponentModel.Annotations (nothing uses\n  DataAnnotations) and its THIRD-PARTY-NOTICES row; TestKit and\n  TestKit.Xunit drop Microsoft.Bcl.Memory (no Span/Memory use).\n- No ApplicationIcon on the libraries; Abstractions' .ico is\n  Pack=\"false\" instead of packed content; PackageTags lose the trailing ';'.\n- Tabs -> spaces; GenerateDocumentationFile dropped where\n  Directory.Build.props already sets it for src/.\n- Abstractions and ErrorPolicies promote RS0016/RS0017/RS0025 to errors like\n  the TestKit pair; the TestKit pair documents its narrower TFM matrix and\n  loses the dead net9.0 condition.\n- Examples: Net8.0 csprojs lose the {copyright year} {author} placeholder and\n  append CA2007 to $(NoWarn); Net4.8 Example1-6 lose the ignored\n  packages.config and stale App.config binding redirect.\n- ETL-Abstractions.sln: solution items point at files that exist; the two\n  Example9 projects, AotSmoke and Tests.Concurrency are in the solution.\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T07:59:16-05:00",
          "tree_id": "3c64144e25368f90d34af5e29613f1fb3f54bcec",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/dd8f75c379c68ab9b885f03bef06a01bc84cc2d4"
        },
        "date": 1794056511417,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 87619.1787923177,
            "unit": "ns",
            "range": "± 237.21923106596455"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 112997.98824055989,
            "unit": "ns",
            "range": "± 438.9038853825959"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 8571866.0625,
            "unit": "ns",
            "range": "± 116472.77183739172"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 10886227.515625,
            "unit": "ns",
            "range": "± 4208.712262027545"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 25738.926076253254,
            "unit": "ns",
            "range": "± 86.05064364177478"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 26913.199915568035,
            "unit": "ns",
            "range": "± 350.94493267421365"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 2499299.1380208335,
            "unit": "ns",
            "range": "± 2662.5287606800734"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 2703891.4088541665,
            "unit": "ns",
            "range": "± 1996.3934842929639"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 25280.505274454754,
            "unit": "ns",
            "range": "± 101.55010752759613"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 25181.512130737305,
            "unit": "ns",
            "range": "± 35.92765349037883"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 54578.89426676432,
            "unit": "ns",
            "range": "± 230.6869199461681"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2495636.8268229165,
            "unit": "ns",
            "range": "± 2312.6130115647857"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2489827.6490885415,
            "unit": "ns",
            "range": "± 3807.6598416803554"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 5296279.536458333,
            "unit": "ns",
            "range": "± 47633.80781407961"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "06dad4c3acc030253ba829ed0453b68989f17865",
          "message": "docs: name the inheritdoc source on the internal pipeline stages (#787)\n\nStage<TSource> implements IExtractStage and ITransformStage, whose members\nare identical, so a bare <inheritdoc/> has two base candidates\n(InspectCode InheritdocInvalidUsage, code-scanning alerts 2352-2359).\nPoint each one at the ITransformStage member. Drop the <inheritdoc/> on\nthe internal EtlPipelineImpl.ThroughWithProgress, which implements nothing\n(alerts 2368 InheritdocInvalidUsage, 2369 MA0196); the comment below it\nalready explains the method, as on its ToWithProgress sibling.\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T10:07:31-05:00",
          "tree_id": "722e43d6ed6cde3124100aa5a6911094b6c6cc42",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/06dad4c3acc030253ba829ed0453b68989f17865"
        },
        "date": 1794064260044,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 113893.34431966145,
            "unit": "ns",
            "range": "± 282.8703246046677"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 139392.5847981771,
            "unit": "ns",
            "range": "± 105.495053486188"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 11166898.135416666,
            "unit": "ns",
            "range": "± 78966.82079934794"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 13327912.244791666,
            "unit": "ns",
            "range": "± 11469.510513116145"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 30495.478485107422,
            "unit": "ns",
            "range": "± 188.2318499340566"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 33158.21661376953,
            "unit": "ns",
            "range": "± 92.59733485554517"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3142048.015625,
            "unit": "ns",
            "range": "± 18510.951788825438"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3368597.6393229165,
            "unit": "ns",
            "range": "± 1837.719223503029"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29136.06362915039,
            "unit": "ns",
            "range": "± 70.36290747570851"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29416.789001464844,
            "unit": "ns",
            "range": "± 202.5516285329973"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 67476.80782063802,
            "unit": "ns",
            "range": "± 399.72627629742317"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2852774.5481770835,
            "unit": "ns",
            "range": "± 5728.365938370919"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2898085.8059895835,
            "unit": "ns",
            "range": "± 5243.386710254443"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6609115.127604167,
            "unit": "ns",
            "range": "± 82475.82942176826"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "584c6d5ef89a462d90ab9119a12998ec0b009449",
          "message": "feat: add PropertySelector.Resolve for the per-library schema builders (#758) (#762)\n\nResolves a property-selector lambda (x => x.Name) to its PropertyInfo:\nunwraps a boxing Convert / ConvertChecked, requires a direct property\naccess on the lambda parameter (inherited properties allowed), and rejects\nfields, method calls, chained access, constants, the parameter itself,\ncaptured objects and static members with an ArgumentException that shows\nthe expected shape. Null throws ArgumentNullException.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T15:45:11-05:00",
          "tree_id": "5daa6a2027d81490ab05b09076425ef60d91c790",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/584c6d5ef89a462d90ab9119a12998ec0b009449"
        },
        "date": 1794084455800,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 89215.88991292317,
            "unit": "ns",
            "range": "± 197.721399012663"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 112297.84619140625,
            "unit": "ns",
            "range": "± 2326.21808469846"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 8555434.71875,
            "unit": "ns",
            "range": "± 75337.76522536423"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 11376624.5625,
            "unit": "ns",
            "range": "± 64834.92050426178"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 27737.494130452473,
            "unit": "ns",
            "range": "± 137.3818651296438"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 28682.391571044922,
            "unit": "ns",
            "range": "± 67.95885120391269"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 2606526.33984375,
            "unit": "ns",
            "range": "± 23299.78173129717"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 2786630.5716145835,
            "unit": "ns",
            "range": "± 5288.9862370654855"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 21294.61983235677,
            "unit": "ns",
            "range": "± 746.6222773369138"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 20684.951416015625,
            "unit": "ns",
            "range": "± 111.66786254672412"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 60285.16973876953,
            "unit": "ns",
            "range": "± 252.8914261133517"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2165955.357421875,
            "unit": "ns",
            "range": "± 31436.847837352227"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2062546.7526041667,
            "unit": "ns",
            "range": "± 8441.748702999064"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6035083.84375,
            "unit": "ns",
            "range": "± 34279.258980378145"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7eb92e1ba30c6572bb0f8e3f023727536755f460",
          "message": "chore(inspectcode): mark EtlPipeline/ and Pipeline/ as non-namespace folders (#788)\n\n* docs: name the inheritdoc source on the internal pipeline stages\n\nStage<TSource> implements IExtractStage and ITransformStage, whose members\nare identical, so a bare <inheritdoc/> has two base candidates\n(InspectCode InheritdocInvalidUsage, code-scanning alerts 2352-2359).\nPoint each one at the ITransformStage member. Drop the <inheritdoc/> on\nthe internal EtlPipelineImpl.ThroughWithProgress, which implements nothing\n(alerts 2368 InheritdocInvalidUsage, 2369 MA0196); the comment below it\nalready explains the method, as on its ToWithProgress sibling.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* chore(inspectcode): mark EtlPipeline/ and Pipeline/ as non-namespace folders\n\nThe assembly uses one flat namespace, Wolfgang.Etl.Abstractions; these two\nfolders only organise files. InspectCode's CheckNamespace flags every new\nfile in them (code-scanning alerts 2351, 2367), and nine earlier ones were\ndismissed one by one as \"won't fix: by design\". A project-layer\nNamespaceFoldersToSkip entry states that design once.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T21:16:36-05:00",
          "tree_id": "40ef59286e7c077f7498ad941c88dd7883d6fe39",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/7eb92e1ba30c6572bb0f8e3f023727536755f460"
        },
        "date": 1794104349179,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 89348.23832194011,
            "unit": "ns",
            "range": "± 397.5709367127046"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 110875.53243001302,
            "unit": "ns",
            "range": "± 759.2387509330139"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 8848099.791666666,
            "unit": "ns",
            "range": "± 10017.676721041082"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 11594793.494791666,
            "unit": "ns",
            "range": "± 22182.556608670217"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 25609.63328552246,
            "unit": "ns",
            "range": "± 25.982614777872698"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 27017.708567301434,
            "unit": "ns",
            "range": "± 136.13470860772696"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 2517309.6966145835,
            "unit": "ns",
            "range": "± 1984.9363565973658"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 2702266.4947916665,
            "unit": "ns",
            "range": "± 29366.58204031368"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 25300.15512084961,
            "unit": "ns",
            "range": "± 90.83205868533226"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 25137.73876444499,
            "unit": "ns",
            "range": "± 20.353404256298308"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 56158.81099446615,
            "unit": "ns",
            "range": "± 920.1609385467189"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2499026.1354166665,
            "unit": "ns",
            "range": "± 6051.61674943552"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2514749.8606770835,
            "unit": "ns",
            "range": "± 4810.865752374915"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 5270446.796875,
            "unit": "ns",
            "range": "± 5979.610870300616"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bc2b198f986e728c6797bf44fe87498c23db3db2",
          "message": "build(deps): Bump the github-actions group across 1 directory with 4 updates (#820)\n\nBumps the github-actions group with 4 updates in the / directory: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [actions/setup-dotnet](https://github.com/actions/setup-dotnet), [github/codeql-action/init](https://github.com/github/codeql-action) and [github/codeql-action/analyze](https://github.com/github/codeql-action).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\nUpdates `actions/setup-dotnet` from 6.0.0 to 6.1.0\n- [Release notes](https://github.com/actions/setup-dotnet/releases)\n- [Commits](https://github.com/actions/setup-dotnet/compare/a98b56852c35b8e3190ac28c8c2271da59106c68...0f4a354dd5547a28c70b7853dbd95d5b67886e73)\n\nUpdates `github/codeql-action/init` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\nUpdates `github/codeql-action/analyze` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\n---\nupdated-dependencies:\n- dependency-name: actions/setup-dotnet\n  dependency-version: 6.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.39.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.39.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.39.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-12T09:13:31-05:00",
          "tree_id": "3016cea4a57dc251bec1585e3802a2a8098864f2",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/bc2b198f986e728c6797bf44fe87498c23db3db2"
        },
        "date": 1794492968448,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 129349.53051757812,
            "unit": "ns",
            "range": "± 1803.4254594939973"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 151663.56022135416,
            "unit": "ns",
            "range": "± 239.896118035122"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 13704563.890625,
            "unit": "ns",
            "range": "± 89861.2408709883"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 15186625.567708334,
            "unit": "ns",
            "range": "± 161562.82395550614"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 39721.094258626305,
            "unit": "ns",
            "range": "± 1109.7853192638436"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 48791.90508015951,
            "unit": "ns",
            "range": "± 306.9790541885648"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3880451.1998697915,
            "unit": "ns",
            "range": "± 5734.131843068133"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 4182021.9375,
            "unit": "ns",
            "range": "± 26363.615570248556"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 32663.99565633138,
            "unit": "ns",
            "range": "± 208.90216488771898"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 33207.9257405599,
            "unit": "ns",
            "range": "± 289.1013267590436"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 88759.74896240234,
            "unit": "ns",
            "range": "± 743.6860455636652"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 3392392.5221354165,
            "unit": "ns",
            "range": "± 17161.105458754773"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 3321256.59765625,
            "unit": "ns",
            "range": "± 18198.47686400537"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 8877362.807291666,
            "unit": "ns",
            "range": "± 37653.43946572746"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "59272ab81c72d40d9c189dddfdeda74af395368c",
          "message": "test: correct stale comments, drop rotted line references, add the full-channel dead-letter test (#911)\n\nRefs #889\n\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-11-16T09:19:04-05:00",
          "tree_id": "50d37a0cab4c058eccacd20aa53158473ba47459",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/59272ab81c72d40d9c189dddfdeda74af395368c"
        },
        "date": 1794838937889,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 96111.62048339844,
            "unit": "ns",
            "range": "± 1179.4338577433446"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 116433.50402832031,
            "unit": "ns",
            "range": "± 1141.3647352632713"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 9471637.572916666,
            "unit": "ns",
            "range": "± 75656.69446361456"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 12048626.473958334,
            "unit": "ns",
            "range": "± 176821.7374936017"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 29809.496541341145,
            "unit": "ns",
            "range": "± 296.4926973259053"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 31939.372131347656,
            "unit": "ns",
            "range": "± 195.46034812815518"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 2946990.837890625,
            "unit": "ns",
            "range": "± 14987.273544006684"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 2978013.6979166665,
            "unit": "ns",
            "range": "± 31985.310708800756"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 22523.236267089844,
            "unit": "ns",
            "range": "± 259.0300251768382"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 22174.733815511066,
            "unit": "ns",
            "range": "± 116.62074478345617"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 64329.2460530599,
            "unit": "ns",
            "range": "± 458.2646825823951"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2239893.0885416665,
            "unit": "ns",
            "range": "± 9229.469488864082"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2203296.7122395835,
            "unit": "ns",
            "range": "± 16232.05713293359"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6407109.723958333,
            "unit": "ns",
            "range": "± 36279.37145283413"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "35a3a5df43fb7ba143b94b543a099beb60cbeb05",
          "message": "ci: stop uploading the build-output artifact that nothing downloads (#943)\n\nStage 1 uploaded every bin/Release tree for every target framework on each PR run, and no\nworkflow or script reads the artifact.\n\nRefs #888\n\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-11-16T12:30:37-05:00",
          "tree_id": "edc84a343741070ed0ba1cbf171451c68b699a64",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/35a3a5df43fb7ba143b94b543a099beb60cbeb05"
        },
        "date": 1794850433012,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 113642.15075683594,
            "unit": "ns",
            "range": "± 690.0441149783452"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 140955.24178059897,
            "unit": "ns",
            "range": "± 3772.822308845232"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 11531053.9375,
            "unit": "ns",
            "range": "± 821.1990576796738"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 13973431.109375,
            "unit": "ns",
            "range": "± 61271.08238303707"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 33431.75369262695,
            "unit": "ns",
            "range": "± 115.7297382493433"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34667.04532877604,
            "unit": "ns",
            "range": "± 88.9865198776405"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3300412.9986979165,
            "unit": "ns",
            "range": "± 15475.528027162352"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3479089.5,
            "unit": "ns",
            "range": "± 18985.704144745618"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 32966.95297241211,
            "unit": "ns",
            "range": "± 79.57041111115069"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 32818.62074788412,
            "unit": "ns",
            "range": "± 282.3782918906216"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 70317.01013183594,
            "unit": "ns",
            "range": "± 552.9790958155672"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 3220628.0442708335,
            "unit": "ns",
            "range": "± 11773.175561723545"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 3227195.2109375,
            "unit": "ns",
            "range": "± 17936.903525078622"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6825740.791666667,
            "unit": "ns",
            "range": "± 25064.11890482568"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d2fc8df0b45afa9edea5242328bdebbf25582c99",
          "message": "chore(analyzers): S1133 off for the two obsolete contract-test forwarders (#958)\n\nSame per-file pattern as src/Wolfgang.Etl.Abstractions/.editorconfig uses for\nthe base stages' obsolete setters.\n\nRefs #889\n\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-11-16T16:24:18-05:00",
          "tree_id": "4a3617c5aa08fcde81249c6f5e6409f47e289f71",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/d2fc8df0b45afa9edea5242328bdebbf25582c99"
        },
        "date": 1794864424470,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 88577.82427978516,
            "unit": "ns",
            "range": "± 654.7777040195002"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 110061.18868001302,
            "unit": "ns",
            "range": "± 687.9577088290852"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 8754952.692708334,
            "unit": "ns",
            "range": "± 38063.77317171418"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 10955186.4375,
            "unit": "ns",
            "range": "± 111391.23106126659"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 28247.71528116862,
            "unit": "ns",
            "range": "± 425.3817899460153"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 29330.223958333332,
            "unit": "ns",
            "range": "± 425.1389138350196"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 2692345.5,
            "unit": "ns",
            "range": "± 18649.4425394654"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 2816957.7955729165,
            "unit": "ns",
            "range": "± 10068.074923741855"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 21619.013020833332,
            "unit": "ns",
            "range": "± 444.2665022112695"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 21391.345184326172,
            "unit": "ns",
            "range": "± 641.0692077772541"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 60306.829345703125,
            "unit": "ns",
            "range": "± 398.28243084237124"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2065120.45703125,
            "unit": "ns",
            "range": "± 14549.655918571267"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2023533.6158854167,
            "unit": "ns",
            "range": "± 24439.015047278077"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6087748.786458333,
            "unit": "ns",
            "range": "± 99930.1929405245"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b357bc8f2c5828363f88d2a703ed4e39ec8f0194",
          "message": "docs(readme): make the remaining repository links in the Abstractions package README absolute (#959)\n\nLines 27, 48, 254 and 296 still pointed at paths relative to the package\nfolder. #912 fixes the others the issue lists.\n\nRefs #861\n\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-11-16T18:06:17-05:00",
          "tree_id": "6e683f21ac8798d484c976d77625ae36872ca00d",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/b357bc8f2c5828363f88d2a703ed4e39ec8f0194"
        },
        "date": 1794870536001,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 113976.87630208333,
            "unit": "ns",
            "range": "± 439.60555400530683"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 142035.55102539062,
            "unit": "ns",
            "range": "± 466.9838826822786"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 11377158.848958334,
            "unit": "ns",
            "range": "± 70898.87871288734"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 13473112.817708334,
            "unit": "ns",
            "range": "± 71352.67640068145"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 30719.942647298176,
            "unit": "ns",
            "range": "± 304.2841488133447"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 33805.56802368164,
            "unit": "ns",
            "range": "± 476.74926272066324"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3145356.529296875,
            "unit": "ns",
            "range": "± 1615.9789031322941"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3397250.8424479165,
            "unit": "ns",
            "range": "± 12938.762902713761"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 30567.661539713543,
            "unit": "ns",
            "range": "± 99.70517017701852"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29597.210027058918,
            "unit": "ns",
            "range": "± 116.46935352338119"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 68623.31644694011,
            "unit": "ns",
            "range": "± 48.9022978728022"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2952143.2161458335,
            "unit": "ns",
            "range": "± 21386.93929933809"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2849298.7916666665,
            "unit": "ns",
            "range": "± 17394.312005623025"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6728381.580729167,
            "unit": "ns",
            "range": "± 48370.40777957984"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3d513df95b896fa5ef166f3156aacab0d5a26fcf",
          "message": "release: CHANGELOG and PublicAPI baseline for 0.27.0 (#969)\n\nAssemble the 33 changelog fragments into the 0.27.0 section, add the\ncompare link, and move the six unshipped Wolfgang.Etl.Abstractions API\nentries to PublicAPI.Shipped.txt.\n\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-11-16T21:13:16-05:00",
          "tree_id": "b3e20eb5d15cb7f4271d82d51eadf866e54aa5f1",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/3d513df95b896fa5ef166f3156aacab0d5a26fcf"
        },
        "date": 1794882309971,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 145459.30428059897,
            "unit": "ns",
            "range": "± 883.6809617365399"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 167797.5294596354,
            "unit": "ns",
            "range": "± 915.4927515067163"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 14720606.338541666,
            "unit": "ns",
            "range": "± 29283.21820790703"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 16486764.0625,
            "unit": "ns",
            "range": "± 32065.471240799365"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 41823.811584472656,
            "unit": "ns",
            "range": "± 347.6818880776899"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 44077.744689941406,
            "unit": "ns",
            "range": "± 84.5027841790757"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 4166710.6744791665,
            "unit": "ns",
            "range": "± 9218.033210826443"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 4344698.42578125,
            "unit": "ns",
            "range": "± 19216.43749557715"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 35540.343241373695,
            "unit": "ns",
            "range": "± 69.29968250541036"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 35467.49776204427,
            "unit": "ns",
            "range": "± 184.66812648062756"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 96656.28908284505,
            "unit": "ns",
            "range": "± 179.21104971118046"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 3471061.765625,
            "unit": "ns",
            "range": "± 1166.3492838606626"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 3554900.40625,
            "unit": "ns",
            "range": "± 10975.659741288027"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 9661877.947916666,
            "unit": "ns",
            "range": "± 5268.80656072133"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e71321fd5423d378ff27d57eec353f99f945f14e",
          "message": "feat(testkit-xunit): idempotency contract bases that take the progress type (#976) (#985)\n\nIdempotentLoaderContractTests<TSut, TItem> and\nIdempotentTransformerContractTests<TSut, TItem> read CurrentItemCount\nthrough a hard cast to the Report-progress stage, so a stage with its\nown progress type failed with an InvalidCastException. New\nthree-parameter bases constrain TSut to the base stage and read the\ncount directly. The two-parameter bases are obsolete but unchanged.\n\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-11-17T12:33:10-05:00",
          "tree_id": "5a070b99d59cf7f02e43b2eb2daae3fcc669f8d3",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/e71321fd5423d378ff27d57eec353f99f945f14e"
        },
        "date": 1794936949955,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 90685.54467773438,
            "unit": "ns",
            "range": "± 1514.5872047523076"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 111078.11942545573,
            "unit": "ns",
            "range": "± 413.4346737095067"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 8876134.046875,
            "unit": "ns",
            "range": "± 5591.681647345785"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 10543511.09375,
            "unit": "ns",
            "range": "± 39511.980479771424"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 25855.54102071126,
            "unit": "ns",
            "range": "± 36.733334283511994"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 25842.028259277344,
            "unit": "ns",
            "range": "± 64.89849920742454"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 2554584.1549479165,
            "unit": "ns",
            "range": "± 14354.484977747703"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 2452882.2408854165,
            "unit": "ns",
            "range": "± 6534.320754910008"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 25474.106135050457,
            "unit": "ns",
            "range": "± 88.66467228768477"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 25972.665334065754,
            "unit": "ns",
            "range": "± 112.90947104152893"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 55327.48010253906,
            "unit": "ns",
            "range": "± 202.02587024683382"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2508265.4108072915,
            "unit": "ns",
            "range": "± 9825.56956817389"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2525648.0735677085,
            "unit": "ns",
            "range": "± 12064.694974206901"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 5316316.9609375,
            "unit": "ns",
            "range": "± 25610.371276453327"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "136a7ce503d97fa90cfeb7e4c79d99250dc8133a",
          "message": "chore(pack): advance PackageValidation baseline to 0.27.0 (#988)\n\n0.27.0 is published and the NuGet flatcontainer lists it for all four packages, so PackageValidation can compare against it.\n\nRefs #970\n\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-11-17T13:46:07-05:00",
          "tree_id": "43daf1a1b29f782c2e3ac396e5041515910c21d2",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/136a7ce503d97fa90cfeb7e4c79d99250dc8133a"
        },
        "date": 1794941480346,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 90959.86299641927,
            "unit": "ns",
            "range": "± 316.3578494639293"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 112357.58898925781,
            "unit": "ns",
            "range": "± 1918.0399847575707"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 8857084.78125,
            "unit": "ns",
            "range": "± 58845.707082198496"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 10899381.942708334,
            "unit": "ns",
            "range": "± 55150.88311336604"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 25756.804290771484,
            "unit": "ns",
            "range": "± 92.00023200568016"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 25739.48993428548,
            "unit": "ns",
            "range": "± 89.512338517145"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 2503233.9453125,
            "unit": "ns",
            "range": "± 8064.175541795921"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 2478772.3984375,
            "unit": "ns",
            "range": "± 11021.52821379298"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 25365.47950744629,
            "unit": "ns",
            "range": "± 65.56071107328697"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 25191.394322713215,
            "unit": "ns",
            "range": "± 42.57996965954761"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 54049.22739664713,
            "unit": "ns",
            "range": "± 103.99779982583489"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2492517.849609375,
            "unit": "ns",
            "range": "± 12453.549149017628"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2494099.1015625,
            "unit": "ns",
            "range": "± 7878.157149166982"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 5301677.65625,
            "unit": "ns",
            "range": "± 26248.642778579397"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bb1ce06500ec9ba64ef936e2fc6ad97689d35497",
          "message": "fix(testkit)!: an aborting fault does not count the failing item (#987)\n\nFaultyExtractor, FaultyLoader and FaultyTransformer counted the failing item when a ThrowAt fault aborted on the fail-fast default, but not when an error policy returned Abort. Neither path counts it now: CurrentItemCount is the number of items processed before the failing one.\n\nCloses #975\n\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-11-17T14:53:25-05:00",
          "tree_id": "42c59d8373be965eca639d4bc63849c3e8ab5327",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/bb1ce06500ec9ba64ef936e2fc6ad97689d35497"
        },
        "date": 1794946250700,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 106460.66870117188,
            "unit": "ns",
            "range": "± 50.373718883774856"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 131363.6943359375,
            "unit": "ns",
            "range": "± 314.23583039126964"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 10653378.479166666,
            "unit": "ns",
            "range": "± 15438.317070247882"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 13056053.359375,
            "unit": "ns",
            "range": "± 9342.454350426066"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 32476.742431640625,
            "unit": "ns",
            "range": "± 59.351673621752404"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34770.52888997396,
            "unit": "ns",
            "range": "± 13.871040637722905"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3244406.505859375,
            "unit": "ns",
            "range": "± 9982.726153788482"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3399813.3678385415,
            "unit": "ns",
            "range": "± 1115.0012281014788"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 28401.950653076172,
            "unit": "ns",
            "range": "± 20.362134819997134"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 28179.094309488934,
            "unit": "ns",
            "range": "± 22.755120488998386"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 72437.16044108073,
            "unit": "ns",
            "range": "± 186.0244615556074"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2831670.8020833335,
            "unit": "ns",
            "range": "± 392.53979734259053"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2802510.3333333335,
            "unit": "ns",
            "range": "± 814.5423981942339"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 7208533.174479167,
            "unit": "ns",
            "range": "± 3440.096707535717"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "64564295+MatheoPaiva@users.noreply.github.com",
            "name": "MatheoPaiva",
            "username": "MatheoPaiva"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1c51f6d25d9be3fe1b18932e02b0945a90cac60a",
          "message": "docs: fix Abstractions README links and workflow details (#912)\n\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-17T21:18:17-05:00",
          "tree_id": "d3a4b17e9d7d5397612e1917de5b6188972e131a",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/1c51f6d25d9be3fe1b18932e02b0945a90cac60a"
        },
        "date": 1794968451525,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 94349.70552571614,
            "unit": "ns",
            "range": "± 181.3762449295715"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 110207.24857584636,
            "unit": "ns",
            "range": "± 482.80840795223156"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 8675968.557291666,
            "unit": "ns",
            "range": "± 46627.40384305032"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 11888141.677083334,
            "unit": "ns",
            "range": "± 244441.55532957363"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 25629.13268025716,
            "unit": "ns",
            "range": "± 47.31526920534371"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 25849.47984822591,
            "unit": "ns",
            "range": "± 137.23889476657263"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 2499153.91796875,
            "unit": "ns",
            "range": "± 3708.2553414775857"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 2503957.77734375,
            "unit": "ns",
            "range": "± 16044.587766817716"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 24888.176188151043,
            "unit": "ns",
            "range": "± 100.32721827994831"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 25224.388885498047,
            "unit": "ns",
            "range": "± 138.03229020121734"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 55285.418548583984,
            "unit": "ns",
            "range": "± 290.92959509023353"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2497142.001953125,
            "unit": "ns",
            "range": "± 13381.767882181632"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2548638.6536458335,
            "unit": "ns",
            "range": "± 47492.06998139909"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 5374296.122395833,
            "unit": "ns",
            "range": "± 32774.34019208487"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "64564295+MatheoPaiva@users.noreply.github.com",
            "name": "MatheoPaiva",
            "username": "MatheoPaiva"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d0bae187c0414ca667ac8a686839f8a9d0e0b069",
          "message": "docs: cover EtlPipeline and stage options in package README (#913)\n\n* docs: document EtlPipeline composition and stage options\n\n* docs: put the Thread Safety feature row back on its own line\n\nThe row was joined to the Property Selection row by a literal backslash-n.\n\nCo-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-11-17T22:06:15-05:00",
          "tree_id": "58abf21afc9bed71510a81403d917009b5006d78",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/d0bae187c0414ca667ac8a686839f8a9d0e0b069"
        },
        "date": 1794971334341,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 108698.26985677083,
            "unit": "ns",
            "range": "± 1455.9658787406804"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 129505.43835449219,
            "unit": "ns",
            "range": "± 373.0589615983482"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 10527751.890625,
            "unit": "ns",
            "range": "± 13713.946551328516"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 12843180.177083334,
            "unit": "ns",
            "range": "± 25502.071399177814"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 32751.8520304362,
            "unit": "ns",
            "range": "± 87.32882876423868"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34176.06260172526,
            "unit": "ns",
            "range": "± 46.452415760354356"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3249465.3359375,
            "unit": "ns",
            "range": "± 10912.980222304663"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3372603.33203125,
            "unit": "ns",
            "range": "± 2806.459309807463"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 28179.60251871745,
            "unit": "ns",
            "range": "± 44.64241481236947"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 28335.74611409505,
            "unit": "ns",
            "range": "± 17.727655251370077"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 72491.54858398438,
            "unit": "ns",
            "range": "± 177.7082727551264"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2825857.1842447915,
            "unit": "ns",
            "range": "± 3638.246270852655"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2805092.6569010415,
            "unit": "ns",
            "range": "± 2773.9972011503455"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 7223141.875,
            "unit": "ns",
            "range": "± 7018.794036078151"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "64564295+MatheoPaiva@users.noreply.github.com",
            "name": "MatheoPaiva",
            "username": "MatheoPaiva"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "504cd74d4c32f8429a6c08a31ee7c26320526f32",
          "message": "docs: correct package and workflow guidance (#915)\n\n* docs: correct workflow and package documentation details\n\n* docs: split the glued TestKit table row; keep the script bullet a protected-files entry\n\nThe DelayingExtractor / RetryingExtractor row was joined to the row above by a\nliteral backslash-n. The WORKFLOW_SECURITY bullet sits in the protected-files\nlist and all four scripts are in the guard's case statement, so it lists them\nas protected and notes which workflow runs each.\n\nCo-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>\n\n* docs: list all four CI scripts as protected files in WORKFLOW_SECURITY\n\nThis is the wording change the previous commit's message describes; that commit\ncarried only the TestKit table fix.\n\nCo-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-11-18T07:57:28-05:00",
          "tree_id": "d39e9143084b9a4bb7239175fc60cfb345d7b8b3",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/504cd74d4c32f8429a6c08a31ee7c26320526f32"
        },
        "date": 1795006813030,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 109375.37070719402,
            "unit": "ns",
            "range": "± 156.74793781503848"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 140865.59212239584,
            "unit": "ns",
            "range": "± 1028.9396520589435"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 11213854.864583334,
            "unit": "ns",
            "range": "± 63457.902926039"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 14281212.901041666,
            "unit": "ns",
            "range": "± 38623.26536525537"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 30860.39853922526,
            "unit": "ns",
            "range": "± 374.61564401829287"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 32697.185689290363,
            "unit": "ns",
            "range": "± 84.25142859065062"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3099186.7239583335,
            "unit": "ns",
            "range": "± 6354.270542123828"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3184049.9140625,
            "unit": "ns",
            "range": "± 15168.891688479542"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29654.88064066569,
            "unit": "ns",
            "range": "± 107.21590871722894"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29656.44172159831,
            "unit": "ns",
            "range": "± 38.09833352381944"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 67558.72916666667,
            "unit": "ns",
            "range": "± 461.3814422944106"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2851710.30859375,
            "unit": "ns",
            "range": "± 1293.2023962858248"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2894997.5338541665,
            "unit": "ns",
            "range": "± 20152.64629678623"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 7296317.223958333,
            "unit": "ns",
            "range": "± 37086.85339503271"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "daa28d31e040645e1d6432d83021cd1ea66c6962",
          "message": "docs: rewrite the release verification guide for SHA256SUMS.txt and all four packages (#1002)\n\n* docs: rewrite the release verification guide for SHA256SUMS.txt and all four packages\n\nTakes repo-template's docs/REPRODUCIBLE-BUILD.md with the placeholders filled,\nadds that one release ships four reproducible packages, and updates the\nAbstractions package README to name the new release assets.\n\nCloses #999\nCloses #801\n\nCo-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>\n\n* docs: name all four packages in the verification guide and the package README\n\nThe README change and the four-package paragraph the previous commit's message\ndescribes; that commit carried only the template guide and the fragment.\n\nCo-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>\n\n* docs: generate the third-party notices in the verification rebuild\n\nA release packs obj/THIRD-PARTY-NOTICES.md into every package, so a rebuild\nthat skips scripts/third-party-notices.ps1 gives packages with one entry\nfewer. Step 3 now restores, runs the script and then packs. Also says why the\nrebuild is on Linux: releases are packed on Ubuntu (#1003).\n\nRefs #999\n\nCo-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-11-18T11:46:33-05:00",
          "tree_id": "1c68449bf459e0ceb8ba0164316fda6065052e5a",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/daa28d31e040645e1d6432d83021cd1ea66c6962"
        },
        "date": 1795020567901,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 89734.36730957031,
            "unit": "ns",
            "range": "± 763.0183226903756"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 117717.88765462239,
            "unit": "ns",
            "range": "± 278.0716041604374"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 8846034.822916666,
            "unit": "ns",
            "range": "± 21688.65210438541"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 11054875.661458334,
            "unit": "ns",
            "range": "± 133096.6650685681"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 25893.1065826416,
            "unit": "ns",
            "range": "± 51.88965047512515"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 25811.203689575195,
            "unit": "ns",
            "range": "± 105.8383457816055"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 2583458.9153645835,
            "unit": "ns",
            "range": "± 8974.394558222331"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 2501756.8033854165,
            "unit": "ns",
            "range": "± 7414.723154864057"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 25457.88333638509,
            "unit": "ns",
            "range": "± 100.32826628167065"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 25376.33854675293,
            "unit": "ns",
            "range": "± 379.6183256894042"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 58635.518493652344,
            "unit": "ns",
            "range": "± 538.6126844353231"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2497664.9908854165,
            "unit": "ns",
            "range": "± 1496.79846429656"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2496631.6822916665,
            "unit": "ns",
            "range": "± 7625.63557938406"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 5309029.4140625,
            "unit": "ns",
            "range": "± 34940.823876464"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4ca41d16d029810140228eb65e1954966a7e42d2",
          "message": "feat: add net11.0 to the four packages and their unit tests (#1009)\n\nTargetFrameworks gains net11.0 in the eight multi-TFM projects, and each\nper-framework ItemGroup that named net10.0 names net11.0 too (without that the\nnet11.0 test builds had no xunit reference). global.json moves to SDK 11.0.100,\nbecause a 10.0 SDK cannot build a net11.0 target.\n\nRefs #821\n\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-11-18T12:52:26-05:00",
          "tree_id": "4b022664d1f000e5698d735ca891352c8cf1b388",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/4ca41d16d029810140228eb65e1954966a7e42d2"
        },
        "date": 1795024528103,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 89399.39310709636,
            "unit": "ns",
            "range": "± 601.713824332409"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 113942.4774576823,
            "unit": "ns",
            "range": "± 1659.8941789518321"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 8977452.036458334,
            "unit": "ns",
            "range": "± 115271.22193565761"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 10782764.286458334,
            "unit": "ns",
            "range": "± 46891.35841372437"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 25760.685577392578,
            "unit": "ns",
            "range": "± 39.34118331867408"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 26523.919713338215,
            "unit": "ns",
            "range": "± 161.87021862943595"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 2506661.3385416665,
            "unit": "ns",
            "range": "± 28144.87149165228"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 2545635.5403645835,
            "unit": "ns",
            "range": "± 17537.189941735985"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 24750.92091878255,
            "unit": "ns",
            "range": "± 131.02476030753226"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 25380.453837076824,
            "unit": "ns",
            "range": "± 231.2170678545317"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 55662.843393961586,
            "unit": "ns",
            "range": "± 496.18608332787926"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2515878.474609375,
            "unit": "ns",
            "range": "± 9681.258245608104"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2533309.9921875,
            "unit": "ns",
            "range": "± 21833.262339780784"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 5345258.307291667,
            "unit": "ns",
            "range": "± 8759.293667930964"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f1db0ee6fda8aba10ce9ac450b37e2167c41cf38",
          "message": "release: CHANGELOG and PublicAPI baseline for 0.28.0 (#1013)\n\nAssemble the 15 changelog fragments into the 0.28.0 section with scripts/changelog.ps1,\nadd the compare link, and move the six unshipped Wolfgang.Etl.TestKit.Xunit API entries\n(IdempotentLoaderContractTests / IdempotentTransformerContractTests with TProgress) to\nPublicAPI.Shipped.txt.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-19T12:03:51-05:00",
          "tree_id": "94670f1798909b25a8a728e3cd8bca813ef03d72",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/f1db0ee6fda8aba10ce9ac450b37e2167c41cf38"
        },
        "date": 1795107990061,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 115001.72088623047,
            "unit": "ns",
            "range": "± 298.39347290808485"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 136021.2452799479,
            "unit": "ns",
            "range": "± 705.6356950235028"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 11100789.432291666,
            "unit": "ns",
            "range": "± 52637.62340645212"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 13478042.125,
            "unit": "ns",
            "range": "± 35962.48782388608"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 31065.820170084637,
            "unit": "ns",
            "range": "± 306.4493194940598"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 33138.66638183594,
            "unit": "ns",
            "range": "± 341.9173436545162"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3145825.38671875,
            "unit": "ns",
            "range": "± 3988.6506859016467"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3202589.17578125,
            "unit": "ns",
            "range": "± 1359.334148042543"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29329.523147583008,
            "unit": "ns",
            "range": "± 215.4637146284658"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29279.377817789715,
            "unit": "ns",
            "range": "± 49.14913333496408"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 67530.57446289062,
            "unit": "ns",
            "range": "± 281.35020836535597"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2860296.2584635415,
            "unit": "ns",
            "range": "± 10383.815446554736"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2950363.2421875,
            "unit": "ns",
            "range": "± 1028.8397099589674"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6455446.528645833,
            "unit": "ns",
            "range": "± 15736.201123258636"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a1ab8b317aff0e1f4f46fe48cb386a744f817350",
          "message": "chore(pack): advance PackageValidation baseline to 0.28.0 (#1015)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-19T14:41:06-05:00",
          "tree_id": "7fd7e555f87286afb161607f69a291d71a9f720a",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/a1ab8b317aff0e1f4f46fe48cb386a744f817350"
        },
        "date": 1795117439437,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 106201.0376586914,
            "unit": "ns",
            "range": "± 146.5224069726391"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 130179.16080729167,
            "unit": "ns",
            "range": "± 292.6264103689199"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 11038151.109375,
            "unit": "ns",
            "range": "± 14409.62889324581"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 13062638.171875,
            "unit": "ns",
            "range": "± 21082.195453970722"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 32463.93634033203,
            "unit": "ns",
            "range": "± 48.85799804674105"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34859.36444091797,
            "unit": "ns",
            "range": "± 109.45675260325524"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3243175.744140625,
            "unit": "ns",
            "range": "± 4466.723505865725"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3429095.677734375,
            "unit": "ns",
            "range": "± 4450.652084309745"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 28433.054880777996,
            "unit": "ns",
            "range": "± 20.14287588890944"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 28263.617268880207,
            "unit": "ns",
            "range": "± 4.65310694838141"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 72777.90279134114,
            "unit": "ns",
            "range": "± 263.7745007158423"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2802861.5403645835,
            "unit": "ns",
            "range": "± 1172.9135083124293"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2776202.5768229165,
            "unit": "ns",
            "range": "± 491.46043782135996"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 7217951.1171875,
            "unit": "ns",
            "range": "± 11545.435708137431"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a470aa1c51b74b34bd2079fd6b634d0fe3630485",
          "message": "refactor: make FinalProgressReport.TrySend void (#1021)\n\nIts bool result was discarded by the only caller, so the two Boolean mutants (return true/false) could not be observed by any test. Removing the unused result removes the equivalent mutants.\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-23T18:18:10-05:00",
          "tree_id": "6c1819c4ca4ca04222bb92fb9eb770dccf683d01",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/a470aa1c51b74b34bd2079fd6b634d0fe3630485"
        },
        "date": 1795476040789,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 144320.71183268228,
            "unit": "ns",
            "range": "± 280.82718439425213"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 168484.25459798178,
            "unit": "ns",
            "range": "± 521.2886491151907"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 14365771.932291666,
            "unit": "ns",
            "range": "± 68624.06026051115"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 16658779.114583334,
            "unit": "ns",
            "range": "± 6451.208441887232"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 41581.730072021484,
            "unit": "ns",
            "range": "± 59.84888764565476"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 43871.48197428385,
            "unit": "ns",
            "range": "± 113.13559232223433"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 4182819.5260416665,
            "unit": "ns",
            "range": "± 7516.274283090869"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 4305558.544270833,
            "unit": "ns",
            "range": "± 10548.952885447468"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 35860.58225504557,
            "unit": "ns",
            "range": "± 115.09996562010912"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 35044.860860188805,
            "unit": "ns",
            "range": "± 76.00062825938538"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 97630.67635091145,
            "unit": "ns",
            "range": "± 392.45630176277194"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 3541595.9342447915,
            "unit": "ns",
            "range": "± 2436.4639595205763"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 3487261.0494791665,
            "unit": "ns",
            "range": "± 576.6123963781404"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 9574003.333333334,
            "unit": "ns",
            "range": "± 46126.11322910909"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f454ae0e5775edfc2a4945fe0c49032d119e60ec",
          "message": "fix: discard a failed run's final-report error with a catch filter (#1025)\n\nFinalProgressReport.TrySend ended in an empty `catch (Exception)` after\n#1021, which InspectCode reports as RCS1075 (alert 2494 on main 905f714).\nSend now wraps the single Report call in `catch (Exception) when\n(runFailed)`: the same behaviour (propagate on a run that did not fail,\ndiscard on a failed run) without the empty catch-all clause, and the\nduplicated Report call is gone.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-27T08:20:47-05:00",
          "tree_id": "d81fc9e8c168e772e7bb5376b7ec54dc08a62573",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/f454ae0e5775edfc2a4945fe0c49032d119e60ec"
        },
        "date": 1795785830281,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 106109.19496663411,
            "unit": "ns",
            "range": "± 231.06509648463464"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 131035.19864908855,
            "unit": "ns",
            "range": "± 310.72429194302697"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 10661857.380208334,
            "unit": "ns",
            "range": "± 25874.110649063172"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 13137685.416666666,
            "unit": "ns",
            "range": "± 40033.662921132935"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 32938.73986816406,
            "unit": "ns",
            "range": "± 67.18608860604341"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34539.02744547526,
            "unit": "ns",
            "range": "± 98.86466261776384"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3270368.7037760415,
            "unit": "ns",
            "range": "± 7689.359621699343"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3458789.693359375,
            "unit": "ns",
            "range": "± 3857.7221209910667"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 28595.898091634113,
            "unit": "ns",
            "range": "± 25.051693162073924"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 28335.07066853841,
            "unit": "ns",
            "range": "± 44.97351154513252"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 72814.02360026042,
            "unit": "ns",
            "range": "± 157.34997096645048"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2839137.912109375,
            "unit": "ns",
            "range": "± 5637.810228714962"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2817976.6516927085,
            "unit": "ns",
            "range": "± 3117.565424393584"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 7255070.6015625,
            "unit": "ns",
            "range": "± 13027.827009692845"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cd1e665c7f76903d62db80dced6fc129add932e3",
          "message": "chore(pack): advance PackageValidation baseline to 0.29.0 (#1032)\n\nThe release is on nuget.org, so the next release validates its API surface\nagainst what actually shipped.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T22:22:00-05:00",
          "tree_id": "82c53262a9f335c7c7c36ec21edd09f510016d64",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/cd1e665c7f76903d62db80dced6fc129add932e3"
        },
        "date": 1796700300004,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 139855.8367513021,
            "unit": "ns",
            "range": "± 240.22026936255818"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 177552.64363606772,
            "unit": "ns",
            "range": "± 509.02510490201956"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 14095000.786458334,
            "unit": "ns",
            "range": "± 11809.371705532309"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 16468576.635416666,
            "unit": "ns",
            "range": "± 38981.964846807154"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 43697.2021891276,
            "unit": "ns",
            "range": "± 465.00877690882305"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 45534.18427530924,
            "unit": "ns",
            "range": "± 167.1673530314157"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 4265196.23828125,
            "unit": "ns",
            "range": "± 10172.799092231728"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 4502895.139322917,
            "unit": "ns",
            "range": "± 42489.39310949273"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 36643.73640950521,
            "unit": "ns",
            "range": "± 60.567908060297576"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 36466.521952311195,
            "unit": "ns",
            "range": "± 68.6114552461566"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 97787.02927652995,
            "unit": "ns",
            "range": "± 866.748072431235"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 3597627.7421875,
            "unit": "ns",
            "range": "± 2684.890460604709"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 3663878.50390625,
            "unit": "ns",
            "range": "± 29554.43779297871"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 9589761.526041666,
            "unit": "ns",
            "range": "± 51972.78793316729"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3faeb1adfc15b9338b74d785edc0d85e298713f8",
          "message": "test(aot): run the unit suites as Native AOT binaries; drop AotSmoke (#1037)\n\n* ci(aot): publish and run every PublishAot project, not the AotSmoke path\n\nThe publish/run steps of both jobs now discover projects by MSBuild-evaluated\nPublishAot (fleet standard, standards/aot-smoke.md), copied from the canonical\naot-smoke.yaml. Job names are unchanged so the required check still reports.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(aot): run the unit suites as Native AOT binaries; drop AotSmoke\n\nAdds Tests.Aot for Abstractions, TestKit and ErrorPolicies (xunit.v3.aot, net10.0,\nlinked Tests.Unit sources) per the fleet standard, and removes the hand-written\nAotSmoke harness. TestKit.Xunit gets none: it is an xUnit v2 library, and the\nfiles that derive from its contract bases are excluded from the linked sources.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs(adr): note that Tests.Aot replaced the AotSmoke harness (ADR 0016)\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(aot): make two test helpers trim-safe and link them into Tests.Aot\n\nPropertySelectorTests builds its checked-conversion selector from the\nPropertyInfo instead of the property name (IL2026), and\nStageStateAssert.Identical<T> declares that it reads T's public properties\n([DynamicallyAccessedMembers], net5.0+ only; IL2090). With both trim\nwarnings gone, StageStateAssert, OptionsConstructorTests,\nConvenienceBaseOptionsConstructorTests and PropertySelectorTests are no\nlonger excluded from Wolfgang.Etl.Abstractions.Tests.Aot.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T12:35:18-05:00",
          "tree_id": "31f928bf7fd06c0b4000bc8f18dc30dcffdf5a47",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/3faeb1adfc15b9338b74d785edc0d85e298713f8"
        },
        "date": 1796837888935,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 96548.69510904948,
            "unit": "ns",
            "range": "± 556.3538387159875"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 116897.45271809895,
            "unit": "ns",
            "range": "± 1193.1666934664674"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 9206161.53125,
            "unit": "ns",
            "range": "± 155925.33296100178"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 11227099.15625,
            "unit": "ns",
            "range": "± 117199.17894189071"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 26952.19561258952,
            "unit": "ns",
            "range": "± 122.78813364583566"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 27270.278569539387,
            "unit": "ns",
            "range": "± 158.78567251710408"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 2623781.3444010415,
            "unit": "ns",
            "range": "± 17748.456406460165"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 2656742.4674479165,
            "unit": "ns",
            "range": "± 24084.234061465577"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 27631.265711466473,
            "unit": "ns",
            "range": "± 170.37030012921636"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 27202.45698038737,
            "unit": "ns",
            "range": "± 134.92172507702097"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 61722.18595377604,
            "unit": "ns",
            "range": "± 249.6216138340098"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2845976.224609375,
            "unit": "ns",
            "range": "± 67139.60447358337"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2815532.169921875,
            "unit": "ns",
            "range": "± 35010.94819686638"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6114566.661458333,
            "unit": "ns",
            "range": "± 51349.50028152774"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "332a41a002be028ea7e85e136339c4cb02826810",
          "message": "docs: say the .NET 11 SDK is a build requirement, not a consumer TFM limit (#1038)\n\n* docs: say the .NET 11 SDK is a build requirement, not a consumer TFM limit\n\nSame rewording as ETL-SqlBulkCopy#745 (d6b4714).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs: add changelog fragment for the SDK wording change\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T16:36:20-05:00",
          "tree_id": "05dc12f08894b570d427bea6ef902dd4a8b7b467",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/332a41a002be028ea7e85e136339c4cb02826810"
        },
        "date": 1796852348434,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 89818.8095703125,
            "unit": "ns",
            "range": "± 940.1401895343181"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 112925.82157389323,
            "unit": "ns",
            "range": "± 1369.7739700976128"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 8845775.015625,
            "unit": "ns",
            "range": "± 14169.931055510466"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 11094275.942708334,
            "unit": "ns",
            "range": "± 151783.75535369746"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 25720.915145874023,
            "unit": "ns",
            "range": "± 117.1915024756267"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 27518.776814778645,
            "unit": "ns",
            "range": "± 568.1872640857803"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 2498996.6510416665,
            "unit": "ns",
            "range": "± 3142.2096671532404"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 2481055.44921875,
            "unit": "ns",
            "range": "± 5599.495219301761"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 25378.718454996746,
            "unit": "ns",
            "range": "± 71.2437452448267"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 24911.499928792316,
            "unit": "ns",
            "range": "± 144.7066816539352"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 55390.50138346354,
            "unit": "ns",
            "range": "± 352.48130534715483"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2512223.23828125,
            "unit": "ns",
            "range": "± 26049.06292421282"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2516522.3919270835,
            "unit": "ns",
            "range": "± 23602.67792983022"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 5335963.658854167,
            "unit": "ns",
            "range": "± 64927.61153506899"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3ed5a3d6b2b62c298f099912f2b28fa3519125a0",
          "message": "test: scope the ConfigureAwait Stryker exclusions to the ConfigureAwait statement (#1498)\n\n* test: scope the ConfigureAwait Stryker exclusions to the ConfigureAwait statement\n\nStryker 5 applies \"disable once\" to the whole following statement, so\nthe comment above while (true) in ExtractorBase/TransformerBase and above\nthe await foreach in MiddlewareExtensions hid every Boolean/Negate mutant\nin those loops. The comment now sits on the statement holding the\nConfigureAwait literal (the await foreach source moves to its own local).\n\nCloses #1433\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: keep MiddlewareExtensions line-neutral above the dismissed S3267\n\nThe first Iterate edit added 3 lines and moved a dismissed S3267 finding\n(MiddlewareExtensions.cs:102) to 106, where it was re-minted as #2930 on\nthe PR ref. The first site is now line-neutral: no extra comment or\nblank line, and one of the two blank lines before Iterate removed.\n\nRefs #1433\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-16T09:49:54-05:00",
          "tree_id": "f2caad411967286d33174a6521ef6cf4c72dde97",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/3ed5a3d6b2b62c298f099912f2b28fa3519125a0"
        },
        "date": 1797432794782,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 107543.76629638672,
            "unit": "ns",
            "range": "± 819.0999881321934"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 130562.30163574219,
            "unit": "ns",
            "range": "± 355.43969490015166"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 11462197.088541666,
            "unit": "ns",
            "range": "± 161200.0889134106"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 13046694.869791666,
            "unit": "ns",
            "range": "± 4936.114944438621"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 32885.63190714518,
            "unit": "ns",
            "range": "± 55.88966562720849"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34583.832763671875,
            "unit": "ns",
            "range": "± 17.778883429904592"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3255419.716796875,
            "unit": "ns",
            "range": "± 5853.3183869982795"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3373410.701171875,
            "unit": "ns",
            "range": "± 705.3154039802313"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 28507.686147054035,
            "unit": "ns",
            "range": "± 29.492728627247867"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 28255.603576660156,
            "unit": "ns",
            "range": "± 31.09111084219533"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 72735.68851725261,
            "unit": "ns",
            "range": "± 81.18207372688077"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2835889.14453125,
            "unit": "ns",
            "range": "± 281.6575584097657"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2800782.5423177085,
            "unit": "ns",
            "range": "± 1885.6355103068847"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 7206871.776041667,
            "unit": "ns",
            "range": "± 1400.906483446394"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d10850e94d310ddff8c0dad8400d6148e1145102",
          "message": "test: add SkipItemCount + MaximumItemCount contract tests (#1509)\n\n* test: add SkipItemCount + MaximumItemCount contract tests\n\nNo contract test set SkipItemCount and MaximumItemCount together or used\na skip budget >= the item count, so a stage that counted skipped items\ntoward the maximum passed. Each base suite gains three tests.\n\nCloses #1441\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: move the #1441 contract tests to the end of each suite\n\nInserting them mid-file moved three lines that carry dismissed code-scanning\nfindings on main (S6966 x2, AccessToDisposedClosure), which re-opened them on\nthe PR ref as #2931-#2933. Appending at the end leaves every existing line where\nit was.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-16T18:40:21-05:00",
          "tree_id": "e39820c70dc6e10e7a98eaf6eb491e77bff69507",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/d10850e94d310ddff8c0dad8400d6148e1145102"
        },
        "date": 1797464588890,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 107153.26298014323,
            "unit": "ns",
            "range": "± 133.99586904577885"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 129099.76326497395,
            "unit": "ns",
            "range": "± 422.34140721632286"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 10465016.619791666,
            "unit": "ns",
            "range": "± 8511.03869296445"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 12952561.078125,
            "unit": "ns",
            "range": "± 4806.189508391879"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 32369.44708251953,
            "unit": "ns",
            "range": "± 37.60518271338535"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 34760.82729085287,
            "unit": "ns",
            "range": "± 59.92263437839153"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3220498.0110677085,
            "unit": "ns",
            "range": "± 12215.97167937571"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3391508.8294270835,
            "unit": "ns",
            "range": "± 1910.878190679634"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 28436.201466878254,
            "unit": "ns",
            "range": "± 22.721431680866356"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 28138.64946492513,
            "unit": "ns",
            "range": "± 52.51384897937065"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 72204.07938639323,
            "unit": "ns",
            "range": "± 81.15658761692855"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2805491.9609375,
            "unit": "ns",
            "range": "± 699.2357694441422"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2768169.9934895835,
            "unit": "ns",
            "range": "± 1173.7853665278878"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 7148299.328125,
            "unit": "ns",
            "range": "± 4572.462286838787"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bfce6d14bc8433e9bc77ee9f2ada6dcf882c4a9f",
          "message": "docs: state the progress guarantees the interface contract suites test (#1517)\n\nCloses #1449\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-16T21:59:08-05:00",
          "tree_id": "25239544dfc1f0bac1079eaa83736e20d668d87d",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/bfce6d14bc8433e9bc77ee9f2ada6dcf882c4a9f"
        },
        "date": 1797476526010,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 111373.90244547527,
            "unit": "ns",
            "range": "± 764.858430034631"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 142545.83854166666,
            "unit": "ns",
            "range": "± 856.2769503496227"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 11571109.541666666,
            "unit": "ns",
            "range": "± 9892.205444378535"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 14202299.854166666,
            "unit": "ns",
            "range": "± 38546.451361326464"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 30741.917704264324,
            "unit": "ns",
            "range": "± 86.19342279159224"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 32953.115061442055,
            "unit": "ns",
            "range": "± 321.0633542717445"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3184290.453125,
            "unit": "ns",
            "range": "± 706.6935995811515"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3289753.7447916665,
            "unit": "ns",
            "range": "± 15512.780303235628"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29433.57700093587,
            "unit": "ns",
            "range": "± 118.28428431021943"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29687.018712361652,
            "unit": "ns",
            "range": "± 153.359428846773"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 66065.25756835938,
            "unit": "ns",
            "range": "± 115.17487990615476"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2951779.7356770835,
            "unit": "ns",
            "range": "± 46670.48262978572"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 3006947.8111979165,
            "unit": "ns",
            "range": "± 26165.731943408304"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6871445.71875,
            "unit": "ns",
            "range": "± 36854.321885902864"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "978862bb28f209ec4bdcb700cc95e1044cc6da4b",
          "message": "refactor: state RetryingExtractor's attempt limit in the retry loop condition (#1581)\n\nfor (var attempt = 1; ; attempt++) only ended through yield break or\nfailure.Throw(), which InspectCode reports as S1994 (the stop condition\ntests nothing). The loop now runs while attempt <= _maxAttempts, and the\nlast attempt rethrows on attempt == _maxAttempts. The constructor already\nrejects maxAttempts < 1, so behaviour is unchanged.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-16T22:43:29-05:00",
          "tree_id": "5c4775ba7d3553b1e09958da46b7464bddaaab2d",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/978862bb28f209ec4bdcb700cc95e1044cc6da4b"
        },
        "date": 1797479797110,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 110902.66807047527,
            "unit": "ns",
            "range": "± 28.659580526314127"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 145820.0607096354,
            "unit": "ns",
            "range": "± 1674.8247350345268"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 11153895.276041666,
            "unit": "ns",
            "range": "± 67398.71545745168"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 13361654.041666666,
            "unit": "ns",
            "range": "± 41832.71993912139"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 30975.127990722656,
            "unit": "ns",
            "range": "± 253.75807218529394"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 32896.917154947914,
            "unit": "ns",
            "range": "± 410.70162865635876"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3160234.0807291665,
            "unit": "ns",
            "range": "± 16403.911723642985"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3184594.0716145835,
            "unit": "ns",
            "range": "± 14886.9763826605"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29817.877731323242,
            "unit": "ns",
            "range": "± 220.87295712489274"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 30149.239817301434,
            "unit": "ns",
            "range": "± 104.3719538116116"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 68267.56368001302,
            "unit": "ns",
            "range": "± 1620.4180351770842"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2921806.4739583335,
            "unit": "ns",
            "range": "± 17516.896043002125"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2948605.365234375,
            "unit": "ns",
            "range": "± 11578.87904041581"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6669618.942708333,
            "unit": "ns",
            "range": "± 21370.014313113974"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "854f6f3cd09f65efadee6c9d7a4d68a06eaab1a2",
          "message": "refactor: assert the allocation budget inside the [Fact] (#1582)\n\nThe [Fact] only delegated to RunBudgetAsync, which held the Assert, so\nInspectCode reported S2699 (no assertion in the test). The helper is now\nMeasureBestBytesPerItemAsync and returns the best reading; the [Fact]\nasserts it. On net462, net481 and netstandard2.0 the [Fact] still passes\nwithout measuring, as a plain Task.CompletedTask body rather than an\nawaitless async method.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T08:48:57-05:00",
          "tree_id": "af4ed0cb4b240ea5a609792c8192c331cf84d45b",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/854f6f3cd09f65efadee6c9d7a4d68a06eaab1a2"
        },
        "date": 1797515789889,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 95868.5190633138,
            "unit": "ns",
            "range": "± 1859.2954316578794"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 118256.255859375,
            "unit": "ns",
            "range": "± 3249.9880935567694"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 9372472.026041666,
            "unit": "ns",
            "range": "± 88382.98503839388"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 11928400.333333334,
            "unit": "ns",
            "range": "± 93052.36277111631"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 27210.37422688802,
            "unit": "ns",
            "range": "± 255.98382881296678"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 27018.368774414062,
            "unit": "ns",
            "range": "± 375.8540442477051"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 2641116.9791666665,
            "unit": "ns",
            "range": "± 18037.500645004264"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 2658397.3880208335,
            "unit": "ns",
            "range": "± 11007.769796547045"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 26636.917053222656,
            "unit": "ns",
            "range": "± 357.7757801001562"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 33579.38484700521,
            "unit": "ns",
            "range": "± 315.5616202108502"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 59589.14272054037,
            "unit": "ns",
            "range": "± 1170.9006132362142"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2635204.5032552085,
            "unit": "ns",
            "range": "± 27994.954796111408"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2646484.328125,
            "unit": "ns",
            "range": "± 14621.05074222913"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 5544500.270833333,
            "unit": "ns",
            "range": "± 55820.30088075092"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9fe10aedaf61171a02b9083bd1bede05843427ac",
          "message": "test: tick the progress timer mid-run in the A_timer_tick_reports_the_running_count tests (#1521)\n\nCloses #1453\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T14:08:26-05:00",
          "tree_id": "681edffab4ae3e55998ccdd79d88c60e7fe48a0b",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/9fe10aedaf61171a02b9083bd1bede05843427ac"
        },
        "date": 1797534774985,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 87727.67698160808,
            "unit": "ns",
            "range": "± 299.2332437431313"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 111066.46425374348,
            "unit": "ns",
            "range": "± 745.3442042249036"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 8649276.4375,
            "unit": "ns",
            "range": "± 63069.88483165691"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 10585382.661458334,
            "unit": "ns",
            "range": "± 20942.77523181294"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 25887.585540771484,
            "unit": "ns",
            "range": "± 44.883834955052095"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 25662.7306060791,
            "unit": "ns",
            "range": "± 145.32850224682045"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 2491777.4661458335,
            "unit": "ns",
            "range": "± 5366.316534256373"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 2511129.5963541665,
            "unit": "ns",
            "range": "± 17551.772268214663"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 25398.594492594402,
            "unit": "ns",
            "range": "± 38.85791623366387"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 25163.297281901043,
            "unit": "ns",
            "range": "± 54.83247227847346"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 55419.015940348305,
            "unit": "ns",
            "range": "± 81.71816675660759"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2506606.4088541665,
            "unit": "ns",
            "range": "± 12207.339787516004"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2503563.9765625,
            "unit": "ns",
            "range": "± 12833.844833116087"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 5325013.010416667,
            "unit": "ns",
            "range": "± 40204.437912116664"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3939c7a688a522d95c3a1080d230669df02b19f4",
          "message": "chore: drop stale removal dates from the Abstractions .editorconfig comments (#1502)\n\nThe nested .editorconfig dated the #484 and #636 removal waves 2026-12-15\n(both issues now say 2027-01-15) and said \"0.26 ships with no API-surface\nchange\" on a 0.29.0 codebase. The comments now cite the issues only.\n\nCloses #1435\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T16:14:33-05:00",
          "tree_id": "0201f5866c2c5aa1921945b12ad13ada19833a54",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/3939c7a688a522d95c3a1080d230669df02b19f4"
        },
        "date": 1797542235003,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 103944.33154296875,
            "unit": "ns",
            "range": "± 500.9798623271483"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 135679.90161132812,
            "unit": "ns",
            "range": "± 799.0041811495199"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 10773704.072916666,
            "unit": "ns",
            "range": "± 121362.17579916772"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 13440966.21875,
            "unit": "ns",
            "range": "± 54992.415913853394"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 32515.9214070638,
            "unit": "ns",
            "range": "± 104.81399074166225"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 35046.884440104164,
            "unit": "ns",
            "range": "± 53.25932060631058"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3349023.6731770835,
            "unit": "ns",
            "range": "± 24887.16436782531"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3399491.15625,
            "unit": "ns",
            "range": "± 23534.325484226174"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 25053.04883321126,
            "unit": "ns",
            "range": "± 191.81753470539846"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 24016.320587158203,
            "unit": "ns",
            "range": "± 103.15387810995237"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 69786.20914713542,
            "unit": "ns",
            "range": "± 372.5884253338372"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2426480.1809895835,
            "unit": "ns",
            "range": "± 11267.044406768035"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2443421.5240885415,
            "unit": "ns",
            "range": "± 33279.679837696516"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 7153742.1796875,
            "unit": "ns",
            "range": "± 19119.34668657631"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7b23d97aaf2ddd384ea8861c3565c85ee8ee218a",
          "message": "test: let the transformer contract suites take source items distinct from the expected output (#1510)\n\n* test: let the transformer contract suites take source items distinct from the expected output\n\nThe transformer contract suites fed CreateExpectedItems() in as the input\nand asserted the output equals it, so only identity transformers could\npass. Each suite now has a virtual CreateSourceItems() (default:\nCreateExpectedItems()) that is fed in instead. IdempotentTransformer\nstays identity by definition.\n\nCloses #1442\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(xunit): drop the unused expected locals and keep cts.Cancel() in place\n\n- The already-cancelled-token tests in TransformWithCancellationAsync and\n  TransformWithProgressAndCancellationAsync no longer used 'expected' once\n  the source came from CreateSourceItems() (InspectCode UnusedVariable #2938,\n  #2939; Sonar S1481 #2935, #2936). The local now holds the source sequence.\n- CreateSourceItems() moves to the end of TransformerBaseContractTests, so the\n  cts.Cancel() line returns to 994, where main's S6966 finding is dismissed\n  (re-minted as #2937 at 1002).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T16:56:06-05:00",
          "tree_id": "98e7872cfb382497a28376a4cb2ae2ca5f4e5c96",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/7b23d97aaf2ddd384ea8861c3565c85ee8ee218a"
        },
        "date": 1797544718195,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 95799.80458577473,
            "unit": "ns",
            "range": "± 505.7947410018133"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 111788.19765218098,
            "unit": "ns",
            "range": "± 572.9251249529531"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 8908270.526041666,
            "unit": "ns",
            "range": "± 34679.19776397747"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 13078008.15625,
            "unit": "ns",
            "range": "± 103925.69819857962"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 28341.55180867513,
            "unit": "ns",
            "range": "± 192.32093825868859"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 29651.07401529948,
            "unit": "ns",
            "range": "± 263.6713354398546"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 2707166.4641927085,
            "unit": "ns",
            "range": "± 19270.57790809626"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 2925169.6614583335,
            "unit": "ns",
            "range": "± 58817.79618876334"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 21673.0180460612,
            "unit": "ns",
            "range": "± 104.11614221393555"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 21409.602834065754,
            "unit": "ns",
            "range": "± 435.43456584567343"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 61511.84033203125,
            "unit": "ns",
            "range": "± 496.4002963511609"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2103397.3170572915,
            "unit": "ns",
            "range": "± 21575.353521937788"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2127064.7604166665,
            "unit": "ns",
            "range": "± 42269.379267008764"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6105614.463541667,
            "unit": "ns",
            "range": "± 11596.691463023844"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "300fa9c9bfdffadb490c321d911a69d4f98c302e",
          "message": "test: report the allocation budget test as skipped where it cannot measure (#1586)\n\nOn net462, net481 and netstandard2.0 the [Fact] was an empty pass, which\nS2699 flags (alert #3008) as a test without an assertion. It is now\n[Fact(Skip = ...)] there, so test results show it as skipped rather than\npassed. Class and member docs say so.\n\nLocal: Release solution build 0 warnings / 0 errors; TestKit.Xunit tests\nnet10.0 420/420 passed (budget test measured), net481 419 passed + 1 skipped.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T18:05:59-05:00",
          "tree_id": "0e4e4987d5e22d55aaae8765d2e1f6ff60482fe4",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/300fa9c9bfdffadb490c321d911a69d4f98c302e"
        },
        "date": 1797548934242,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 91954.09016927083,
            "unit": "ns",
            "range": "± 2943.754063234758"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 112053.98710123698,
            "unit": "ns",
            "range": "± 1336.4179477848604"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 8942332.9375,
            "unit": "ns",
            "range": "± 13022.128452197709"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 10959372.114583334,
            "unit": "ns",
            "range": "± 55479.06064122656"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 25691.07257080078,
            "unit": "ns",
            "range": "± 46.55034061544885"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 26133.87674967448,
            "unit": "ns",
            "range": "± 83.9811693724727"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 2515827.7799479165,
            "unit": "ns",
            "range": "± 14428.088998963893"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 2541625.4752604165,
            "unit": "ns",
            "range": "± 5423.958499606678"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 25416.571228027344,
            "unit": "ns",
            "range": "± 112.69124585861522"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 25247.610600789387,
            "unit": "ns",
            "range": "± 22.61515337439908"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 55629.96697998047,
            "unit": "ns",
            "range": "± 177.46739810584907"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2510967.6263020835,
            "unit": "ns",
            "range": "± 8943.746414379055"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2496370.6171875,
            "unit": "ns",
            "range": "± 3058.7444588209187"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 5343785.8125,
            "unit": "ns",
            "range": "± 28865.188083786423"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "75594f0bcae121107df22f66f186eb3b3b0c8be3",
          "message": "docs: say the version picker lists \"latest\" on /versions/latest/ (#1545)\n\nDOCFX-VERSION-PICKER.md said the \"latest\" alias is always filtered out\nof the dropdown and gave the script as ~160 lines. version-picker.js:104\nkeeps \"latest\" when the reader is on /versions/latest/, and the file is\n188 lines. State the exception and why it exists, drop the line count,\nand fix the two fallback descriptions that inherited the simplification.\n\nCloses #1473\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T21:25:00-05:00",
          "tree_id": "66a785e183464b92bad98a1bcfe6b8e5f0127a1c",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/75594f0bcae121107df22f66f186eb3b3b0c8be3"
        },
        "date": 1797561187502,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 89808.14296468098,
            "unit": "ns",
            "range": "± 678.2560563494877"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 112201.19368489583,
            "unit": "ns",
            "range": "± 988.3499364359735"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 8938266.791666666,
            "unit": "ns",
            "range": "± 20293.60559511015"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 11425775.140625,
            "unit": "ns",
            "range": "± 38412.56680805706"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 26978.25439453125,
            "unit": "ns",
            "range": "± 115.06701531522836"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 25691.456115722656,
            "unit": "ns",
            "range": "± 92.87515388436472"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 2495063.27734375,
            "unit": "ns",
            "range": "± 5181.865805712148"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 2525392.15234375,
            "unit": "ns",
            "range": "± 10830.832711180386"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 25411.043095906574,
            "unit": "ns",
            "range": "± 95.54313873748195"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 25208.32521057129,
            "unit": "ns",
            "range": "± 130.98885648263914"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 54224.98163859049,
            "unit": "ns",
            "range": "± 204.23474172608132"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2488486.4817708335,
            "unit": "ns",
            "range": "± 3745.4599257697414"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2497251.7434895835,
            "unit": "ns",
            "range": "± 5558.952609175451"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 5298724.888020833,
            "unit": "ns",
            "range": "± 2064.433435578017"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f1fc1a4e8c2652cd783fcc24ff704a7307c8c2c6",
          "message": "fix: keep dotnet stderr out of the JSON third-party-notices and tfm-parity parse (#1565)\n\nthird-party-notices.ps1 captured nuget-license and dotnet msbuild output with 2>&1 and\nparsed it as JSON, so one stderr line on a successful exit made ConvertFrom-Json throw\nand failed the release pack job the script promises not to block. stderr now goes to a\ntemp file (as restack.ps1's Invoke-GhJson does), and a nuget-license result that still\ndoes not parse takes the documented warn-and-skip path (an error under -Strict).\ntfm-parity.ps1's Invoke-MsBuildEval had the same 2>&1 capture and gets the same fix.\n\nCloses #1487\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T22:39:13-05:00",
          "tree_id": "b5841bcbe55b3150c1a9420540d710e349f5977d",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/f1fc1a4e8c2652cd783fcc24ff704a7307c8c2c6"
        },
        "date": 1797565333348,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 89227.16137695312,
            "unit": "ns",
            "range": "± 429.1103462504562"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 107847.77504475911,
            "unit": "ns",
            "range": "± 347.9543611543659"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 8498049.416666666,
            "unit": "ns",
            "range": "± 23247.37642078754"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 10844844.411458334,
            "unit": "ns",
            "range": "± 16838.886659840442"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 25742.19482421875,
            "unit": "ns",
            "range": "± 147.71736840857244"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 25540.521931966145,
            "unit": "ns",
            "range": "± 43.38970912605698"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 2518624.7916666665,
            "unit": "ns",
            "range": "± 25896.064943959376"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 2512242.78515625,
            "unit": "ns",
            "range": "± 29117.245096342358"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 24851.613891601562,
            "unit": "ns",
            "range": "± 135.96139073269973"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 24471.13902791341,
            "unit": "ns",
            "range": "± 51.76943418140256"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 55470.602030436195,
            "unit": "ns",
            "range": "± 364.2813079066381"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2486625.7903645835,
            "unit": "ns",
            "range": "± 3100.2552807382563"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2508354.18359375,
            "unit": "ns",
            "range": "± 20586.262749390764"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 5232322.552083333,
            "unit": "ns",
            "range": "± 19386.2217797165"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fc04cc89cf99c0c54fa87ad2d975ec46a72a07a4",
          "message": "fix: cover the progress-timer-vs-Dispose race with Coyote and close it in the doubles (#1527)\n\n* test: prove a Coyote schedule lands inside the enumeration\n\nCloses #1459\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix: cover the progress-timer-vs-Dispose race with Coyote and close it in the doubles\n\nCloses #1458\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(concurrency): run every line of the Coyote tests in a plain dotnet test\n\nThe mid-stream assertion sat in an if (rewritten) block and the counter\nincrement in an if, so neither ran in the un-rewritten CI sweep and the\nassembly fell to 94% line coverage. The assertion is now !rewritten || count > 0\nand the counter adds 0 or 1 without branching. Also reword the comment that\nended in a semicolon so Sonar no longer reads it as commented-out code (S125,\nalert #2964).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(concurrency): cover every line of the tick-racing-dispose scenario\n\nThe progress callback only wrote its flag when a tick reached it after\nDispose, so that line never ran on a green build; it now adds 0 or 1 to a\ncounter that must stay 0. RaisableTimer.Start was never called because\nFaultyExtractor returns an injected timer as is; the scenario now starts it up\nfront, as the base CreateProgressTimer would. Together these bring the\nconcurrency test assembly back to 100% line coverage in a plain dotnet test.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix: lock the progress-timer wiring against Dispose and set the sink before subscribing\n\nCoyote still found ticks reaching the progress callback after Dispose\n(CI runs 49757421719, 49777632740, 50226270553), and locally a\nNullReferenceException in the tick handler:\n\n- The _progressTimerWired check in CreateProgressTimer and the flag Dispose\n  sets were a check-then-act race: a run could read the flag, Dispose could\n  run to the end with nothing to unsubscribe, and the run then subscribed\n  the handler. Both now take one lock.\n- #1512 subscribes the handler before assigning _currentProgress, so a tick\n  from an injected timer that is already running could read a null sink.\n  The sink is now set first.\n\nLocal: Progress_timer_tick_racing_Dispose_is_race_safe failed about 1 run\nin 8 before (500 Coyote iterations each); 40/40 after.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: run every line of the #1458 test helpers so the 100% test-coverage gate passes\n\nStage 1's gate (run 50324095876) had TickAfterDisposeTests at 93.5% and\nConcurrencyTests at 99.3%. Since #1512 the doubles wrap an injected timer\nin NonOwningProgressTimer, so the base never disposes or starts it, and a\nrun created before Dispose no longer throws when enumerated:\n\n- StickyTimer and RaisableTimer are disposed by the test (using var), and\n  StickyTimer is started up front as the Concurrency scenario does.\n- The never-taken catch (ObjectDisposedException) around MoveNextAsync is\n  dropped.\n\nLocal net10.0 coverage: both test assemblies 100% line coverage.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: dispose the Coyote scenario's timer after its tasks finish, not with using\n\n`using var timer` disposed a variable the tick lambda captures, which\nInspectCode reports as AccessToDisposedClosure (code-scanning alert 3026).\nDisposing explicitly after Task.WhenAll keeps RaisableTimer.Dispose covered\nwithout the finding.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-18T18:23:48-05:00",
          "tree_id": "39d0c3b5e0ee3bc9f7d4afa5e9bb58902fe65516",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/fc04cc89cf99c0c54fa87ad2d975ec46a72a07a4"
        },
        "date": 1797636400335,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 114094.83433024089,
            "unit": "ns",
            "range": "± 3234.8846673143175"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 132928.79028320312,
            "unit": "ns",
            "range": "± 246.43440796058528"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 11257221.822916666,
            "unit": "ns",
            "range": "± 140453.42178986606"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 13331633.166666666,
            "unit": "ns",
            "range": "± 106103.62931292728"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 35502.4472249349,
            "unit": "ns",
            "range": "± 693.1118232029058"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 35956.120096842445,
            "unit": "ns",
            "range": "± 96.9321818946327"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3483076.6490885415,
            "unit": "ns",
            "range": "± 89940.07282213485"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3543908.4153645835,
            "unit": "ns",
            "range": "± 9746.1361373118"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 30220.33233642578,
            "unit": "ns",
            "range": "± 618.1903403411713"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 30057.348958333332,
            "unit": "ns",
            "range": "± 401.5923332891287"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 75425.08276367188,
            "unit": "ns",
            "range": "± 1395.8359190480803"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2928332.5149739585,
            "unit": "ns",
            "range": "± 78420.82936220818"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2963503.5149739585,
            "unit": "ns",
            "range": "± 44842.16653123403"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 7666439.591145833,
            "unit": "ns",
            "range": "± 164789.70350952743"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "988b9b2d74b6909adda4fbcb2e57164df441bb74",
          "message": "ci: file one fuzz issue per kind of failure and comment on it while it is open (#1566)\n\nThe File issue step ran on failure() and always filed 'Fuzz sweep falsified a property',\neven when checkout or .NET setup broke before any property ran, and it opened a new issue\non every failing week. It now titles a failure of the sweep step 'Fuzz sweep failed' and\nan earlier failure 'Fuzz sweep could not run', and comments on an open issue with the same\ntitle prefix instead of opening another.\n\nCloses #1488\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-19T18:33:43-05:00",
          "tree_id": "ff27042cd6e2df10e5e0a0b793360aa8a48ddb0c",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/988b9b2d74b6909adda4fbcb2e57164df441bb74"
        },
        "date": 1797723433101,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 119679.58443196614,
            "unit": "ns",
            "range": "± 762.768269704561"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 137852.62573242188,
            "unit": "ns",
            "range": "± 894.5586175912621"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 11925983.1875,
            "unit": "ns",
            "range": "± 91027.53821556251"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 13427785.5,
            "unit": "ns",
            "range": "± 26531.66814714382"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 30940.99873860677,
            "unit": "ns",
            "range": "± 116.74172897657168"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 33800.69024658203,
            "unit": "ns",
            "range": "± 868.2353347162426"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 3144111.27734375,
            "unit": "ns",
            "range": "± 24745.89763050399"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 3271167.6809895835,
            "unit": "ns",
            "range": "± 11134.016493003977"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 29682.000600179035,
            "unit": "ns",
            "range": "± 180.9538016612298"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 29469.714813232422,
            "unit": "ns",
            "range": "± 116.51560308043578"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 72183.17525227864,
            "unit": "ns",
            "range": "± 115.30384098414856"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2878147.5182291665,
            "unit": "ns",
            "range": "± 25568.601603022846"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2954643.94140625,
            "unit": "ns",
            "range": "± 17520.668437328495"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6417662.372395833,
            "unit": "ns",
            "range": "± 48903.53041942351"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f1a5faa683ad3de5fc1f68292d32f4bf1f349460",
          "message": "docs(release): describe the tag-push, draft-then-publish release flow (#1602)\n\nrelease.yaml now runs on `push: tags: ['v*']`, attaches the assets to a\ndraft release and publishes it last (the protected-only workflow PR).\nUpdate the docs that still said to click \"Publish release\" or that it\nruns on `release: published`:\n- RELEASE-WORKFLOW-SETUP.md: CLI and UI-draft-first flows, never click\n  Publish release, the Immutable releases setting, re-push-the-tag\n  recovery, a troubleshooting entry for the guard steps, the renamed\n  attach job, and the architecture diagram's entry point;\n- DOCFX-VERSION-PICKER.md and the Abstractions package README: trigger\n  wording;\n- both READMEs: drop `event=release` from the release badge, since runs\n  are now `push` events (matches ETL-Transformers#919).\n\nRefs #1033\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-19T21:42:34-05:00",
          "tree_id": "01b34001ca37b1efe8fbbc8ec4dc7e16dd628326",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/f1a5faa683ad3de5fc1f68292d32f4bf1f349460"
        },
        "date": 1797734715255,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 144529.91475423178,
            "unit": "ns",
            "range": "± 1088.9129242544104"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 170932.0008138021,
            "unit": "ns",
            "range": "± 820.8877653296296"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 14355339.598958334,
            "unit": "ns",
            "range": "± 34904.55322135433"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 17048199.020833332,
            "unit": "ns",
            "range": "± 71544.33445167505"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 44485.56907145182,
            "unit": "ns",
            "range": "± 84.63182669464717"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 47130.151346842445,
            "unit": "ns",
            "range": "± 251.82591908124735"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 4445611.138020833,
            "unit": "ns",
            "range": "± 3954.909171100657"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 4627952.959635417,
            "unit": "ns",
            "range": "± 8721.345987242046"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 40145.86883544922,
            "unit": "ns",
            "range": "± 68.50905263246283"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 37652.81382242838,
            "unit": "ns",
            "range": "± 76.91413720066589"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 100424.37027994792,
            "unit": "ns",
            "range": "± 665.8042594585197"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 3715376.4733072915,
            "unit": "ns",
            "range": "± 2845.2301897521766"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 3747441.970703125,
            "unit": "ns",
            "range": "± 1048.9370535337193"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 9857323.572916666,
            "unit": "ns",
            "range": "± 17210.877063190623"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5faf6f9202bdb735b703bbbd464b21029a4a320a",
          "message": "release: assemble the 0.30.0 changelog and ship the TestKit.Xunit API (#1604)\n\nchangelog.ps1 assemble -Version 0.30.0 turned the 35 unreleased fragments\ninto the [0.30.0] - 2026-12-20 section and deleted them. The 14 new\nTestKit.Xunit members move from PublicAPI.Unshipped.txt to Shipped.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-20T22:41:56-05:00",
          "tree_id": "6ac0305a16411cef71c4ac010c9eb6d8cdbdbf86",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/5faf6f9202bdb735b703bbbd464b21029a4a320a"
        },
        "date": 1797824673810,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 90696.62243652344,
            "unit": "ns",
            "range": "± 182.37716519049826"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 115285.697265625,
            "unit": "ns",
            "range": "± 2086.7363198747726"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 9053375.96875,
            "unit": "ns",
            "range": "± 29464.368635972078"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 11986532.359375,
            "unit": "ns",
            "range": "± 40866.19527522058"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 27218.334147135418,
            "unit": "ns",
            "range": "± 139.14573417268048"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 29070.395060221355,
            "unit": "ns",
            "range": "± 779.9958994422769"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 2654657.4934895835,
            "unit": "ns",
            "range": "± 91236.31902466381"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 2682068.2838541665,
            "unit": "ns",
            "range": "± 71296.99474569575"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 21267.301696777344,
            "unit": "ns",
            "range": "± 512.5669834146648"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 20043.99395751953,
            "unit": "ns",
            "range": "± 177.924011884717"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 59250.986755371094,
            "unit": "ns",
            "range": "± 359.0334607182521"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 1979365.5963541667,
            "unit": "ns",
            "range": "± 19176.29390860586"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2074852.5,
            "unit": "ns",
            "range": "± 49638.92796519111"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 5764301.15625,
            "unit": "ns",
            "range": "± 8563.407075346713"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "781addf328f525a77377b9aa5bb6c143f9af51aa",
          "message": "chore(pack): advance PackageValidation baseline to 0.30.0 (#1606)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-21T12:09:06-05:00",
          "tree_id": "4d0eacb85d1c5199ce01bd331f01c31492a70465",
          "url": "https://github.com/Chris-Wolfgang/ETL-Abstractions/commit/781addf328f525a77377b9aa5bb6c143f9af51aa"
        },
        "date": 1797873097438,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 1000)",
            "value": 90714.83221435547,
            "unit": "ns",
            "range": "± 712.6599775441831"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 1000)",
            "value": 114242.16564941406,
            "unit": "ns",
            "range": "± 697.2484263960653"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_without_progress(RecordCount: 100000)",
            "value": 8860574.713541666,
            "unit": "ns",
            "range": "± 73707.02044538305"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.EtlPipelineBenchmarks.EtlPipeline_with_progress(RecordCount: 100000)",
            "value": 11501285.828125,
            "unit": "ns",
            "range": "± 218303.17364130323"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 1000)",
            "value": 28588.09395345052,
            "unit": "ns",
            "range": "± 147.06060787532627"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 1000)",
            "value": 29648.02837117513,
            "unit": "ns",
            "range": "± 246.78281332349613"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_NoProgress(RecordCount: 100000)",
            "value": 2709841.8580729165,
            "unit": "ns",
            "range": "± 5001.353898529272"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.ExtractorBenchmarks.Extract_WithProgress(RecordCount: 100000)",
            "value": 2759704.3841145835,
            "unit": "ns",
            "range": "± 45289.41916641428"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 1000)",
            "value": 27438.68814086914,
            "unit": "ns",
            "range": "± 220.84746125204023"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 1000)",
            "value": 21589.29315185547,
            "unit": "ns",
            "range": "± 218.7870460746825"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 1000)",
            "value": 62289.85030110677,
            "unit": "ns",
            "range": "± 600.3026031898897"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.FluentPipeline(RecordCount: 100000)",
            "value": 2107628.1028645835,
            "unit": "ns",
            "range": "± 17233.792256511875"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.ManualComposition(RecordCount: 100000)",
            "value": 2103559.9375,
            "unit": "ns",
            "range": "± 3918.329086143261"
          },
          {
            "name": "Wolfgang.Etl.Abstractions.Benchmarks.PipelineBenchmarks.BaseClassComposition(RecordCount: 100000)",
            "value": 6063087.828125,
            "unit": "ns",
            "range": "± 40931.535230089445"
          }
        ]
      }
    ]
  }
}