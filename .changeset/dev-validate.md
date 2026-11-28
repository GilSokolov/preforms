---
"@preforms/angular": minor
---

In a development build, `<preforms>` now checks the form with `validateForm` and logs what it finds (a trigger that targets no field, a keyed field with no id, a URL placeholder that matches nothing, a `fetch` trigger that sets an ignored `target`, and more) as one grouped message, `console.error` when any issue is an error and `console.warn` otherwise. Each distinct problem is logged once. Registered and lazy field types are not reported as unknown. A production build removes the check. Add `[validate]="false"` to silence it for one form; a `<preforms>` nested in another (a dialog's content) is not checked on its own.
