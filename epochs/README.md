# Runtime epochs

A runtime epoch is a set of oMLX builds whose results these campaigns treat as one runtime. Epochs are a convention of this repository, not of ACB: ACB records which app version and build each sample ran on, and the campaign scripts turn that into the record's `series` label (`R1`, `R2`).

[`epochs.json`](epochs.json) defines them. An app belongs to an epoch when its version and build are in that epoch's `apps` list.

| Epoch | oMLX builds | Base | Local changes |
|---|---|---|---|
| **R2** (current) | 0.8.6rc2+upstream.ac1c1889 (build 4264); the same with `.pr6181` (build 4267) | upstream `ac1c1889`, 2026-12-14 | [Version string](R2.patch); build 4267 adds [jundot/omlx#6181](https://github.com/jundot/omlx/pull/6181) |
| R1 | 0.8.5 (build 4088) | upstream `4586239d` | [Four patches](R1.patch) |

Build 4267 is in R2 because #6181 acts only when a model has constrained tool calls turned on. In this campaign that is Flint only, and all current Flint results come from build 4267.

## Comparing results

- Compare rows within an epoch.
- Rows from different epochs are not directly comparable until a bridge says so: the same models run on both runtimes, with their answers or pass rates compared. No R1 to R2 bridge has been finished.
- Older results stay published under their own epoch. A model run again in a new epoch gets a new row.
- Start a new epoch when a runtime change could alter the answers or the speed of the models being measured.
