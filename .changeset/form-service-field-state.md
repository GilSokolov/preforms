---
"@preforms/angular": minor
---

Added `FormService.fieldState(idOrName)`: a copy of one field's current state (`value`, `errors`, `valid`, `pending`, `touched`, `dirty`, `disabled`), found by `id` or `name`, or `undefined` when none matches. It hands out no control, so reading cannot rewire the form. It is a snapshot; use `@FormFieldEvent` to follow changes. The `FieldState` type is exported.
