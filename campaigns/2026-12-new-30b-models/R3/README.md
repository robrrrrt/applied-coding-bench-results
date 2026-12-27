# R3 runs, in progress

Results so far for the [new 30B models campaign](../campaign.json), on [runtime epoch R3](../../../epochs/README.md) (the official oMLX 0.8.9 release), as of December 27, 2026.

| Build | Pass 1 | Pass 2 |
|---|---|---|
| Cascade 3 30B-A3B oQ5e (Metal) | 20 of 76 run: 18 passed | not started |
| Muse Glimmer 1.5 30B oQ5e (Metal), text only | not built yet | |

Fixtures a build has not reached yet show as "Not run" in [RESULTS.md](../../../RESULTS.md).

- One Cascade sample (F001, pass 1) was lost to a dropped connection between the host and the test guest before the model finished. It carries no model evidence and will be run again.
- These rows are on R3. The 2026-12 oQh builds campaign is on R2, so rows from the two are not directly comparable (see [epochs](../../../epochs/README.md)).
- Passes are not seeded, so one pass is one sample, not a stable rate.

Each folder under `runs/` holds the `fixture-results.json` exported by ACB from one results folder. Display labels come from each build's `label` in [campaign.json](../campaign.json).

Per-sample files are under each run's `samples/<fixture>/<pass>/`: the agent transcript, the request log, the result and grader output, and the submitted patch. See the [repository README](../../../../README.md#per-sample-files).
