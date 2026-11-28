---
"@preforms/ts": minor
"@preforms/angular": minor
---

**Breaking:** inside a `FormRow` a field's `className` is no longer copied to the cell around it, so one class no longer styles two elements. The cell keeps `.preforms-row-item` and gets `data-preforms-field="<field id>"`, so target it with CSS, for example `.preforms-row-item[data-preforms-field="price"] { min-width: 10rem; }`.

A native `Fieldset` with `className: "preforms-card"` draws its legend inside the box as a header band. The radio group's fieldset now has the class `preforms-radio-group`.

New `providePreformsSvgIcons({ name: [pathData] })` draws named line icons as inline SVG (and any other name as text), with `SvgIconView`, `PREFORMS_SVG_ICONS` and `PreformsSvgIcons`.

Native defaults for cards and choice rows, all token-driven: a `preforms-card` fieldset is a card with a header band (`--preforms-card-header`, `--preforms-card-header-pad`, `--preforms-card-body-pad`); each radio and checkbox option is a flex row with its description on the far side, and `--preforms-choice-pad` and `--preforms-choice-checked` turn on padding and a checked highlight. Native textareas are now full width. `icons` moved to the base element class, so any element can carry it.
