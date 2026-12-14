# Applied Coding Bench results

Results from [Applied Coding Bench](https://github.com/robrrrrt/applied-coding-bench) (ACB), kept apart from the harness so that results and the details of what was measured never mix with the benchmark code, fixtures or grading.

ACB is the harness: fixtures, grading, runtime epochs and profiles. It names no models and ships no results. This repository holds:

- **Campaigns**: each is a set of models run through the same fixtures to answer stated questions. A campaign records its hypotheses, fixture set, runtime epoch, profiles, and each model build's metadata.
- **Results**: the sample records each campaign produced, with the ACB commit that produced them.
- **The comparison site**, built from these results with a pinned ACB version (to come).

## Layout

```
campaigns/<campaign-id>/
  campaign.json                 hypotheses, fixture set, runtime epoch(s), profiles, builds
  <epoch>/<model-build>/        (to come) result records for one build under one epoch and profile
```

Builds are described by what they are, read from the checkpoint, not from its name: model family, quantization format (for oQh: v1 or v2-trellis; `e` builds are plain affine), build backend (Metal, CUDA, or Metal with CUDA trellis search), builder commit and Hugging Face revision. Rows that differ in any of these are separate rows.

Every record carries the ACB commit (`controller_sha256` and the environment lock) and its runtime epoch, so a result can be traced to the exact harness, fixtures and runtime that produced it.

## License

Results and campaign data: [CC BY 4.0](LICENSE). ACB itself is AGPL-3.0; nothing here is ACB code.
