# Applied Coding Bench results

Results from [Applied Coding Bench](https://github.com/robrrrrt/applied-coding-bench) (ACB), kept apart from the harness so that results and the details of what was measured never mix with the benchmark code, fixtures or grading.

ACB is the harness: fixtures, grading and profiles. It names no models, pins no runtime and ships no results. This repository holds:

- **Campaigns**: each is a set of models run through the same fixtures to answer stated questions. A campaign records its hypotheses, fixture set, runtime epoch, profiles, and each model build's metadata.
- **Runtime epochs**: which oMLX builds count as the same runtime, and when results may be compared across them. See [`epochs/`](epochs/README.md).
- **Results**: the sample records each campaign produced.
- **The comparison site**: the page files in [`web/`](web) (HTML, scripts, styles; edit them here), plus `data.json` and the tables in [`RESULTS.md`](RESULTS.md), which the ACB commit named in [`ACB_REF`](ACB_REF) generates from these results. Pages rebuilds the site on every push to `main`; a page edit needs no ACB change.

## Layout

```
epochs/                         runtime epoch definitions (epochs.json), their rules and patches
campaigns/<campaign-id>/
  campaign.json                 hypotheses, fixture set, runtime epoch(s), profiles, builds
  <epoch>/runs/<run>/           fixture-results.json (exported by ACB) and a README for one run
                                (cloud rows have no runtime epoch: the folder names the API instead)
```

Rebuild the tables and site with the pinned harness:

```sh
git -C ../applied-coding-bench checkout "$(cat ACB_REF)"
python3.12 ../applied-coding-bench/tools/public_site.py --results . --out site
cp epochs/epochs.json site/
```

Import a run: `python3.12 ../applied-coding-bench/tools/public_site.py --results . --import-results <matrix.json> --into campaigns/<id>/<epoch>/runs/<run>`. Then set each record's `series` to its runtime epoch, so the tables keep epochs in separate rows.

Builds are described by what they are, read from the checkpoint, not from its name: model family, quantization format (for oQh: v1 or v2-trellis; `e` builds are plain affine), build backend (Metal, CUDA, or Metal with CUDA trellis search), builder commit and Hugging Face revision. Rows that differ in any of these are separate rows.

Every record carries hashes of the harness code (`controller_lock_sha256`), the environment and the fixture source it ran with, and its runtime epoch (`series`). The ACB repository was recreated on December 23, 2026, so ACB commits and tags from before then are no longer on GitHub.

## Per-sample files

Each run folder has `samples/<fixture>/<pass>/` with what one sample left behind, for analysis beyond the tables:

- `author/transcript.jsonl`: the agent session (model messages, reasoning, tool calls and tool results), one JSON object per line. Progress-tick lines (`thinking_tokens`) are removed, and for cloud rows the agent's plan-usage notices (`rate_limit_event`); nothing else is edited.
- `author/inference.jsonl`: one line per model request (sampling settings, token counts, timings, status).
- `author/response-*.sse`: the raw stream of a reply that never finished (a timeout or a watchdog stop). Such a reply is not in the transcript. Finished replies' streams are not kept.
- `author/submission.patch`, `author/attempt.json`, `result.json`, `policy.json`, and `grade-<platform>/` (grader result and output).
- For the response fixtures: the `request-*.json` and `raw-*.json` files.

`/Users/admin` and `/home/admin` in these files are the test guests' accounts. Every file is scanned for host paths, names, keys and addresses before it is added. Pushes that only add these files do not rebuild the site.

## License

Results and campaign data: [CC BY 4.0](LICENSE). The page files in [`web/`](web) started as ACB's site and stay [AGPL-3.0](web/LICENSE), like ACB; nothing else here is ACB code.
