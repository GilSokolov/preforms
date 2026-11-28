---
"@preforms/angular": minor
---

**Breaking:** native text inputs, selects and textareas now fill their field (`width: 100%`) instead of keeping the browser's default width of about 160px, so a field is the same width alone and inside a `FormRow`. Set `--preforms-field-width` (default `100%`) on any ancestor to change it, for example `--preforms-field-width: 20rem`. Selects in a `FormRow` keep their `--preforms-row-select-width` cap.

A field with control icons draws its control and icons in one flex row, so the icons stay beside a full-width control instead of wrapping above and below it.
