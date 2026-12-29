# R3 runs, in progress

Results so far for the [new 30B models campaign](../campaign.json), on [runtime epoch R3](../../../epochs/README.md) (the official oMLX 0.8.9 release), as of December 29, 2026.

| Build | Sampling | Pass 1 | Pass 2 |
|---|---|---|---|
| Cascade 3 30B-A3B oQ5e (Metal) | 1.0 / 0.95 / top-k off (NVIDIA model card) | 70 of 76 passed | 68 of 76 passed |
| Muse Glimmer 1.5 30B oQ2h (trellis v2, CUDA-built), text only, with drafter | 1.0 / 0.95 / top-k 64 (`generation_config.json`) | 74 of 76 passed | 70 of 76 passed |
| Muse Glimmer 1.5 30B oQ5e (Metal), text only, with drafter | 1.0 / 0.95 / top-k 64 (`generation_config.json`) | 75 of 76 passed | 73 of 76 passed |
| Muse Glimmer 1.5 30B oQ3.5e (Metal), text only, with drafter | 1.0 / 0.95 / top-k 64 (`generation_config.json`) | not started | not started |

From December 27, 2026 each model runs at the sampling its publisher recommends, declared in the run's configuration and recorded in every sample's policy.

The Cascade run at recommended sampling is complete (December 27, 2026). Six fixtures failed in both passes: F101, F103, F104 and F108 (reasoning questions), F217 and F401 (patches that failed grader checks). In pass 2, F405 also failed and F012 ended in an agent error: the agent's own context compaction returned an empty summary. No sample was lost to timeouts or infrastructure.

The Muse Glimmer oQ2h row finished pass 1 on December 29, 2026: 74 of 76 passed. F108 (a reasoning question) and F222 (a patch that failed grader checks) failed; no sample was lost to timeouts or infrastructure. Sixteen fixtures already have a second pass (F222 failed again): they were run twice in a debug run on the same checkpoint, app, drafter and sampling before the full run, and those 32 samples were carried into this row. The checkpoint is [robrrrrt/Muse-Glimmer-1.5-30B-oQ2h](https://huggingface.co/robrrrrt/Muse-Glimmer-1.5-30B-oQ2h) (3.00 bits per weight), served with the publisher's draft model on the 0.8.9 app with [jundot/omlx#7172](https://github.com/jundot/omlx/pull/7172), [jundot/omlx#6999](https://github.com/jundot/omlx/pull/6999) and [jundot/omlx#7208](https://github.com/jundot/omlx/pull/7208) applied. 
The oQ2h row finished pass 2 on December 29, 2026: 70 of 76 passed. F101 and F108 (reasoning questions), F217, F222 and F302 (patches that failed grader checks) failed, and on F107 (a reasoning question) the model abstained. F222 failed in both passes and F108 in both; no sample was lost to timeouts or infrastructure. The row is complete.

The Muse Glimmer oQ5e row finished pass 1 on December 29, 2026: 75 of 76 passed. F302 (a patch that failed grader checks) failed; no sample was lost to timeouts or infrastructure. The checkpoint is [robrrrrt/Muse-Glimmer-1.5-30B-oQ5e](https://huggingface.co/robrrrrt/Muse-Glimmer-1.5-30B-oQ5e), rebuilt with #7208, served with the same draft model on the same patched app. Pass 2 finished the same day: 73 of 76 passed. F222 and F302 (patches that failed grader checks) failed, and on F107 (a reasoning question) the model abstained. F302 failed in both passes; no sample was lost to timeouts or infrastructure. The row is complete.

The Muse Glimmer oQ3.5e row has no results yet. A first run (18 of 18 passed when last published) was removed on December 28, 2026: the checkpoint it used had been built without calibration, because oMLX 0.8.9 skips the importance matrix and the refinement for a text-only build of this model ([jundot/omlx#7208](https://github.com/jundot/omlx/pull/7208)). The checkpoint was rebuilt with that fix and the row will be run again on it. It is the oQ3.5e build (4.00 bits per weight) served with the publisher's draft model, `meta-models/Muse-Glimmer-1.5-30B-assistant`. oMLX 0.8.9 cannot attach that drafter to a text-only checkpoint, so this row runs on the 0.8.9 app with [jundot/omlx#7172](https://github.com/jundot/omlx/pull/7172) applied; it is still counted as R3. The drafter changes speed, and with sampling it changes which tokens are drawn.

Fixtures a build has not reached yet show as "Not run" in [RESULTS.md](../../../RESULTS.md).

- These rows are on R3. The 2026-12 oQh builds campaign is on R2, so rows from the two are not directly comparable (see [epochs](../../../epochs/README.md)).
- Passes are not seeded, so one pass is one sample, not a stable rate.

Each folder under `runs/` holds the `fixture-results.json` exported by ACB from one results folder. Display labels come from each build's `label` in [campaign.json](../campaign.json).

Per-sample files are under each run's `samples/<fixture>/<pass>/`: the agent transcript, the request log, the result and grader output, and the submitted patch. See the [repository README](../../../../README.md#per-sample-files).
