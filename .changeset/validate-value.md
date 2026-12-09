---
"@preforms/ts": minor
"@preforms/mcp": patch
---

Add `validateValue(form, value)` to `@preforms/ts`: it checks a submitted value against the form definition that produced it (required, type, options, min, max, step, length, pattern, array size, unknown keys) and returns `{ valid, value, errors }` with a path for each error, so a server can trust or reject a payload. `submit_form` in `@preforms/mcp` now uses it and also checks `step`.
