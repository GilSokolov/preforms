---
"@preforms/angular": minor
---

**Breaking:** `FormRow` is now a grid, so controls line up across cells even when one field has a description or hint and its neighbour does not. The row no longer wraps. `--preforms-row-select-flex` is replaced by `--preforms-row-select-width` (a width, default `11rem`), and `--preforms-row-field-flex` is removed: growing fields always share the width equally. `FormRow`'s `gap` now sets the column gap only.
