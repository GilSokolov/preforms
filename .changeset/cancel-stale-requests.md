---
"@preforms/angular": minor
"@preforms/ts": minor
---

A newer `FETCH` or `validate_async` request from the same trigger now cancels the one still in flight, so a slow old response can no longer overwrite a newer one.

- `TriggerContext.fetch` takes an optional sixth argument, `key`, naming the trigger that made the request. A custom `TriggerContext` can ignore it (no cancellation then).
