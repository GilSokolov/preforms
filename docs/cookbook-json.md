# Cookbook in JSON

The recipes of the [cookbook](cookbook.md) that are form definitions, written as plain JSON: the
form a server, a CMS or a model would send. Each one is a list of fields you can paste into a
prompt or hand to `<preforms [fields]="...">` after `normalizeForm`. For what each setting means,
read the matching recipe in the cookbook and the [cheatsheet](../packages/ts/CHEATSHEET.md).

Every recipe here is checked against `form.strict.schema.json` and `validateForm` by
`packages/ts/src/schema/cookbook-json.spec.ts`, and the angular spec `cookbook-json.spec.ts`
renders them and submits two. Not repeated here, because they are Angular code and not a form
definition: the unsaved-changes guard (7), server errors after submit (8), the wizard (9), the
rich-text field (11) and the draft in `localStorage` (13). Recipe 10 is this page.

Two notes on the JSON form: give every field an `id` (`normalizeForm` fills a missing one from
`key`, but `validateForm` on raw JSON asks for it), and use operator conditions, never functions.

## 1. Login form

An email, a password of at least 8 characters, and a submit button that only sends valid data.

<!-- recipe: login -->
```json
[
  { "component": "input", "type": "email", "key": "email", "id": "email", "label": "Email", "required": true },
  { "component": "input", "type": "password", "key": "password", "id": "password", "label": "Password", "required": true, "minLength": 8 },
  { "component": "button", "type": "submit", "id": "submit", "label": "Sign in" }
]
```

## 2. Signup with matching passwords and date order

The confirmation must equal the password, and an end date must not come before the start date.
A `validate` trigger compares the field's own value with the field named by `compareTo`; put it on
the field the user fills in last.

<!-- recipe: signup -->
```json
[
  { "component": "input", "type": "email", "key": "email", "id": "email", "label": "Email", "required": true },
  { "component": "input", "type": "password", "key": "password", "id": "password", "label": "Password", "required": true, "minLength": 8 },
  { "component": "input", "type": "password", "key": "confirmPassword", "id": "confirmPassword", "label": "Confirm password",
    "triggers": [
      { "on": "input", "do": "validate",
        "validation": { "operator": "eq", "compareTo": "password", "message": "must match password" } }
    ] },
  { "component": "input", "type": "date", "key": "start", "id": "start", "label": "Start" },
  { "component": "input", "type": "date", "key": "end", "id": "end", "label": "End",
    "triggers": [
      { "on": "change", "do": "validate",
        "validation": { "operator": "gte", "compareTo": "start", "message": "must be on or after the start date" } }
    ] },
  { "component": "button", "type": "submit", "id": "submit", "label": "Create account" }
]
```

## 3. Check a username while the user types

Ask the server whether a username is free, without a request per keystroke. `$value` is the
field's value, percent-encoded; `debounce` waits until the user stops typing. The server answers
with a patch for the field: `[{ "id": "username", "errors": { "taken": { "message": "already taken" } } }]`;
an empty array means the value is fine.

<!-- recipe: username -->
```json
[
  { "component": "input", "key": "username", "id": "username", "label": "Username", "required": true,
    "triggers": [
      { "on": "change", "do": "validateAsync", "fetchUrl": "/api/check-username/$value", "debounce": 300 }
    ] },
  { "component": "button", "type": "submit", "id": "submit", "label": "Register" }
]
```

## 4. Country, then city: a dependent select

The city options come from the API when the country changes. The trigger sits on `city`, the field
that receives the data, and `source` makes it listen to `country`. The response is
`[{ "id": "nyc", "name": "New York" }, ...]`; the projection turns each item into `{ value, label }`
and sets the field's `options`.

<!-- recipe: dependent-select -->
```json
[
  { "component": "select", "key": "country", "id": "country", "label": "Country",
    "options": [{ "value": "us", "label": "United States" }, { "value": "fr", "label": "France" }] },
  { "component": "select", "key": "city", "id": "city", "label": "City", "options": [],
    "triggers": [
      { "on": "change", "source": "country", "do": "fetch", "fetchUrl": "/api/cities?country=$value",
        "mode": "patch",
        "projection": { "target": "options", "select": { "value": "id", "label": "name" } } }
    ] }
]
```

## 5. Show and hide fields by another field's value

A company name only matters for business accounts. Two `update` triggers state the outcome for each
value, so the field always follows the select.

<!-- recipe: show-hide -->
```json
[
  { "component": "select", "key": "type", "id": "type", "label": "Account type", "value": "personal",
    "options": ["personal", "business"],
    "triggers": [
      { "on": "change", "do": "update", "target": "company", "condition": "business", "state": { "hidden": false } },
      { "on": "change", "do": "update", "target": "company", "condition": "personal", "state": { "hidden": true } }
    ] },
  { "component": "input", "key": "company", "id": "company", "label": "Company", "hidden": true }
]
```

The same two triggers can drive `required` and `disabled`, and `toggle` flips properties each time
a button is pressed:

<!-- recipe: state-flags -->
```json
[
  { "component": "checkbox", "key": "contactMe", "id": "contactMe", "label": "Contact me by email",
    "triggers": [
      { "on": "change", "do": "update", "target": "contactEmail", "condition": true,
        "state": { "required": true, "disabled": false } },
      { "on": "change", "do": "update", "target": "contactEmail", "condition": false,
        "state": { "required": false, "disabled": true } }
    ] },
  { "component": "input", "type": "email", "key": "contactEmail", "id": "contactEmail", "label": "Email", "disabled": true },
  { "component": "input", "key": "notes", "id": "notes", "label": "Notes" },
  { "component": "button", "type": "button", "key": "lockNotes", "id": "lockNotes", "label": "Lock notes",
    "triggers": [{ "on": "click", "do": "toggle", "target": "notes", "toggle": ["disabled"] }] },
  { "component": "button", "type": "submit", "id": "submit", "label": "Save" }
]
```

## 6. Order lines with subtotals and a total cap

Rows of items with a price and quantity, a subtotal per row, and a limit on the total. `for` lists
the fields that make the subtotal recalculate; the aggregates look at all rows together.

<!-- recipe: order-lines -->
```json
[
  { "component": "array", "key": "items", "id": "items", "addButton": true, "removeButton": true,
    "fields": [
      { "component": "input", "key": "name", "id": "name", "label": "Item" },
      { "component": "number", "key": "price", "id": "price", "label": "Price" },
      { "component": "number", "key": "qty", "id": "qty", "label": "Quantity" },
      { "component": "output", "key": "subtotal", "id": "subtotal", "calculation": "Number(price) * Number(qty)", "for": ["price", "qty"] }
    ],
    "aggregates": [
      { "action": "product", "field": ["price", "qty"], "operator": "lte", "value": 2000, "message": "total cannot exceed $2000" },
      { "action": "unique", "field": "name" }
    ] },
  { "component": "button", "type": "submit", "id": "submit", "label": "Place order" }
]
```

## 12. Autosave a draft

Save what the user has typed every so often, without errors on a half-filled form. A `submit`
trigger with `skipValidation` submits without validating; with `on: "change"` and a `debounce` it
fires once the user pauses. Handle it in `(submitted)`: a draft has `validated: false`, the real
submit does not.

<!-- recipe: autosave -->
```json
[
  { "component": "input", "key": "title", "id": "title", "label": "Title",
    "triggers": [{ "on": "change", "do": "submit", "skipValidation": true, "debounce": 800 }] },
  { "component": "input", "key": "body", "id": "body", "label": "Body", "required": true },
  { "component": "button", "type": "submit", "id": "submit", "label": "Publish" }
]
```
