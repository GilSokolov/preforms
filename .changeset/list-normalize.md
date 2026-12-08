---
"@preforms/ts": patch
---

Fix: `normalizeForm` turned the strings of a `list` field into `{ value, label }` objects, so a `list` written as JSON (`"options": ["One", "Two"]`) drew `[object Object]`. A list keeps its strings.
