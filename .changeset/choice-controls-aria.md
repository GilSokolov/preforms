---
"@preforms/angular": patch
---

The native checkbox and checkbox group now show their hint and error (a required checkbox no longer fails without a message), in a polite live region, and set `aria-invalid` and `aria-describedby` on their inputs. The Material checkbox group and radio show hint and error and link them with `aria-describedby`, and the Material radio group is flagged `aria-invalid`.
