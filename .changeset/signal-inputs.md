---
"@preforms/angular": minor
---

**Breaking:** `<preforms>` now uses signal inputs (`input()`) and `output()`. Template bindings are unchanged. Code that touches the component instance changes:

- Inputs read on the instance are signals: `form.formId` becomes `form.formId()` (same for `className`, `embedded`, `validate` and the rest).
- Inputs can no longer be assigned on the instance (`form.disabled = true`); bind them in the template or use `ComponentRef.setInput`.
- Outputs still have `.subscribe()`, but no `.pipe()`; wrap them with `outputToObservable` from `@angular/core/rxjs-interop`.

When both `[schema]` and `[fields]` are bound, `schema` wins.
