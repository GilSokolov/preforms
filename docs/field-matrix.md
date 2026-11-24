# Field matrix

Which field model each renderer can draw. A model is what you write in a form definition
(`TextField`, `{ component: "select" }` in JSON); a renderer is `@preforms/angular/native`
(plain HTML) or `@preforms/angular/material`.

How to read it: every model sets a `component` name, and a renderer draws it only if it
registers a component under that name. A model with no matching component fails at render
with `Unknown field type: <name>`.

Built by reading the models in `@preforms/ts` and the `@DynamicFormElement` registrations in
`@preforms/angular`. It was not checked by rendering every row in both renderers, so treat a
✅ as "a component is registered", not "fully tested". See the
[API surface audit](api-surface.md) for the models nothing else in the repository uses.

Legend: ✅ drawn by a component for it · 🔁 drawn by the generic `input` component with a
`type` attribute (no dedicated behaviour) · ➖ no component in that renderer · 🧩 renderer
independent (registered by the core entry point).

## Inputs

| Model | `component` | Native | Material | Notes |
|---|---|:-:|:-:|---|
| `TextField`, `Email`, `Password`, `Username`, `PhoneNumber`, name and address parts | `input` | ✅ | ✅ | Semantic fields only set defaults (`autocomplete`, `type`) |
| `InputField` | `input` | ✅ | ✅ | Any `type` the browser supports |
| `NumberField` | `number` | ✅ | ➖ | Material registers its number component as `preforms-number`, which no model uses, so `NumberField` has no Material component. Use `TextField` with `type: "number"` there |
| `DateField`, `DateOfBirth` | `input` | 🔁 | 🔁 | `type="date"`. Material also has a `datepicker` component, but no model selects it: set `component: "datepicker"` on a field yourself |
| `DateRangeField` | `date-range` | ➖ | ✅ | Native has no date-range component (FIELD-5) |
| `FileField` | `input` | 🔁 | 🔁 | `type="file"` and `accept`; no size or type validation, no progress (FIELD-2 to FIELD-4) |
| `ImageField` | `input` | 🔁 | 🔁 | `type="image"` (a graphical submit button), not an image upload |
| `TextareaField` | `textarea` | ✅ | ✅ | |
| `SelectField`, `Country`, `Currency` | `select` | ✅ | ✅ | |
| `AutocompleteField` | `autocomplete` | ✅ | ✅ | |
| `RadioField`, `Gender` | `radio` | ✅ | ✅ | |
| `CheckboxField` | `checkbox` | ✅ | ✅ | |
| `CheckboxGroupField` | `checkbox-group` | ✅ | ✅ | |
| `ToggleField` | `toggle` | ➖ | ✅ | Native has no toggle component |
| `MeterField` | `meter` | ➖ | ➖ | The model exists; neither renderer draws it |
| `OutputField` | `output` | ✅ | ➖ | Read-only calculated value |
| `Captcha` | `captcha` | 🧩 | 🧩 | From `@preforms/angular/captcha`, not the renderers |
| `ValueControlField` | `value-control` | 🧩 | 🧩 | From `@preforms/angular/value-control`; wraps your own control |
| `IframeField` | `iframe` | 🧩 | 🧩 | From `@preforms/ts/external`; list `EXTERNAL_FORM_ELEMENTS` yourself |

## Buttons and containers

| Model | `component` | Native | Material | Notes |
|---|---|:-:|:-:|---|
| `SubmitButton`, `ResetButton`, `FieldButton` | `button` | ✅ | ✅ | |
| `FieldGroup`, `Address` | `group` | 🧩 | 🧩 | Object value |
| `FieldArray` | `array` | 🧩 | 🧩 | Repeating rows, keyboard reorder |
| `FieldWrapper` | `wrapper` | 🧩 | 🧩 | |
| `FormRow`, `FormGrid`, `FormActions` | `form-row`, `form-grid`, `form-actions` | 🧩 | 🧩 | |
| `Fieldset` | `fieldset` | ✅ | ✅ | Material's is not in the `MATERIAL_FORM_ELEMENTS` list (nor are radio, checkbox group and number); check that it renders when you use `provideMaterialForms()` |
| `Details` | `details` | ✅ | ✅ | |
| `Dialog` | `dialog` | ✅ | ✅ | |
| `ErrorSummary` | `error-summary` | ✅ | ✅ | Opt in |

## Decorative

`FormTitle`, `FormDescription`, `Divider`, `Link`, `FormList`, `FormImage`, `FormSpacer`
(`form-title`, `form-description`, `form-divider`, `form-link`, `form-list`, `form-image`,
`form-spacer`) are drawn by the core entry point for both renderers 🧩. Field icons use
`FieldIconEmojiComponent` (native) or `MatFieldIconComponent` (Material).

## Gaps, as they stand

- **Material**: no `NumberField` (name mismatch) or `OutputField` component.
- **Native**: no `ToggleField` or `DateRangeField` component.
- **Both**: no `MeterField` component; `FileField` and `ImageField` render a bare `<input>`.
- Roadmap: FIELD-2 to FIELD-5 cover file and date range; the others have no step yet.
