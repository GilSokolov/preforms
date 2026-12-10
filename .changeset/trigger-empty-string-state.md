---
"@preforms/ts": patch
---

An `update` trigger with an empty string in its `state` (such as `{ value: "" }`) wrote the whole form's values into the property. It now writes the empty string.
