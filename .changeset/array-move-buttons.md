---
"@preforms/angular": minor
---

Array fields reorder with up and down buttons instead of drag and drop, and `@angular/cdk` is no longer a peer dependency.

- Each row has `preforms-array-move-up` and `preforms-array-move-down` buttons (inside `.preforms-array-move`) with an `aria-label` such as "Move item 2 down". They are keyboard reachable and styled with the existing `--preforms-*` tokens.
- Moving a row now emits an `input` event.
- Breaking: pointer drag is gone, along with the `.cdk-drag-preview` styling. Apps that used `@angular/cdk` only for arrays can remove it (Angular Material still needs it).
