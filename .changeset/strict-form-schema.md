---
"@preforms/ts": minor
---

Add a strict JSON Schema for structured output, at `@preforms/ts/form.strict.schema.json`: closed objects, one definition per built-in component and one trigger shape per action. The new `@preforms/ts/json-schema` entry exports it as `FORM_JSON_SCHEMA` with the matching `Form`, `FormElementJson` and `FormTriggerJson` types. It leaves out custom components, `external` fields and the open maps `data`, `style`, `meta` and `errors`.
