---
"@preforms/angular": patch
---

Development builds now log a warning, once per field, when a native input has no accessible name: no `label`, `placeholder`, `aria-label` or `aria-labelledby`. Production builds are unchanged.
