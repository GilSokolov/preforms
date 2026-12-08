# Form-writing evals

`corpus.json` holds 30 prompts of the kind people give a model ("a signup form with a confirm
password") and, for each, what a correct form must do. It is the input to the eval harness
(AIEVAL-2); today it is only checked for shape by
`packages/ts/src/cli/eval-corpus.spec.ts`.

Each entry:

| Field | Meaning |
|---|---|
| `id` | Unique, kebab-case |
| `prompt` | What the user asks for, in plain words |
| `expect.fields` | Fields the form must have: `key` (the model may choose the exact key, so the harness matches loosely), and optionally the `component` it must use and `required`/`multiple` |
| `expect.triggers` | `{ on, do }` pairs that must appear somewhere in the form |
| `expect.accepts` | Value sets a submit must accept (checked with the MCP `submit_form` rules) |
| `expect.rejects` | Value sets a submit must reject, with the `path` that must carry the error |

A form passes when it is valid (`validateForm` with `json: true`), renders, accepts every
`accepts` set, rejects every `rejects` set at its path, and has each listed trigger. Keep
the checks about behaviour, not wording, so a different but correct form still passes.
