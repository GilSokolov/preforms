---
"@preforms/ts": minor
"@preforms/angular": patch
---

Make a form survive `JSON.stringify`: pattern rules now serialize as their regular expression source, and the renderer accepts them.

- `FormField.toJSON()` writes each `pattern` rule as a string (a `RegExp` used to become `{}`, losing the rule). Flags are not kept.
- Fix: a field given as plain data with a string `pattern` rule, which is what every form sent as JSON has, threw `pattern.rule.test is not a function` in the renderer. A string rule is now turned into a `RegExp` once.
