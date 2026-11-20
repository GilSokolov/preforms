---
"@preforms/angular": patch
---

A trigger with a `debounce` no longer fires after its form is destroyed. `FormService` now drops the engine's pending timers on teardown, so a late `validate_async` or `FETCH` is not attempted (it used to fail with "Injector has already been destroyed" and log an error).
