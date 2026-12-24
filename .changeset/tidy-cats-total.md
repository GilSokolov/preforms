---
"@preforms/ts": minor
"@preforms/angular": minor
"@preforms/mcp": patch
---

A `list` can now be a summary card: rows with a `label`, `value`, `icon` and `prominent` total (`new ListItem({...})` or the plain object), groups of rows (a nested `new List({...})`, or `{ label, options }` in JSON), and a `subtitle`. A list of strings looks as before.
