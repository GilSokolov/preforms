# Troubleshooting

Problems people hit, with the cause and the fix. Each entry names the message or symptom first.
It starts from what the code and the checks report, so add a row when a real issue turns up.

**First step for any form that misbehaves:** run `validateForm(form)` (or
`npx @preforms/ts validate form.json`). It finds a trigger aimed at a missing id, a keyed field
with no `id`, an unknown component and a bad `{placeholder}`, each with a path and a fix. In a
development build `<preforms>` runs it for you and logs what it finds. Add `[debug]="true"` to
log every trigger and what became of it.

## `Unknown field type: <name>`

No component is registered for that `component` name. Either the renderer is not provided
(add `provideNativeForms()` or `provideMaterialForms()` to the app's providers), or the name is
wrong or a custom one you did not register (`@PreformsElement({ component: "<name>" })`, or
`providePreformsLazyFields` for a lazy one). The `Meter` model has no renderer yet.
[docs/field-matrix.md](field-matrix.md) says which renderer draws what. Use one renderer per
app.

## A trigger does nothing

Almost always an id problem. A trigger finds fields by `id`, not `key`:

- `target` or `source` names an id no field has (`validateForm` reports
  `unknown-trigger-target` and `unknown-trigger-source`).
- The field has a `key` but no `id` (`missing-id`). Class-built fields get an id from the key;
  raw JSON does not until `normalizeForm` runs.
- A `fetch`, `validateAsync` or `load` trigger sits on the wrong field: these change the field
  that owns them and ignore `target` (`fetch-target-ignored`).
- A `condition` names a key that does not exist (`unknown-condition-field`), so it never passes.

## `Preforms blocked a request to "<url>"`

The fetch policy refused the URL. With `providePreformsFetchPolicy({ allowedHosts: [...] })`
only those hosts may be reached; with `[trusted]="false"` and no policy, nothing may be, not
even a relative URL. Add the host (and `allowRelative: true` for same-origin paths).
[docs/security.md](security.md) has the details.

## Fields from a server are missing, or a console error says one was removed

`[trusted]="false"` removes what an untrusted form must not render: a field whose `component`
is not built in, and an `iframe`, `form-image` or `link` whose URL the policy does not allow.
Each removal is reported with `console.error`. A form over 500 fields, or nested more than 12
levels, is rejected whole, and an `array` holds at most 100 rows.

## A field looks stale after a trigger changed it

Field state is changed in place and the service refreshes the root view only, so a component
that sets `ChangeDetectionStrategy.OnPush` will not redraw. Leave field components on the
default strategy. This is why the library's own field components do.

## The value has strings where I expected numbers or booleans

Numbers and booleans are typed by the field, not the JSON. Use `component: "number"` (or
`type: "number"`) for a number and `checkbox` or `toggle` for a boolean. A plain `input` holds
a string.

## A `calculation` shows nothing

`OutputField.calculation` is a sandboxed expression, not JavaScript: no `eval`, only the
documented operators and functions. Check `for` lists the keys it reads, and inside an array
row use the row's own field names. [docs/security.md](security.md) lists what you can write.

## My form from a model fails `validateForm`

Feed the issues back to the model; each has a `fix`. [docs/repair-loop.md](repair-loop.md) shows
the loop. Common ones: a function in the JSON (`function-value`, use a JSON `condition` or a
`calculation` string), a duplicate `id` or `key`, and a `select` with no `options`.

## Still stuck

Open an issue with the form (code or JSON), the package versions, and what you saw. For a
security problem use the private route in [SECURITY.md](../SECURITY.md).
