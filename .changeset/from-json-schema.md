---
"@preforms/ts": minor
---

Add `fromJsonSchema()`, which builds form fields from a basic JSON Schema.

It returns `{ fields, warnings }`. It maps strings (with `format`, length limits and `pattern`), numbers and integers, booleans, enums, arrays of enum values, nested objects and arrays of objects, plus `required`, `title`, `description`, `default` and `readOnly`. Anything it cannot map, such as `$ref`, `allOf` or `anyOf`, is skipped and listed in `warnings` with its path.
