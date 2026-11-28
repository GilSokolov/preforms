---
"@preforms/ts": minor
"@preforms/angular": minor
---

`icons` now lives on every form element, not only fields. `Fieldset` draws label icons beside its legend (`slot: "label"`) and puts its `className` on the `<fieldset>` element, native and Material. The legends of the radio group, checkbox group and native date range draw label icons too.

New `--preforms-focus-outline` token for the focus ring on inputs, selects and textareas; set it to `none` when a wrapper draws the ring.
