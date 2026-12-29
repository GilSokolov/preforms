# Field examples

One minimal JSON field for every built-in component, copy-pasteable into a form (a form is a
list of these). Every example is checked against `form.strict.schema.json` and `validateForm`
by `packages/ts/src/schema/field-examples.spec.ts`, so they stay valid.

Give each field a unique `key` (its name in the submitted value) and a unique `id`. For the
settings every field shares, and the triggers, see the
[cheatsheet](../packages/ts/CHEATSHEET.md).

## `input`

A text input. `type` picks the HTML type (`text`, `email`, `password`, `tel`, `url`, `date`...).

```json
{ "component": "input", "key": "email", "id": "email", "type": "email", "label": "Email", "required": true }
```

## `number`

```json
{ "component": "number", "key": "qty", "id": "qty", "label": "Quantity", "min": 1, "max": 10 }
```

## `textarea`

```json
{ "component": "textarea", "key": "notes", "id": "notes", "label": "Notes", "maxLength": 500 }
```

## `checkbox`

```json
{ "component": "checkbox", "key": "terms", "id": "terms", "label": "I accept the terms", "required": true }
```

## `toggle`

An on/off switch holding a boolean.

```json
{ "component": "toggle", "key": "notify", "id": "notify", "label": "Email me updates" }
```

## `radio`

```json
{ "component": "radio", "key": "plan", "id": "plan", "label": "Plan", "options": ["Free", "Pro"] }
```

## `select`

```json
{ "component": "select", "key": "country", "id": "country", "label": "Country", "options": [{ "value": "no", "label": "Norway" }, { "value": "pe", "label": "Peru" }] }
```

## `autocomplete`

```json
{ "component": "autocomplete", "key": "city", "id": "city", "label": "City", "options": ["Oslo", "Lima"] }
```

With `multiple` it is a searchable multi-select. The value is an array that keeps each option's
own type (numbers stay numbers), only listed options can be chosen, and chosen options show as
removable chips. `required` fails on an empty array. `maxSuggestions` has no default here.

```json
{ "component": "autocomplete", "key": "unitIds", "id": "unitIds", "label": "Business units", "multiple": true, "value": [2], "options": [{ "value": 1, "label": "Sales" }, { "value": 2, "label": "Support" }] }
```

Multipart form data sends the array comma-separated, as it does for a multiple `select`. The
chip area scrolls past `--preforms-chips-max-height` (8rem).

## `checkbox-group`

A group of checkboxes; each child in `fields` is one checkbox. (The permissive schema also takes
`options` with no `fields`, and `normalizeForm` makes one checkbox per option.)

```json
{ "component": "checkbox-group", "key": "topics", "id": "topics", "label": "Topics", "fields": [{ "component": "checkbox", "key": "news", "id": "news", "label": "News" }, { "component": "checkbox", "key": "offers", "id": "offers", "label": "Offers" }] }
```

## `datepicker`

Drawn by the Material renderer only.

```json
{ "component": "datepicker", "key": "start", "id": "start", "label": "Start date" }
```

## `date-range`

```json
{ "component": "date-range", "key": "stay", "id": "stay", "label": "Stay", "fields": [] }
```

## `file`

```json
{ "component": "file", "key": "cv", "id": "cv", "label": "CV", "accept": ".pdf", "maxSize": 2097152 }
```

## `money`

```json
{ "component": "money", "key": "price", "id": "price", "label": "Price", "currency": "USD" }
```

## `otp`

```json
{ "component": "otp", "key": "code", "id": "code", "label": "Code", "length": 6, "numeric": true }
```

## `phone`

```json
{ "component": "phone", "key": "mobile", "id": "mobile", "label": "Mobile", "defaultCountry": "US" }
```

## `rating`

```json
{ "component": "rating", "key": "stars", "id": "stars", "label": "Rating", "min": 1, "max": 5 }
```

## `output`

A read-only calculated value. `for` lists the fields it watches; `calculation` is a sandboxed expression.

```json
{ "component": "output", "key": "total", "id": "total", "label": "Total", "for": ["price", "qty"], "calculation": "Number(price) * Number(qty)" }
```

## `captcha`

