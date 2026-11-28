---
"@preforms/ts": minor
---

Add `validateForm(form, options?)`, which checks a form definition (class-built or parsed JSON) and returns a list of `{ path, code, severity, message, fix }`, empty when there is nothing to report.

It finds mistakes the renderer otherwise ignores quietly: an unknown `component`, a keyed field with no `id`, duplicate ids and keys (per scope: the form, each group, each array row), a trigger `target` or `source` that no field has, a `{name}` placeholder in a trigger URL that matches no field key, a `fetch`, `validate_async` or `load` trigger that sets `target` (those change the field that owns the trigger and ignore it), and a choice field with no options and nothing to fill them. Pass `components` to allow your own field types. `BUILT_IN_COMPONENTS` lists the names the shipped renderers draw.
