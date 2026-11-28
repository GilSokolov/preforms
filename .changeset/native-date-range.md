---
"@preforms/ts": patch
"@preforms/angular": minor
---

Add a native `date-range` field component. It is a fieldset labelled with the field's label, with the two child date inputs side by side (stacked when narrow), and the hint under it. The end-after-start message shows on the end date. `NATIVE_FORM_ELEMENTS` and `provideNativeForms()` include it.

Type fix in `@preforms/ts`: `DateRangeValue` is now `{ start?: string; end?: string }`. The fields hold `"YYYY-MM-DD"` strings, as a date input gives, and the type said `Date`. Code that passed `Date` objects as the initial value should pass strings.
