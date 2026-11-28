# Accessibility

What the native renderer does for assistive technology today, what you still have to
provide, and where the gaps are. Everything here is covered by specs or an axe scan unless
a line says it is not. None of it has been tested with a real screen reader.

## What you get

| Area | Behavior |
|---|---|
| Labels | A field with a `label` renders a `<label for>` tied to the input. Label-less fields need `aria: { "aria-label": "..." }` (see below) |
| Descriptions and hints | `description` and `hint` render with ids and are listed in the control's `aria-describedby` |
| Errors | An error is shown after the field is touched (or after a failed submit). The control gets `aria-invalid="true"` and the error's id in `aria-describedby` while it shows |
| Live errors | The error text sits inside a polite live region that stays in the DOM, so a change is announced instead of being skipped as a newly inserted region |
| Calculated outputs | `OutputField` renders an `<output>` with `aria-live="polite"` |
| Groups | Radio groups and checkbox groups are a `<fieldset>` named by a `<legend>`; radios have unique ids (the first keeps the field id). Native radios, checkboxes and checkbox groups show their hint and error, flag each input `aria-invalid` while the error shows and list the hint and error in `aria-describedby` |
| Reordering rows | `FieldArray` rows move with up and down buttons that have `aria-label`s, so no pointer drag is needed |
| Autocomplete | Fields that map to a standard token set a valid `autocomplete` (`email`, `given-name`, `current-password`, ...); no other field gets one |
| Motion and contrast | The Material dialog fade is off under `prefers-reduced-motion`; in forced colors an invalid control gets a thicker border and dialogs a border |

## Focus the first error

Off by default. Add `focusFirstInvalid` to move focus to the first field with an error after
a failed submit (in the order the fields were registered):

```html
<preforms [fields]="fields" focusFirstInvalid />
```

With an error summary the summary keeps focus instead (its links lead to the fields), so the
two do not compete. A valid submit leaves focus where it is.

It works through the field's `focused` state. `focused` is `true` while a field has focus, and
setting it moves focus, from config (`focused: true` focuses it when the form renders),
`formService.update(id, { focused: true })` or a trigger, so a form built on a server can do it
from data. A custom field takes part by putting `[preformsFocused]="field"` on its control:

```ts
{ on: "change", do: "update", target: "email", state: { focused: true } }
```

## Error summary

Off by default. Add `errorSummary` to list every error after a failed submit:

```html
<preforms [fields]="fields" errorSummary errorSummaryTitle="Please fix these" />
```

For a form built on a server, add the field instead; its presence turns the summary on, in
the place where it sits in the field list. It serialises like any other field (`component: "error-summary"`, optional `title`):

```ts
new ErrorSummary("Please fix these") // or { title, className }
```

The `errorSummary` input is shorthand for adding this field at the top of the form. With the field present the input is not needed, and adds nothing. There is a native and a Material renderer; Material draws it with the `--mat-sys-*` colors.

The list is a `role="alert"` box, in place where the field sits. It takes focus when it appears, each
entry is a link that focuses its field, fixed errors drop out, and reset or a valid submit
clears it. A field whose id is not on an element (a custom component) gets a link that does
nothing.

## Setting ARIA yourself

Any field takes an `aria` map that is applied to the input:

```ts
new TextField({ key: "q", label: "", aria: { "aria-label": "Search" } });
```

Your `aria-invalid` replaces the generated one, and your `aria-describedby` ids stay in
front of the generated ones. A native field with no `label`, `placeholder`, `aria-label` or
`aria-labelledby` renders an input with no name, and a development build logs a warning
(`[preforms] Field "q" has no accessible name`) once per field. Production builds stay
silent. Nothing invents a name for you: a name made from the key would hide the problem.

## Material

Material components bring their own accessibility. Preforms adds `aria-describedby` for
the hint and error on checkbox, toggle, checkbox group and radio, and shows the error in
a polite live region. The radio group is also flagged `aria-invalid`. Rules to know:

- Material's checkbox, toggle and radio buttons have no `aria-invalid` input (the radio
  button even fixes it to `false` on its inner input), so an error on those is conveyed
  by the visible message and `aria-describedby`, not by `aria-invalid` on the control.

- `matInput` leaves `aria-invalid` off while an empty field is required, so an empty
  required Material field is not `aria-invalid` until it has had a value.
- Material fields do not render `description`.

## Known gaps

- Async validation does not announce that it is checking. There is no pending state yet
  (roadmap: UX-2, UX-5).
- Datepicker, date-range and autocomplete hint linking are not specced.
- The array's own error and hint are plain text without live-region or id wiring.
- Forced-colors and reduced-motion rules are checked as text, not in a browser.
- The axe scan (`pnpm test:e2e`, `e2e/axe.spec.ts`) covers whole example pages and reports
  instead of failing; what it still finds comes from the example app's own chrome and the
  Quill toolbar.
- No screen reader testing.

## Checking your own form

Run axe against a page with your form (`@axe-core/playwright` as in `e2e/axe.spec.ts`),
then tab through it: every field should have a name, a failed submit should land on the
error summary or the first error, and an error should be announced as it appears. Axe
cannot judge the last two.
