---
"@preforms/angular": patch
---

An `OutputField` that reads a `select` showed the previous selection, because it recalculated on `input`, before the select's value was updated. It now recalculates on `change` too.
