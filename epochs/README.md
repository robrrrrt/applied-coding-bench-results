# Runtime epochs

A runtime epoch is a set of oMLX builds whose results these campaigns treat as one runtime. Epochs are a convention of this repository, not of ACB: ACB records which app version and build each sample ran on, and the campaign scripts turn that into the record's `series` label (`R1`, `R2`, `R3`).

[`epochs.json`](epochs.json) defines them. An app belongs to an epoch when its version and build are in that epoch's `apps` list.

| Epoch | oMLX builds | Base | Local changes |
|---|---|---|---|
| **R3** (current) | 0.8.9 (build 4515), the official release | upstream tag `v0.8.9` (`7053ba8e`), 2026-12-23 | None |
| R2 | 0.8.6rc2+upstream.ac1c1889 (build 4264); the same with `.pr6181` (build 4267) | upstream `ac1c1889`, 2026-12-14 | [Version string](R2.patch); build 4267 adds [jundot/omlx#6181](https://github.com/jundot/omlx/pull/6181) |
| R1 | 0.8.5 (build 4088) | upstream `4586239d` | [Four patches](R1.patch) |

Build 4267 is in R2 because #6181 acts only when a model has constrained tool calls turned on. In the R2 campaign that is Flint only, and all current Flint results come from build 4267.

R3 also differs from R2 in the GPU memory limit: R2 ran with `iogpu.wired_limit_mb` raised to 45219, R3 with the macOS default.

## Comparing results

- Compare rows within an epoch.
- Rows from different epochs are not directly comparable until a bridge says so: the same models run on both runtimes, with their answers or pass rates compared. No R1 to R2 or R2 to R3 bridge has been finished.
- Older results stay published under their own epoch. A model run again in a new epoch gets a new row.
- Start a new epoch when a runtime change could alter the answers or the speed of the models being measured.
