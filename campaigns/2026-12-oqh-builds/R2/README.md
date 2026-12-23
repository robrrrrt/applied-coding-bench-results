# R2 runs, in progress

Results so far for the [2026-12 oQh builds campaign](../campaign.json), on [runtime epoch R2](../../../epochs/README.md), as of December 23, 2026. Every local build has pass 1 of all 76 active fixtures; pass 2 is partway through:

| Build | Pass 1 passed | Pass 2 passed |
|---|---|---|
| Qwen 4 oQ6e (CUDA) | 74/76 | 71/76 |
| Qwen 4 oQ5h (Metal) | 73/76 | 12/14 so far |
| Qwen 4 oQ2h (CUDA) | 71/76 | 70/76 |
| Qwen 4 oQ3.5h (CUDA) | 70/76 | 69/76 |
| Qwen 4 oQ2h (Metal) | 63/76 | 40/49 so far |
| Inkling 2 Mini NVFP4 | 63/76 | 10/14 so far |
| Flint oQ2h (CUDA) | 61/76 | 62/76 |
| Flint oQ3.5h (CUDA) | 61/76 | 62/76 |
| Inkling 2 Mini oQ2h (CUDA) | 60/76 | not started |
| Inkling 2 Mini oQ3.5h (CUDA) | 59/76 | not started |

Flint oQ6e and Inkling 2 Mini oQ6e are on hold. Fixtures a build has not reached yet show as "Not run" in [RESULTS.md](../../../RESULTS.md).

**Flint was rerun with constrained tool calls** ([jundot/omlx#6181](https://github.com/jundot/omlx/pull/6181)), and those runs replace the earlier ones. Without them, Flint oQ2h passed 48 of 76 in pass 1; that run is in this repository's history.

Each folder under `runs/` holds the `fixture-results.json` exported by ACB from one results folder. A build can have more than one:

- `runs/<build>/`: the build's first results folder, which may already hold two passes of the fixtures it started with.
- `runs/<build>-x/`: fixtures the build reached after that, run one pass at a time.
- `runs/<build>-6181/`: the Flint runs with constrained tool calls.

The tables merge them into one row per build. Passes are not seeded, so one pass is one sample, not a stable rate.

Display labels come from each build's `label` in [campaign.json](../campaign.json), in one form: quantization, then format and build backend in parentheses, such as "oQ2h (v2-trellis CUDA-built)", "oQ2h (v1 Metal-built)" or "oQ6e (affine CUDA-built)".
