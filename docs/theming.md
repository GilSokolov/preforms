# Theming

Preforms is styled with CSS custom properties, so a theme is a few lines of CSS and needs no
build step. Every token has a default, so a form looks right with none set.

<!-- This table is generated: edit scripts/theming-docs.mjs, then run `pnpm docs:theming`. -->

## Overriding tokens

Set tokens on any ancestor of the form. On `:root` they apply to every form in the app; on
a wrapper they apply to the forms inside it.

```css
:root {
  --preforms-accent: #7c3aed;
  --preforms-radius: 0.25rem;
}

.checkout-theme {
  --preforms-gap: 0.75rem;
}
```

The Material renderer sets `--preforms-danger`, `--preforms-radius` and `--preforms-accent`
from your Material theme on the error summary, so Material forms follow it without extra work.
`demo/theming.html` shows light, dark and overridden themes side by side.

## Tokens

The default is the fallback written in the library's styles, which is what applies when the
token is not set.

| Token | Default | What it controls |
| --- | --- | --- |
| `--preforms-accent` | `AccentColor` | Accent colour: buttons, focus rings, the tick of checkboxes and radios, and the track of an on toggle. |
| `--preforms-array-pad` | `0.5rem` | Padding inside a field-array row. |
| `--preforms-backdrop` | `rgb(0 0 0 / 0.45)` | Colour of the dim layer behind an open dialog. |
| `--preforms-border` | `color-mix(in srgb, currentColor 25%, transparent)` | Border colour of cards, fieldsets, array rows and dividers. |
| `--preforms-card-body-pad` | `0.75rem` | Padding of a card fieldset's body. |
| `--preforms-card-header` | `color-mix(in srgb, currentColor 5%, transparent)` | Background of a card fieldset's header. |
| `--preforms-card-header-pad` | `0.7rem 1rem` | Padding of a card fieldset's header. |
| `--preforms-chip-bg` | `#e8eaf0` | Background of a selected-option chip in a multiple select. |
| `--preforms-chip-color` | `#1a1a1a` | Text colour of a selected-option chip. |
| `--preforms-chips-max-height` | `8rem` | Height at which the chips of a multiple autocomplete start to scroll. |
| `--preforms-choice-checked` | `transparent` | Background of a checkbox or radio choice while it is checked. |
| `--preforms-choice-pad` | `0` | Padding of a checkbox or radio choice, to make the whole row a larger target. |
| `--preforms-control-pad` | `0.5rem` | Padding inside inputs, selects, textareas and buttons. |
| `--preforms-danger` | `#dc2626` | Error colour: messages, invalid borders and the error summary. |
| `--preforms-dialog-radius` | `var(--preforms-radius, 0.5rem)` | Corner radius of a dialog. Falls back to `--preforms-radius`. |
| `--preforms-dialog-width` | `min(90vw, 500px)` | Width of a dialog. |
| `--preforms-field` | `Field` | Background of text controls. |
| `--preforms-field-width` | `100%` | Width of a native control inside its field. |
| `--preforms-focus-outline` | `2px solid var(--preforms-accent, AccentColor)` | The outline drawn on a focused native control (a full `outline` value). |
| `--preforms-font-size-sm` | `0.85rem` | Font size of descriptions, hints, captions and lists. |
| `--preforms-form-actions-gap` | `20px` | Gap between the buttons of a `FormActions` group. |
| `--preforms-gap` | `1rem` | Space between fields and blocks. |
| `--preforms-icon-gap` | `0.35em` | Gap between an icon and its text in a label, title or hint. |
| `--preforms-line-height` | `1.4` | Line height of descriptions, hints, captions and lists. |
| `--preforms-list-prominent-bg` | `color-mix(in srgb, currentColor 8%, transparent)` | Background of a list's prominent (total) row. |
| `--preforms-list-prominent-color` | `inherit` | Text colour of a list's prominent (total) row. |
| `--preforms-listbox-active` | `color-mix(in srgb, currentColor 12%, transparent)` | Background of the option the arrow keys are on in a multiple autocomplete. |
| `--preforms-listbox-bg` | `Canvas` or `var(--mat-sys-surface-container, Canvas)` | Background of the list of a multiple autocomplete. |
| `--preforms-listbox-color` | `CanvasText` or `var(--mat-sys-on-surface, CanvasText)` | Text colour of the list of a multiple autocomplete. |
| `--preforms-listbox-max-height` | `16rem` | Height at which the list of a multiple autocomplete starts to scroll. |
| `--preforms-muted` | `color-mix(in srgb, currentColor 60%, transparent)` | Colour of secondary text: descriptions, hints, captions and dividers. |
| `--preforms-on-accent` | `AccentColorText` | Text colour on an accent-coloured button. |
| `--preforms-pill-radius` | `999px` | Corner radius of a dialog's close button and a toggle's track (fully round by default). |
| `--preforms-radius` | `0.5rem` | Corner radius of cards, buttons, array rows and images. |
| `--preforms-row-field-flex` | `1 1 0` | The `flex` of each field in a `FormRow`. |
| `--preforms-row-select-flex` | `0 1 11rem` | The `flex` of a select in a `FormRow`, which is narrower than other fields. |
| `--preforms-row-select-width` | `11rem` | Column width of a select in an aligned `FormGrid` cell. |
| `--preforms-shadow` | `0 8px 24px rgb(0 0 0 / 0.2)` | Shadow of a dialog. |
| `--preforms-star-off` | `var(--mat-sys-outline, #9ca3af)` or `#9ca3af` | Colour of an unselected rating star. |
| `--preforms-star-on` | `var(--mat-sys-primary, #f59e0b)` or `#f59e0b` | Colour of a selected rating star. |
| `--preforms-surface` | `Canvas` | Background of dialogs and details panels, and the thumb of a native toggle. |
