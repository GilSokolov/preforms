# Preforms cheatsheet: fields and triggers

One page for a person or a model writing a form definition. A form is a list of fields; a
field can carry triggers. Everything below is plain JSON, or the same thing built with the
classes in `@preforms/ts` (`new TextField({ key: "email" })`).

Machine-readable versions ship in this package:

- `@preforms/ts/form.strict.schema.json`: closed objects, one definition per built-in
  component. Use it for a structured-output call.
- `@preforms/ts/form.schema.json`: permissive, also describes custom components.
- `validateForm(form)` lists mistakes a renderer would ignore quietly (unknown component, a
  trigger aimed at a missing id, a bad `{placeholder}`), each with a path and a fix.
  `normalizeForm(form)` fills the defaults. From a shell: `npx @preforms/ts validate form.json`.
- `validateValue(form, value)` checks a submitted value against the form that produced it
  (required, type, options, min, max, step, length, pattern, array size, unknown keys) and
  returns `{ valid, value, errors }`: the value typed, each error with a path such as
  `items[1].qty`. Hidden and disabled fields are skipped; triggers and cross-field rules do not run.

## A form

A form is an object with `fields`. This is what the strict schema requires, so return this shape.

```json
{
  "fields": [
    { "component": "input", "key": "email", "type": "email", "label": "Email", "required": true },
    { "component": "select", "key": "country", "options": ["Norway", "Peru"],
      "triggers": [{ "on": "change", "do": "toggle", "target": "state", "toggle": ["hidden"],
                     "condition": { "operator": "neq", "value": "Peru" } }] },
    { "component": "input", "key": "state", "hidden": true },
    { "component": "button", "type": "submit", "label": "Send" }
  ]
}
```

In Angular, pass the array inside to `<preforms [fields]>`, not the whole object. `validateForm`
and `normalizeForm` accept either.

A field needs `component`. `key` is its name in the submitted value. Leave `id` out:
`<preforms>`, `normalizeForm` and the CLI fill it from `key`, and triggers, `for` and the error
summary look fields up by it. Write an `id` only when two fields share a `key` (in different
groups), or when a trigger targets a field with no `key`. A field with no `label` gets one made
from `key`; pass `""` for none.

## Settings every field has

`key`, `id`, `name`, `label`, `placeholder`, `description` (text with the label), `hint` (small
text under the control), `className`, `value`, `order`, `tabIndex`, `form`, `aria`, `icons`,
`triggers`.
State flags: `hidden`, `disabled`, `required`, `readonly`, `autofocus`, `focused`. A form takes `readonly` and `disabled` too, next to `fields`, to lock or disable all of it.

Value controls (inputs, selects and the like) add: `type`, `autocomplete`, `options`,
`multiple`, `min`, `max`, `step`, `minLength`, `maxLength`, `pattern`.

- `options`: `["a", "b"]`, or `[{ "value": "a", "label": "A", "disabled": false }]`, or groups
  `[{ "label": "Group", "options": [...] }]`.
- `pattern`: `[{ "rule": "^\d{5}$", "message": "Five digits" }]` (a `[rule, message]` pair
  also works in code). `patternMessage` is the fallback message.

## Components

Name in `component`, with the class that sets it.

| Group | `component` | Class |
|---|---|---|
| Inputs | `input` | `TextField`, `InputField`, `Email`, `Password`, `Telephone`, `DateField`, name and address parts |
| | `number` | `NumberField` |
| | `textarea` | `Textarea` |
| | `select`, `radio` | `Select`, `Radio`, `Currency`, `Gender` |
| | `checkbox`, `toggle` | `Checkbox`, `Toggle` |
| | `checkbox-group` | `CheckboxGroup` (a group of checkboxes; `fields`) |
| | `autocomplete` | `Autocomplete` (`multiple`, `maxSuggestions`, `optionsOnly`), `Country`, `Timezone` |
| | `datepicker`, `date-range` | Material datepicker; `DateRange` |
| | `file` | `FileField` (`accept`, `maxSize`, `minSize`, `maxFiles`) |
| | `money`, `otp`, `phone`, `rating` | `Money`, `Otp`, `Phone`, `Rating` |
| | `output` | `OutputField` (read-only; `calculation`, `for`) |
| | `captcha`, `value-control`, `iframe` | `Captcha`, `ValueControl`, `Iframe` (separate entry points) |
| Structure | `group` | `FieldGroup`, `Address` (an object value; `fields`) |
| | `array` | `FieldArray` (repeating rows; `fields`, `minItems`, `maxItems`, `deferRowsAfter`, `aggregates`) |
| | `wrapper`, `fieldset`, `details`, `dialog` | `FieldWrapper`, `Fieldset`, `Details`, `Dialog` |
| | `form-row`, `form-grid`, `form-actions` | `FormRow`, `FormGrid`, `FormActions` |
| | `error-summary` | `ErrorSummary` |
| | `button` | `Submit`, `Reset`, `FieldButton` (`type`: `submit`, `reset` or `button`) |
| Content | `title`, `caption`, `divider`, `spacer`, `list`, `link`, `form-image` | `Title`, `Caption`, `Divider`, `Spacer`, `List`, `Link`, `FormImage` |

A `component` no renderer registers fails at render with `Unknown field type` (the `Meter` model
(`meter`) is one: no renderer draws it yet). Native and
Material render the same names; see `docs/field-matrix.md` in the repository for gaps.

A `list` takes strings (a bulleted list) or rows, drawn as a summary card: `subtitle` is its
first line, a row is `{ "label", "value"?, "icon"?, "prominent"? }` (`prominent` marks a
total) and `{ "label"?, "options": [rows] }` groups rows. Values are shown as written.

