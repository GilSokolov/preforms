---
"@preforms/angular": minor
"@preforms/ts": minor
---

`<preforms disableSubmitWhilePending>` holds submit while a `validate_async` request is in flight.

- Submit buttons (native and Material) are disabled until the request answers or fails, and a submit requested by a trigger or Enter is ignored meanwhile. Off by default.
- `TriggerContext.fetch` takes an optional fifth argument, `validating`, which the engine sets for `validate_async`. A custom `TriggerContext` can ignore it.
- A failed `FETCH` or `validate_async` request is now reported with `console.error` instead of surfacing as an unhandled error.
