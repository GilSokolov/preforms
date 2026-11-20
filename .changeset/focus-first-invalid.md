---
"@preforms/angular": minor
"@preforms/ts": minor
---

A field has a `focused` state. It is `true` while the field has focus, and setting it (in config, with `update()` or an `update` trigger) moves focus to the field, or takes it away with `false`.

- `<preforms focusFirstInvalid>` uses it to focus the first field with an error after a failed submit. Off by default; with an error summary the summary keeps focus.
- The error summary's links use it too, instead of searching the DOM for the field.
