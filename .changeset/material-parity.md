---
"@preforms/angular": minor
---

The Material renderer now draws `Phone`, `Money`, `Otp`, `Rating` and `OutputField`, so a form using them no longer fails under `provideMaterialForms()` with "Unknown field type". `MATERIAL_FORM_ELEMENTS` also lists the radio, checkbox group, fieldset and number components it left out. The Material select, radio, checkbox group, checkbox and toggle now honour `[readonly]` (they are `inert`, `aria-readonly`), as do the datepicker and autocomplete. The logic of these fields lives in shared bases in `@preforms/angular/core` (`PhoneFieldBase`, `MoneyFieldBase`, `OtpFieldBase`, `RatingFieldBase`, `OutputFieldBase`); the native components extend them with no change in behaviour.
