---
"@preforms/angular": patch
---

Document and test autocomplete with server search. No behavior change: an `input` trigger with `debounce`, a `fetch` and a projection into `options` fills the suggestions as the user types, and a newer request cancels the older one. Note that `change` fires only when the box is committed, so use `input` to search as the user types. Adds a "country search" example to the example app.
