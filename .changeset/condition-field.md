---
"@preforms/ts": minor
---

A trigger condition `{ operator, value }` takes an optional `field` (a key or dotted path) to test another field instead of the value that fired the trigger, so a form written as JSON no longer needs a function for that. `value` is optional for `empty` and `notEmpty`.

`validateForm` gains the `json` option, which reports any function left in a form (`function-value`), and reports a condition `field` that matches no key (`unknown-condition-field`).
