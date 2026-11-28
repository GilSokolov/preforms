---
"@preforms/ts": minor
---

Ship a JSON Schema for the form definition, at `@preforms/ts/form.schema.json` (also `schema/form.schema.json` in the package).

It checks a form sent as data: the form properties, every field property, options, patterns, icons, aggregates and each trigger action's required properties. Unknown properties on a field are allowed so custom fields keep working. Give regular expressions as strings; a `RegExp` object does not survive `JSON.stringify`.
