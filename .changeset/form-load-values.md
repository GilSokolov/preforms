---
"@preforms/ts": minor
"@preforms/angular": minor
---

Add `mode: "values"` for `fetch` and `load`: plain data sets the values of the fields its keys name.
A form trigger (`schema.triggers`) on `init` without a `source` now runs once for the form; before,
it ran once for every field.
