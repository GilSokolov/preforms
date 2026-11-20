---
"@preforms/ts": minor
---

`autocomplete` is no longer derived from the field's key, and the semantic fields set valid tokens.

- Breaking: a field without `autocomplete` used to get its `name` or `key` as the attribute (`autocomplete="password"`, `"age"`, `"volume"`). Those are not tokens the HTML spec defines, and axe flags them. The attribute is now omitted unless you set it, and `FormField.autocomplete` is optional.
- `Email`, `Password` (`current-password`), `FirstName`, `MiddleName`, `LastName`, `FullName`, `Name`, `UserName`, `PhoneNumber`, `PostalCode`, `City`, `State` and `Street` default to the matching autofill token. Pass `autocomplete` to override, for example `new-password` on a sign-up form.
