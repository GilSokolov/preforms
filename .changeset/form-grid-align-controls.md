---
"@preforms/ts": minor
"@preforms/angular": minor
---

`FormGrid` takes `alignControls: true`, which lines up label, description, control and hint across the cells of each grid row, so a button, an output and a labelled input share one control line. With it `rows` is ignored and `gap` sets the column gap only; vertical spacing comes from the fields (set `--preforms-gap` to change it). Off by default. Dialogs inside an aligned `FormRow` or `FormGrid` no longer take a cell's control line.
