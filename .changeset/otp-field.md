---
"@preforms/ts": minor
"@preforms/angular": minor
---

Add `Otp`, a one-time code or PIN with one box per character (native renderer). The form sees one string (`"482913"`, or `""` when empty). Typing moves to the next box, Backspace on an empty box goes back, the arrow keys move between boxes, and a pasted or auto-filled code is spread over them. The first box asks the browser to offer an SMS code (`autocomplete="one-time-code"`).

Options: `length` (default 6), `numeric` (digits only, default `true`) and `masked` (hide the characters, for a PIN). A code shorter than `length` is invalid, with the message "must be 6 digits". There is no auto-submit on the last character and no Material renderer yet.
