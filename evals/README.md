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

## Track it

`scores.json` records runs: a `label` (a model id, or `reference` for `evals/forms`), the
package `release`, the `date` and `passed/scored`.

```sh
pnpm eval --label claude-sonnet-5-5 --gen "node my-gen.js" --record   # add a run
pnpm eval --check                                                   # compare with the latest "reference" run
pnpm eval --label claude-sonnet-5-5 --gen "node my-gen.js" --check --margin 3
```

`--check` fails when the pass rate fell more than the margin (5 points by default) below the
latest run with the same label, or when fewer prompts were scored. CI runs
`pnpm eval --check` on the reference forms, so a change to the validator, the submit rules
or a reference form that breaks one of them fails the build. Run `--record` when a release
changes the score on purpose.

## From a failed eval to a rule

A form that fails the eval is a finding. Turn it into something that stops the next one:

1. **Find the cause.** Run `pnpm eval --only <id>` and read the problems. Decide which it is:
   - *The form was wrong in a way `validateForm` could have caught* (a trigger aimed at a
     missing id, a function in JSON, an unknown `{placeholder}`): add a rule.
   - *The form was wrong because the model was never told* (a setting it invented, a
     component name it guessed, the wrong shape for `pattern`): fix the docs.
   - *The check was wrong* (the prompt allows more than the entry accepts): fix the entry.
2. **A new `validateForm` rule.** Add the code to `FormIssueCode` and the check to
   `packages/ts/src/schema/validate-form.ts`, with a path, a message and a `fix` the model can
   act on. Add a spec that uses the failing form's shape, and run the repair loop on it
   ([docs/repair-loop.md](../docs/repair-loop.md)) to see the fix lands.
3. **A docs fix.** Put the missing fact where a model reads first: `packages/ts/CHEATSHEET.md`,
   then `docs/field-examples.md` and the agent skill in `agent-skills/` if it is a workflow
   step. `llms-full.txt` is built from them.
4. **Keep the form.** Save the failing form as `evals/forms/<id>.json` once it is fixed, so
   it stays a reference that must keep passing, and `--record` the new score.
