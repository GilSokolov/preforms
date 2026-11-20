---
"@preforms/angular": minor
---

A field that a `FETCH` or `load` trigger is filling now carries `aria-busy="true"` until the request answers or fails.

- Covers native and Material inputs, selects, textareas, number fields, and radio and checkbox groups (the `fieldset`). Native inputs also get `cursor: progress` and reduced opacity; there is no animation.
- The busy field is the one that owns the trigger, which is where the response lands. Streaming `websocket` loads never count, since they do not finish.
- New `FormService.isBusy(id)` and `BaseFieldComponent.busy` for custom fields.
