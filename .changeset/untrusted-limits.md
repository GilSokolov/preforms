---
"@preforms/angular": minor
---

`<preforms [trusted]="false">` now bounds render cost: a form with more than 500 fields or nested deeper than 12 levels is rejected with a `console.error`, and an `array` field holds at most 100 rows.
