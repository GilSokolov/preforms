---
"@preforms/angular": patch
---

Native fields now set `aria-invalid` while an error is shown and link the description, hint and error through `aria-describedby`. Radio inputs do the same, and the Material checkbox and toggle now link their hint and error to the control.
