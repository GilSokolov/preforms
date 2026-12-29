# Field matrix

Which field model each renderer can draw. A model is what you write in a form definition
(`TextField`, `{ component: "select" }` in JSON); a renderer is `@preforms/angular/native`
(plain HTML) or `@preforms/angular/material`.

How to read it: every model sets a `component` name, and a renderer draws it only if it
registers a component under that name. A model with no matching component fails at render
with `Unknown field type: <name>`.

Built by reading the models in `@preforms/ts` and the `@PreformsElement` registrations in
`@preforms/angular`. It was not checked by rendering every row in both renderers, so treat a
✅ as "a component is registered", not "fully tested". See the
[API surface audit](api-surface.md) for the models nothing else in the repository uses.

Legend: ✅ drawn by a component for it · 🔁 drawn by the generic `input` component with a
`type` attribute (no dedicated behaviour) · ➖ no component in that renderer · 🧩 renderer
independent (registered by the core entry point).

## Inputs

| Model | `component` | Native | Material | Notes |
|---|---|:-:|:-:|---|
| `TextField`, `Email`, `Password`, `Username`, `Telephone`, name and address parts | `input` | ✅ | ✅ | Semantic fields only set defaults (`autocomplete`, `type`) |
| `InputField` | `input` | ✅ | ✅ | Any `type` the browser supports |
| `NumberField` | `number` | ✅ | ✅ | |
| `DateField`, `DateOfBirth` | `input` | 🔁 | 🔁 | `type="date"`. Material also has a `datepicker` component, but no model selects it: set `component: "datepicker"` on a field yourself |
| `DateRange` | `date-range` | ✅ | ✅ | |
| `FileField` | `file` | ✅ | ✅ | Type, size and count validation; no upload progress (FIELD-4b) |
| `ImageField` | `input` | 🔁 | 🔁 | `type="image"` (a graphical submit button), not an image upload |
| `Textarea` | `textarea` | ✅ | ✅ | |
| `Select`, `Currency` | `select` | ✅ | ✅ | |
| `Autocomplete`, `Country`, `Timezone` | `autocomplete` | ✅ | ✅ | `multiple: true` makes it a searchable multi-select: the value is an array of option values, shown as removable chips |
| `Radio`, `Gender` | `radio` | ✅ | ✅ | |
| `Checkbox` | `checkbox` | ✅ | ✅ | |
| `CheckboxGroup` | `checkbox-group` | ✅ | ✅ | |
| `Toggle` | `toggle` | ✅ | ✅ | |
| `Money` | `money` | ✅ | ✅ | |
| `Otp` | `otp` | ✅ | ✅ | |
| `Phone` | `phone` | ✅ | ✅ | |
| `Rating` | `rating` | ✅ | ✅ | |
| `Meter` | `meter` | ➖ | ➖ | The model exists; neither renderer draws it |
| `OutputField` | `output` | ✅ | ✅ | Read-only calculated value |
| `Captcha` | `captcha` | 🧩 | 🧩 | From `@preforms/angular/captcha`, not the renderers |
| `ValueControl` | `value-control` | 🧩 | 🧩 | From `@preforms/angular/value-control`; wraps your own control |
| `Iframe` | `iframe` | 🧩 | 🧩 | From `@preforms/ts/external`; list `EXTERNAL_FORM_ELEMENTS` yourself |

## Buttons and containers

| Model | `component` | Native | Material | Notes |
|---|---|:-:|:-:|---|
| `Submit`, `Reset`, `FieldButton` | `button` | ✅ | ✅ | |
| `FieldGroup`, `Address` | `group` | 🧩 | 🧩 | Object value |
| `FieldArray` | `array` | 🧩 | 🧩 | Repeating rows, keyboard reorder |
| `FieldWrapper` | `wrapper` | 🧩 | 🧩 | |
| `FormRow`, `FormGrid`, `FormActions` | `form-row`, `form-grid`, `form-actions` | 🧩 | 🧩 | |
| `Fieldset` | `fieldset` | ✅ | ✅ | |
| `Details` | `details` | ✅ | ✅ | |
| `Dialog` | `dialog` | ✅ | ✅ | |
| `ErrorSummary` | `error-summary` | ✅ | ✅ | Opt in |

## Decorative

`Title`, `Caption`, `Divider`, `Link`, `List`, `FormImage`, `Spacer`
(`title`, `caption`, `divider`, `link`, `list`, `form-image`,
`spacer`) are drawn by the core entry point for both renderers 🧩. Field icons use
`IconViewComponent` (native) or `MatIconViewComponent` (Material).

## Gaps, as they stand

- **Native**: no `datepicker` component (opt-in in Material only).
- **Both**: no `Meter` component; `ImageField` renders a bare `<input type="image">`.
- **Behaviour**: Material select, radio, checkbox, toggle are `inert` (not focusable) when readonly, where native keeps them focusable; the Material datepicker and autocomplete box are `readonly`.
- **Tests**: Material has fewer specs than native, so a ✅ in the Material column is weaker evidence.
- Roadmap: no open step.

## `description`, `hint` and `patternMessage`

`description` and `hint` are two slots, not two names for one thing, and both renderers draw both:

| | `description` | `hint` |
|---|---|---|
| Where | Above the control, under the label (inline after a checkbox or toggle) | Below the control |
| Native | `<small class="preforms-field-description">` | `<small class="preforms-field-hint">` |
| Material | The same `<small>`, above the `mat-form-field` | `mat-hint` |
| Accessibility | Listed in `aria-describedby` | Listed in `aria-describedby` |
| Interop | `fromJsonSchema` maps a JSON Schema `description` onto it | None |

`patternMessage` is the message shown when a `pattern` rule fails and the rule has no message of
its own (`[/^\d+$/, "Digits only"]` carries one). Without it the default is "has a validation
error". Before this property existed `hint` was used for this, so help text such as "At least 8
characters" was shown as the error. `hint` is no longer used as an error message.
