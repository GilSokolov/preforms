---
"@preforms/angular": minor
"@preforms/ts": minor
---

Add `ValueControlField` and `provideValueControls()` so a component written to the Signal Forms control contract works as a Preforms field.

- `new ValueControlField({ key, control: "star-rating" })` in `@preforms/ts` (component `value-control`). The control is a registered name, so a form built on a server can use it.
- `provideValueControls({ "star-rating": StarRating })`, in the new `@preforms/angular/value-control` entry point, registers components by name. The form value is bound two-way to the component's `value` model, and `disabled`, `readonly`, `errors`, `invalid`, `touched`, `required` and `name` are filled in for each input the component declares.
- The contract is matched by shape; nothing imports the experimental `@angular/forms/signals`.
