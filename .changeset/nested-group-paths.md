---
"@preforms/angular": minor
---

A dotted path now reaches a field inside a group in more places: `validation.compareTo` of a `validate` trigger, the `for` list of an `OutputField`, and the keys of `setErrors` (`{ "address.city": "No such city" }`). Conditions and URL placeholders already took paths.
