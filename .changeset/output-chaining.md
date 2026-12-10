---
"@preforms/angular": patch
---

An `OutputField` that names another `OutputField` in `for` now recalculates when that output changes. Outputs that name themselves or each other do not recurse.
