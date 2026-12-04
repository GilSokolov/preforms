---
"@preforms/ts": minor
"@preforms/angular": minor
---

`OutputField.calculation` also takes a function, for forms built in the app: `calculation: (v) => v.price * v.qty`. It runs as the app's own code, outside the expression sandbox, and receives the whole form value. Strings work as before and remain the form to use in JSON. The new `OutputCalculation` type names both.