## Triggers

A trigger is `on` (an event) plus `do` (an action), with optional settings.

**`on`**: field events `init`, `change`, `input`, `blur`, `focus`, `select`, `check`,
`uncheck`, `click`; form events `init`, `reset`, `submit`, `change`, `becomeDirty`,
`becomePristine`, `focus`, `blur`, `request:submit`, `request:reset`, `request:data`,
`openDialog`, `closeDialog`; or `custom:<name>`.

**`do`** and what it needs:

| `do` | Extra settings | Effect |
|---|---|---|
| `update` | `state` | Patch the target's `value`, `label`, `options`, `hidden`... |
| `toggle` | `toggle` (a list of `checked`, `disabled`, `hidden`, `multiple`, `readonly`, `required`, `autofocus`) | Flip those flags on the target |
| `fetch` | `fetchUrl`, `mode` (`patch`, `replace`, `merge`, `values`), `projection` | Request data and put it in fields |
| `validate` | `validation`: `{ "compareTo": "password", "operator": "eq", "message": "..." }` | Cross-field check |
| `validateAsync` | `fetchUrl` | Ask a server whether the value is valid |
| `load` | `protocol` (`http`, `graphql`, `websocket`, `storage`, `memory`), `url` or `key`, `mode`, `transform` | Load data from a source |
| `submit` | `skipValidation` | Submit the form (with `on: "change"` and `debounce` this is autosave) |
| `reset` | none | Reset the form |
| `openDialog`, `closeDialog` | `target` (a dialog id) | Open or close a dialog |
| `emit` | none | In the type, but nothing in the engine handles it yet: do not use it |

**Settings on any trigger**: `target` (field id or list; defaults to the owner), `source` (listen to
another field's events), `condition`, `once`, `debounce` (ms), `priority`, `id`.

**`on`** is one event or a list of them (`["change", "click"]`).

**`condition`**: a value (`"US"`), a list (any of), `{ "operator", "value", "field" }`, or
`{ "when": "p1.left === 0 || p2.left === 0" }`, an expression over the form's values (same
sandbox and syntax as a `calculation`). An `update` may also have `else`, the state for when
the condition does not pass: one trigger with `state: { "hidden": true }` and
`else: { "hidden": false }` replaces a show/hide pair.
`field` names another field's key (a dotted path works); without it the condition tests the
value that fired the trigger. In code it can also be a function `(ctx) => boolean`; a function
cannot be sent as JSON.

**Helpers** (code only; each returns a plain trigger, so JSON writes the object itself):
`fetchOptions(url, { value, label, from?, source?, on? })` fills `options` on `init`, or on
`change` of `source`. `hideWhen(expression, source, on = "change")` is the `when` / `else`
pair that hides the field while the expression passes. Import both from `@preforms/ts`.

**Operators**: `eq`, `neq`, `in`, `notIn`, `gt`, `gte`, `lt`, `lte`, `contains`, `startsWith`,
`endsWith`, `matches`, `empty`, `notEmpty` (the last two take no `value`).

**URLs**: `$value` in `fetchUrl` and `url` inserts the value of the field that fired the trigger;
`{key}` and `{path.to.key}` insert another field's value. Both are percent-encoded.
**Always set `"mode": "patch"` on a `fetch` that fills a field**: the default is `replace`, which
replaces the whole form with the response.
A `fetch` patches the field that owns the trigger, shaped by `projection`:
`{ "target": "options", "source": "results", "select": { "value": "id", "label": "name" } }`
sets that field's `options` from `response.results` (`target` is the property to set;
`source` is optional; a string `select` gives a plain array).

**Form triggers** (`schema.triggers`) belong to no field. On `init`, one without a `source` runs
once for the whole form, in the browser.

**`"mode": "values"`** takes plain data and only sets the values of the fields its keys name;
other keys are ignored. With a form `load` it feeds live data, here quotes such as
`{ "bid": 1.1, "ask": 1.2, "id": "t1" }` into `bid`, `ask` and a hidden `id` field:

```json
{ "on": "init", "do": "load", "protocol": "websocket", "url": "wss://quotes.example.com/EURUSD",
  "mode": "values" }
```

You supply the websocket adapter (`providePreformsLoadAdapter`). `transform` renames keys, and
must then list every key you want.

## Groups and paths

A `group` is an object in the value: `{ "component": "group", "key": "address", "fields": [...] }`
gives `{ "address": { "city": "..." } }`, and groups nest. A dotted path names a field inside one
by where it sits in the value (`address.city`, `address.geo.lat`; in an array row,
`items.0.name`). Paths work in:

- `condition.field`: `{ "field": "address.country", "operator": "eq", "value": "US" }`
- URL placeholders: `/api/weather/{address.city}`
- `validation.compareTo` of a `validate` trigger: `"compareTo": "account.password"`
- `for` of an `OutputField`, and the names its `calculation` reads: `address.city`
- the keys of `setErrors`, for a server error: `{ "address.city": "No such city" }`

A trigger's `target` and `source` are field ids, not paths, and ids are unique across the
whole form, groups included.

## Rules for a form that comes from a model or a server

- Plain JSON only: no functions, no `Date`. `validateForm(form, { json: true })` flags them.
- Give every field a unique `key`; ids must be unique too (see above).
- Expressions (`OutputField.calculation`) run in a sandbox, not `eval`. Requests go where the
  host's fetch policy allows. See `docs/security.md` in the repository.
- Run the result through `normalizeForm`, then `validateForm`, and fix what it reports.
