---
"@preforms/ts": minor
---

`fromJsonSchema()` takes a second argument, `{ fields }`, to add settings a schema cannot say to a generated field, keyed by dotted path: a label, a hint, or a cross-field `validate` trigger. A key that matches no field is reported in `warnings`.

`FormSchemaConfig.fields` is now typed `FormElement[]` (it was `FormField[]`, which rejected groups, arrays and buttons). `ValueControlFieldConfig` and `CaptchaFieldConfig` no longer require a `component`.
