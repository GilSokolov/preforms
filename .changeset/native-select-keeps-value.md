---
"@preforms/angular": patch
---

The native single select now keeps an option's value as served: a numeric option comes back as a number, not a string (`2`, not `'2'`). Triggers that compare it with `eq` or `in`, and submitted data, now see the number.
