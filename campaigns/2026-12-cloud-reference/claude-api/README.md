# Claude API runs

Results for the [cloud reference campaign](../campaign.json), as of December 30, 2026. These rows have no [runtime epoch](../../../epochs/README.md): the models are served by the Claude API, not oMLX.

| Model | Settings | Pass 1 |
|---|---|---|
| Claude Opus 5.6 | adaptive thinking; effort high on coding fixtures, API default on response fixtures | 76 of 76 passed |
| Claude Haiku 5.5 | same | 71 of 76 passed; failed F009, F012, F201, F216; abstained F107 |

- Same fixtures, agent (Claude Code 2.1.332), disposable guests, 131,072-token context limit, deadlines and grading as the local rows.
- No temperature, top-p or thinking budget is sent: these models reject them.
- The pinned Claude Code predates Claude Opus 5.6 and logs it as an unrecognized model. The bench sets thinking mode and effort on each request.
- One pass. Passes are not seeded, so one pass is one sample, not a stable rate.
- A full score (Claude Opus 5.6) means these fixtures do not separate that model from the best local rows; read it as a ceiling reference.

Each folder under `runs/` holds the `fixture-results.json` exported by ACB from one results folder, and per-sample files under `samples/<fixture>/<pass>/`. See the [repository README](../../../README.md#per-sample-files). Lines and fields that describe the account's plan usage (rate-limit notices and headers) are removed from the per-sample files.
