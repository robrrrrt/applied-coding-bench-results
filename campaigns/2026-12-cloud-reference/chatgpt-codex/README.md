# Codex runs

Results for the [cloud reference campaign](../campaign.json), as of December 30, 2026. These rows have no [runtime epoch](../../../epochs/README.md): the model is served by its vendor, not oMLX.

| Model | Settings | Pass 1 |
|---|---|---|
| GPT-6.3-Astra | Codex CLI 0.180.0; effort high | 65 of 68 coding fixtures passed; failed F009, F012, F703; response fixtures not run |

- The agent is Codex CLI 0.180.0, not the Claude Code of the other rows, so this row differs from them in the agent as well as the model. Fixtures, disposable guests, deadlines and grading are the same.
- Coding fixtures only: the 8 response fixtures were not run, so the row is out of 68, not 76.
- Effort high is set on every request. No temperature, top-p or output-token cap is sent.
- Codex ran with its own sandbox and approvals off, as the guest is the sandbox; internet was off.
- One pass. Passes are not seeded, so one pass is one sample, not a stable rate.

Each folder under `runs/` holds the `fixture-results.json` exported by ACB from one results folder, and per-sample files under `samples/<fixture>/<pass>/`. See the [repository README](../../../README.md#per-sample-files). Fields that describe the account's plan usage (rate-limit headers) are removed from the per-sample files.
