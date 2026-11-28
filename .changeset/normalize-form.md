---
"@preforms/ts": minor
"@preforms/angular": minor
---

Add `normalizeForm(json)`, which fills in what the class constructors would for a form written as plain JSON: `kind`, `className`, `id`, `name`, `label`, `autocomplete` (email and tel inputs), `{ value, label }` for string and number options, and the checkboxes of a `checkbox-group` given only `options`.

`<preforms>` now runs it on `fields` and `schema`, so server-built or model-written JSON renders like a class-built form with no extra step. Plain field objects are copied rather than used as they are; fields built from classes are passed through unchanged.
