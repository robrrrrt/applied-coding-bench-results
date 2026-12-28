# R3 runs, in progress

Results so far for the [new 30B models campaign](../campaign.json), on [runtime epoch R3](../../../epochs/README.md) (the official oMLX 0.8.9 release), as of December 28, 2026.

| Build | Sampling | Pass 1 | Pass 2 |
|---|---|---|---|
| Cascade 3 30B-A3B oQ5e (Metal) | 1.0 / 0.95 / top-k off (NVIDIA model card) | 70 of 76 passed | 68 of 76 passed |
| Cascade 3 30B-A3B oQ5e (Metal), first run | fixed 0.6 / 0.95 / top-k 20 | stopped after 21 of 76: 18 passed | not run |
| Muse Glimmer 1.5 30B oQ3.5e (Metal), text only, with drafter | 1.0 / 0.95 / top-k 64 (`generation_config.json`) | running since December 28: 11 of 11 passed so far | not started |

From December 27, 2026 each model runs at the sampling its publisher recommends, declared in the run's configuration and recorded in every sample's policy. The first Cascade run used the fixed sampling ACB applied to every model until then; it was stopped and the model restarted from scratch. Its samples stay here as `runs/cascade3-oq5e-fixed-sampling`. Two of its three non-passes ended in a repetition loop in the model's reasoning.

The Cascade run at recommended sampling is complete (December 27, 2026). Six fixtures failed in both passes: F101, F103, F104 and F108 (reasoning questions), F217 and F401 (patches that failed grader checks). In pass 2, F405 also failed and F012 ended in an agent error: the agent's own context compaction returned an empty summary. No sample was lost to timeouts or infrastructure.

The Muse Glimmer row is the oQ3.5e build (4.00 bits per weight) served with the publisher's draft model, `meta-models/Muse-Glimmer-1.5-30B-assistant`. oMLX 0.8.9 cannot attach that drafter to a text-only checkpoint, so this row ran on the 0.8.9 app with [jundot/omlx#7172](https://github.com/jundot/omlx/pull/7172) applied; it is still counted as R3. The drafter changes speed, and with sampling it changes which tokens are drawn. An earlier oQ5e run without the drafter was stopped after 4 samples and is not published.

Fixtures a build has not reached yet show as "Not run" in [RESULTS.md](../../../RESULTS.md).

- In the first Cascade run one sample (F001, pass 1) was lost to a dropped connection between the host and the test guest before the model finished. It carries no model evidence.
- These rows are on R3. The 2026-12 oQh builds campaign is on R2, so rows from the two are not directly comparable (see [epochs](../../../epochs/README.md)).
- Passes are not seeded, so one pass is one sample, not a stable rate.

Each folder under `runs/` holds the `fixture-results.json` exported by ACB from one results folder. Display labels come from each build's `label` in [campaign.json](../campaign.json).

Per-sample files are under each run's `samples/<fixture>/<pass>/`: the agent transcript, the request log, the result and grader output, and the submitted patch. See the [repository README](../../../../README.md#per-sample-files).
