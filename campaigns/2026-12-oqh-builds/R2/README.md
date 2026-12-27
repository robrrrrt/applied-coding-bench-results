# R2 runs

Results for the [2026-12 oQh builds campaign](../campaign.json), on [runtime epoch R2](../../../epochs/README.md), complete as of December 26, 2026. Every build has two passes of all 76 active fixtures:

| Build | Pass 1 passed | Pass 2 passed |
|---|---|---|
| Qwen 4 oQ6e (CUDA) | 74/76 | 71/76 |
| Qwen 4 oQ5h (Metal) | 73/76 | 67/76 |
| Qwen 4 oQ2h (CUDA) | 71/76 | 70/76 |
| Qwen 4 oQ3.5h (CUDA) | 70/76 | 69/76 |
| Flint oQ6e (CUDA), 192/256 experts resident | 65/76 | 63/76 |
| Qwen 4 oQ2h (Metal) | 63/76 | 59/76 |
| Inkling 2 Mini NVFP4 | 63/76 | 59/76 |
| Inkling 2 Mini oQ6e (CUDA) | 63/76 | 64/76 |
| Flint oQ2h (CUDA) | 61/76 | 62/76 |
| Flint oQ3.5h (CUDA) | 61/76 | 62/76 |
| Inkling 2 Mini oQ2h (CUDA) | 60/76 | 60/76 |
| Inkling 2 Mini oQ3.5h (CUDA) | 59/76 | 61/76 |

**Flint oQ6e ran under different limits.** It does not fit a 48 GB Mac fully resident, so a quarter of its experts were served from SSD, which is much slower. It ran with the `offload-deadline` profile in [campaign.json](../campaign.json): a 4-hour coding deadline instead of 30 minutes, with the output-loop watchdog stopping runs. Its row is not directly comparable with the others.

**Flint was rerun with constrained tool calls** ([jundot/omlx#6181](https://github.com/jundot/omlx/pull/6181)), and those runs replace the earlier ones. Without them, Flint oQ2h passed 48 of 76 in pass 1; that run is in this repository's history.

Each folder under `runs/` holds the `fixture-results.json` exported by ACB from one results folder. A build can have more than one:

- `runs/<build>/`: the build's first results folder, which may already hold two passes of the fixtures it started with.
- `runs/<build>-x/`: fixtures the build reached after that, run one pass at a time.
- `runs/<build>-6181/`: the Flint runs with constrained tool calls.

Per-sample files are under each run's `samples/<fixture>/<pass>/`; see the [repository README](../../../../README.md#per-sample-files).

The tables merge them into one row per build. Passes are not seeded, so one pass is one sample, not a stable rate.

Display labels come from each build's `label` in [campaign.json](../campaign.json), in one form: quantization, then format and build backend in parentheses, such as "oQ2h (v2-trellis CUDA-built)", "oQ2h (v1 Metal-built)" or "oQ6e (affine CUDA-built)".
