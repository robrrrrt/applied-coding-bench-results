# R2 runs, in progress

Results so far for the [2026-12 oQh builds campaign](../campaign.json), on runtime epoch R2, as of December 19, 2026. The campaign is partway through. Qwen 4 oQ2h and oQ6e (CUDA-built) have pass 1 of all 76 active fixtures. Qwen 4 oQ3.5h (CUDA-built) and oQ2h (Metal-built) have 75 each; their last fixture was interrupted and will rerun. Flint oQ2h is in progress. Pass 1 of every active fixture for every local build comes first, then pass 2. Fixtures a build has not reached yet show as "Not run" in [RESULTS.md](../../../RESULTS.md).

Each folder under `runs/` holds the `fixture-results.json` exported by ACB from one results folder. A build can have two:

- `runs/<build>/`: the build's first results folder, which may already hold two passes of the fixtures it started with.
- `runs/<build>-x/`: fixtures the build reached after that, run one pass at a time.

The tables merge both into one row per build. Passes are not seeded, so one pass is one sample, not a stable rate.

Display labels come from each build's `label` in [campaign.json](../campaign.json), in one form: quantization, then format and build backend in parentheses, such as "oQ2h (v2-trellis CUDA-built)", "oQ2h (v1 Metal-built)" or "oQ6e (affine CUDA-built)".
