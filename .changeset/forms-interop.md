---
"@preforms/angular": minor
---

Use `<preforms>` as a control inside an existing form: `<preforms formControlName="address" [fields]="fields" />`.

- `PreformsControlValueAccessor`, in the new `@preforms/angular/forms-interop` entry point, works with `formControlName`, `formControl` and `ngModel`. The control's value is the sub-form's value; it is invalid while the sub-form is invalid or pending; `disable()` disables every field; leaving the sub-form marks it touched.
- New `embedded` input on `<preforms>`: draws a `<div role="group">` instead of a `<form>`, since a nested form is invalid HTML. Inner submit buttons only show errors and the outer form submits; inner reset buttons reset the sub-form. The directive turns it on for you.
