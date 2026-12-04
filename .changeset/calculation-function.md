---
"@preforms/ts": minor
"@preforms/angular": minor
---

`OutputField.calculation` also takes a function, for forms built in the app: `calculation: (v) => v.price * v.qty`. It runs as the app's own code, outside the expression sandbox, and receives the whole form value. Strings work as before and remain the form to use in JSON. The new `OutputCalculation` type names both.

Inside a `FieldArray` row, an output can name the row's own fields directly: `calculation: "Number(price) * Number(qty)"` with `for: ["price", "qty"]`. A function gets `{ row, index }` as its second argument. The `items[$index].price` and `price[$index]` forms keep working.
