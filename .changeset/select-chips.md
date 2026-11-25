---
"@preforms/ts": minor
"@preforms/angular": minor
---

Add `chips` to `SelectField`. With `multiple`, each chosen value shows as a removable chip (native and Material), with a "Remove X" label on each button. Readonly and disabled fields show the chips without remove buttons, and a value that matches no option still shows as itself. `chips` is a plain boolean, so it works in server-built forms.

Fix: the native `multiple` select did not highlight its initial value. Its options were declared outside the `<select>`, where the multiple accessor cannot find them, and were bound with `value` instead of `ngValue`. Single selects are unchanged.
