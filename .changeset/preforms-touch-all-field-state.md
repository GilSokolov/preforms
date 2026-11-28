---
"@preforms/angular": minor
---

`<preforms>` now has `touchAll()` and `fieldState(idOrName)` on its handle (`@ViewChild(Preforms)` or `#f="preforms"`), so the page that hosts the form can use them. Before, they were only on `FormService`, which `<preforms>` provides to its own subtree and a host page cannot inject.
