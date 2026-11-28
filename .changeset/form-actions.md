---
"@preforms/ts": minor
"@preforms/angular": minor
---

Add `form-actions`, a wrapper for a form's buttons (Save, Cancel, Filter, Clear). Use `new FormActions([...])`, or `component: 'form-actions'` in a form sent as data.

The group says what it is and the library draws it: at the inline end, wrapping, children in DOM order, with a gap of `var(--preforms-form-actions-gap, 20px)`. It has `role="group"` (and `aria-label` from `label`) and the class `form-actions`. Like `form-row` it is keyless: its buttons add nothing to the form value. `gap` and `position` are accepted on the config but ignored. `form-row` is unchanged. Put the primary action first; the first submit button is the one Enter triggers.
