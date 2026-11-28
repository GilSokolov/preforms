---
"@preforms/angular": minor
---

`<preforms [schema]>` now applies the schema's form settings, which it used to ignore: `action`, `method`, `target`, `enctype`, `autocomplete`, `name` and `rel` go on the `<form>`, and `title` is its accessible name. The `submitted` event also carries `enctype` and `target`, and `action`, `method`, `enctype` and `target` fall back to the form's when the button sets none. Submitting still does not navigate, except that a valid `method: "dialog"` form closes its dialog.

Check a schema that already sets these, since they now take effect.
