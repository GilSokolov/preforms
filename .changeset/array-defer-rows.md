---
"@preforms/ts": minor
"@preforms/angular": minor
---

`FieldArray` has a `deferRowsAfter` setting for long arrays: rows from that position on are drawn only when they scroll into view (`@defer (on viewport)`), and a submit with an error in the array draws them all. In a benchmark, 500 rows of three fields render in about 275 ms instead of 1.6 s. Off by default.
