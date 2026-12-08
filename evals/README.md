# Form-writing evals

`corpus.json` holds 30 prompts of the kind people give a model ("a signup form with a confirm
password") and, for each, what a correct form must do. It is the input to the eval harness
(AIEVAL-2), and `packages/ts/src/cli/eval-corpus.spec.ts` checks its shape.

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

## Run it

```sh
pnpm eval                          # score evals/forms/<id>.json for each entry that has one
pnpm eval --gen "node my-gen.js"   # run a command per prompt: entry JSON on stdin, form JSON on stdout
pnpm eval --only login --json      # one entry, scores as JSON
```

It prints one row per form (`valid`, `renders`, `fields`, `triggers`, `submit`, what failed)
and `score: passed/scored`; the exit code is 1 when any scored form fails. `renders` is a
static check (the form normalizes and every component is built in), not a browser render.
`evals/forms/` holds reference forms for five prompts, so the harness runs offline; add a
generator that calls a model to score one. The scoring is in `packages/mcp/src/eval.ts`.
