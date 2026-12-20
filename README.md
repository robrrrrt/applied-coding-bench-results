# Applied Coding Bench results

Results from [Applied Coding Bench](https://github.com/robrrrrt/applied-coding-bench) (ACB), kept apart from the harness so that results and the details of what was measured never mix with the benchmark code, fixtures or grading.

ACB is the harness: fixtures, grading, runtime epochs and profiles. It names no models and ships no results. This repository holds:

- **Campaigns**: each is a set of models run through the same fixtures to answer stated questions. A campaign records its hypotheses, fixture set, runtime epoch, profiles, and each model build's metadata.
- **Results**: the sample records each campaign produced, with the ACB commit that produced them.
- **The comparison site**: the page files in [`web/`](web) (HTML, scripts, styles; edit them here), plus `data.json` and the tables in [`RESULTS.md`](RESULTS.md), which the ACB tag or commit named in [`ACB_REF`](ACB_REF) generates from these results. Pages rebuilds the site on every push to `main`; a page edit needs no ACB tag.

## Layout

```
campaigns/<campaign-id>/
  campaign.json                 hypotheses, fixture set, runtime epoch(s), profiles, builds
  <epoch>/runs/<run>/           fixture-results.json (exported by ACB) and a README for one run
```

Rebuild the tables and site with the pinned harness:

```sh
git -C ../applied-coding-bench checkout "$(cat ACB_REF)"
python3.12 ../applied-coding-bench/tools/public_site.py --results . --out site
```

Import a run: `python3.12 ../applied-coding-bench/tools/public_site.py --results . --import-results <matrix.json> --into campaigns/<id>/<epoch>/runs/<run>`.

Builds are described by what they are, read from the checkpoint, not from its name: model family, quantization format (for oQh: v1 or v2-trellis; `e` builds are plain affine), build backend (Metal, CUDA, or Metal with CUDA trellis search), builder commit and Hugging Face revision. Rows that differ in any of these are separate rows.

Every record carries the ACB commit (`controller_sha256` and the environment lock) and its runtime epoch, so a result can be traced to the exact harness, fixtures and runtime that produced it.

## License

Results and campaign data: [CC BY 4.0](LICENSE). The page files in [`web/`](web) started as ACB's site and stay [AGPL-3.0](web/LICENSE), like ACB; nothing else here is ACB code.
