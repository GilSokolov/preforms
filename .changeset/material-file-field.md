---
"@preforms/angular": minor
---

Add a Material `file` field component. It shows the chosen names in a read-only input with Browse and Clear buttons, over a hidden native file input, and gives the same value as the native one (a `File`, or a `File[]` when `multiple`). `MATERIAL_FORM_ELEMENTS` and `provideMaterialForms()` include it. The shared logic is in a new `FileFieldBase` exported from `@preforms/angular/core`, which the native component now extends.
