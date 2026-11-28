---
"@preforms/ts": minor
"@preforms/angular": minor
---

Add a native `file` field component, and make the file field's value real files.

- `FileField` now renders with its own `file` component (`component: "file"`) instead of the generic input, which put the fake path (`C:\fakepath\cv.pdf`) in the form value. The value is a `File` (`null` when none is chosen), or a `File[]` when `multiple` is set (`[]` when none is chosen). Breaking: `FileFieldValue` replaces `File | FileList`, and a `FileList` is no longer a valid value.
- `accept` is now a validation rule as well as the picker's filter: a file that does not match it fails with the `accept` error.
- `getFormData` appends `File` values directly (`key`, or `key[]` for several), and the internal `FileList` bookkeeping is gone. `convertToNestedObject` keeps `File`, `Blob` and other class instances as values instead of dropping them.
- `provideNativeForms()` and `NATIVE_FORM_ELEMENTS` include `FileFieldComponent`. The Material renderer has no file component yet.