From `@preforms/angular/captcha`.

```json
{ "component": "captcha", "key": "captcha", "id": "captcha", "provider": "turnstile", "siteKey": "your-site-key" }
```

## `value-control`

Wraps your own control, registered with `providePreformsValueControls`.

```json
{ "component": "value-control", "key": "color", "id": "color", "control": "color-picker" }
```

## `iframe`

From `@preforms/ts/external`.

```json
{ "component": "iframe", "id": "map", "src": "https://example.com/map", "title": "Map" }
```

## `group`

An object value: `{ street, city }`.

```json
{ "component": "group", "key": "address", "id": "address", "fields": [{ "component": "input", "key": "street", "id": "street", "label": "Street" }, { "component": "input", "key": "city", "id": "city", "label": "City" }] }
```

## `array`

Repeating rows; `fields` is the template for one row. The value is a list of objects.

```json
{ "component": "array", "key": "lines", "id": "lines", "label": "Lines", "minItems": 1, "fields": [{ "component": "input", "key": "item", "id": "item", "label": "Item" }, { "component": "number", "key": "qty", "id": "qty", "label": "Qty" }] }
```

## `wrapper`

Groups children without changing the value shape.

```json
{ "component": "wrapper", "id": "w1", "fields": [{ "component": "input", "key": "a", "id": "a" }] }
```

## `fieldset`

A `<fieldset>` with a legend (the `label`).

```json
{ "component": "fieldset", "id": "contact", "label": "Contact", "fields": [{ "component": "input", "key": "phone", "id": "phone-1" }] }
```

## `details`

A collapsible `<details>` block.

```json
{ "component": "details", "id": "more", "label": "More options", "fields": [{ "component": "input", "key": "ref", "id": "ref" }] }
```

## `dialog`

Opened with an `openDialog` trigger aimed at its `id`.

```json
{ "component": "dialog", "id": "confirm", "label": "Sure?", "closeBtn": true, "fields": [{ "component": "button", "type": "button", "id": "ok", "label": "OK" }] }
```

## `form-row`

Children side by side.

```json
{ "component": "form-row", "id": "row1", "gap": "1rem", "fields": [{ "component": "input", "key": "first", "id": "first" }, { "component": "input", "key": "last", "id": "last" }] }
```

## `form-grid`

Children in a CSS grid.

```json
{ "component": "form-grid", "id": "grid1", "columns": "1fr 1fr", "fields": [{ "component": "input", "key": "g1", "id": "g1" }, { "component": "input", "key": "g2", "id": "g2" }] }
```

## `form-actions`

The row that holds the buttons.

```json
{ "component": "form-actions", "id": "actions", "fields": [{ "component": "button", "type": "submit", "id": "go", "label": "Send" }] }
```

## `error-summary`

Lists every error with links to the fields. Opt in by adding it.

```json
{ "component": "error-summary", "id": "errors", "title": "Fix these first" }
```

## `button`

`type` is `submit`, `reset` or `button`.

```json
{ "component": "button", "type": "submit", "id": "send", "label": "Send" }
```

## `title`

`level` is 1 to 6.

```json
{ "component": "title", "id": "t1", "label": "Sign up", "level": 2 }
```

## `caption`

Plain explanatory text.

```json
{ "component": "caption", "id": "c1", "label": "We never share your email." }
```

## `divider`

```json
{ "component": "divider", "id": "d1" }
```

## `spacer`

```json
{ "component": "spacer", "id": "s1" }
```

## `list`

```json
{ "component": "list", "id": "l1", "options": ["One", "Two"] }
```

With rows, a `subtitle` and a total:

```json
{ "component": "list", "id": "payout", "subtitle": "4 payments", "options": [{ "label": "Gross", "value": "495.00 USD" }, { "label": "Fees", "value": "- 25.45 USD" }, { "label": "Expected net", "value": "469.55 USD", "prominent": true }] }
```

## `link`

```json
{ "component": "link", "id": "terms-link", "href": "https://example.com/terms", "label": "Terms" }
```

## `form-image`

```json
{ "component": "form-image", "id": "logo", "src": "/logo.png", "alt": "Logo" }
```
