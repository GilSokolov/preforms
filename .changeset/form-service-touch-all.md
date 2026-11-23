---
"@preforms/angular": minor
---

Added `FormService.touchAll()`: marks every field touched so each shows its error (under the default `touched` error timing) without submitting. Useful for a wizard step or a "check my form" button. It does not count as a submit attempt and does not make the form dirty.
