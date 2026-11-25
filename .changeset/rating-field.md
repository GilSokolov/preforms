---
"@preforms/ts": minor
"@preforms/angular": minor
---

Add `RatingField`, a star rating (native renderer). It is built on real radio buttons, so arrow keys, screen readers and form semantics are the browser's own. The value is a whole number from 1 to `max` (default 5), or `null` for no rating, so `required` means "pick a star". Clicking the chosen star again clears it.

The native slider (`type: "range"`) now gets its `min`, `max` and `step` (the browser's 0 to 100 was used before, whatever the field said), holds a number instead of a string, and shows its current value beside it. Colour pickers (`type: "color"`) are covered by specs and need no change. There is no Material rating yet.
