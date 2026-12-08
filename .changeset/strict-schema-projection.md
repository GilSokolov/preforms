---
"@preforms/ts": patch
---

The strict form schema now accepts an object `select` in a fetch `projection` (`{ "value": "id", "label": "name" }`), as the types and the cookbook already did. Before, a model held to `form.strict.schema.json` could not write a dependent select.
