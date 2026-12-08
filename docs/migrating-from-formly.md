# Migrating from Formly

This page maps what you write with [ngx-formly](https://formly.dev) onto Preforms, side by side.
Read [Concepts](concepts.md) first if "trigger" and "projection" are new words. The Formly code
below is the usual v6 style (`props`, `expressions`, `fieldGroup`); check it against the
version you run.

## Should you migrate?

Both turn a list of field objects into a form. They differ in where behavior lives.

- **Formly** keeps behavior in strings and functions on the field config
  (`hideExpression`, `expressions`, `validators`, `hooks`), reads and writes a `model` object you
  own, and draws fields through types and wrappers.
- **Preforms** keeps behavior in data: a field lists its `triggers` (`on` an event, `do` an
  action), and the whole form, behavior included, is plain JSON that a server or a model can
  send. Expressions are interpreted by a sandbox, never compiled with `new Function` or `eval`.

Preforms pays off when forms come from a server or a model, when you want behavior you can
store and diff, or when you want the built-in checks (`validateForm`, a JSON Schema). Formly
pays off when you rely on its wrapper system, `model` mutation or the many UI packages built
for it. You can migrate one form at a time.

## A whole form, before and after

Formly:

```ts
@Component({
  imports: [ReactiveFormsModule, FormlyModule, FormlyBootstrapModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="signIn()">
      <formly-form [form]="form" [fields]="fields" [model]="model"></formly-form>
      <button type="submit" [disabled]="form.invalid">Sign in</button>
    </form>
  `,
})
export class LoginComponent {
  form = new FormGroup({});
  model = { email: "", password: "" };
  fields: FormlyFieldConfig[] = [
    { key: "email", type: "input", props: { label: "Email", type: "email", required: true } },
    { key: "password", type: "input", props: { label: "Password", type: "password", required: true, minLength: 8 } },
  ];

  signIn() {
    if (this.form.valid) this.http.post("/api/login", this.model).subscribe();
  }
}
```

Preforms:

```ts
@Component({
  imports: [Preforms],
  providers: [provideNativeForms()],
  template: `<preforms [fields]="fields" (submittedData)="signIn($event)" />`,
})
export class LoginComponent {
  fields = [new Email(), new Password({ minLength: 8 }), new Submit("Sign in")];

  signIn(value: Record<string, unknown>) {
    this.http.post("/api/login", value).subscribe();
  }
}
```

There is no `FormGroup` and no `model` to hold: `<preforms>` keeps the group, and you get the
value from `(submittedData)` (only when valid), `(valueChange)` or `[(value)]`. The field list
can also be JSON:

```json
[
  { "component": "input", "type": "email", "key": "email", "id": "email", "label": "Email", "required": true },
  { "component": "input", "type": "password", "key": "password", "id": "password", "label": "Password", "required": true, "minLength": 8 },
  { "component": "button", "type": "submit", "label": "Sign in" }
]
```

## Concept map

| Formly | Preforms |
|---|---|
| `FormlyFieldConfig` | A field model (`TextField`, `Select`...) or its JSON, with a `component` name |
| `type: "input"` | `component: "input"` (class `TextField`) |
| `props: { label, required, minLength }` | The same settings on the field itself: `label`, `required`, `minLength` |
| `props.type: "email"` | `type: "email"`, or the `Email` class |
| `props.options` | `options: ["a", "b"]` or `[{ value, label }]` |
| `defaultValue` | `value` |
| `model` | `[value]` in, `(valueChange)` or `[(value)]` out |
| `fieldGroup` | `FieldGroup`: an object in the value, with `fields` |
| `fieldGroup` with no `key` (layout only) | `FormRow`, `FormGrid`, `Fieldset` or `Details` |
| `type: "repeat"` with `fieldArray` | `FieldArray`: rows, add and remove, `minItems`, `maxItems` |
| `className` | `className` |
| `FormlyModule.forRoot({ types })` | `@PreformsElement({ component: "name" })` on a component |
| Wrappers (`wrappers: ["form-field"]`) | The renderer draws label, hint and error. Another look is a custom component or theming ([docs/theming.md](theming.md)) |
| `form.valid`, `form.value` | `f.state.valid()`, `f.state.value()` signals, or the outputs |

## Dynamic behavior

### Show and hide

Formly:

```ts
{ key: "company", type: "input", props: { label: "Company" }, hideExpression: "!model.isBusiness" }
```

Preforms: the controlling field says what happens when it changes.

```ts
new Checkbox({
  key: "isBusiness",
  id: "isBusiness",
  triggers: [
    { on: "change", do: "toggle", target: "company", toggle: ["hidden"], condition: { operator: "eq", value: false } },
  ],
}),
new TextField({ key: "company", id: "company", hidden: true }),
```

`target` is a field `id`. Use `update` with `state: { hidden: false }` when the flag should follow
the value instead of flipping each time ([docs/cookbook.md](cookbook.md) has both).
`required` and `disabled` work the same way, in place of Formly's
`expressions: { "props.required": "model.isBusiness" }`.

### Validators

| Formly | Preforms |
|---|---|
| `props.required`, `minLength`, `maxLength`, `min`, `max`, `pattern` | The same names as field settings |
| `validators: { validation: ["email"] }` | The `Email` field, or `type: "email"` |
| A custom `validation` function | A `validate` trigger ([below](#cross-field-rules)), or a custom field |
| `asyncValidators` | A `validateAsync` trigger with a `fetchUrl` |
| `validation: { messages: {...} }` | `providePreformsValidationMessages(...)`, one function per rule |

### Cross-field rules

Formly puts a group validator on the parent. Preforms puts a `validate` trigger on the field
that shows the error:

```ts
new Password({ key: "password", id: "password", minLength: 8 }),
new Password({
  key: "confirmPassword",
  id: "confirmPassword",
  triggers: [
    { on: "input", do: "validate", validation: { operator: "eq", compareTo: "password", message: "must match password" } },
  ],
}),
```

### Options from a server

Formly takes an `Observable` in `props.options`:

```ts
{ key: "country", type: "select", props: { options: this.http.get<Option[]>("/api/countries") } }
```

Preforms describes the request, so it stays data:

```ts
new Select({
  key: "country",
  options: [],
  triggers: [
    {
      on: "init",
      do: "fetch",
      fetchUrl: "/api/countries",
      mode: "patch",
      projection: { target: "options", select: { value: "id", label: "name" } },
    },
  ],
}),
```

For a request whose URL depends on another field, put `{key}` in `fetchUrl`. Which hosts a form may
reach is set in the app with `providePreformsFetchPolicy` ([docs/security.md](security.md)).

### Computed values

Formly: `expressions: { "model.total": "model.price * model.qty" }`. Preforms: an `OutputField`
with a sandboxed `calculation` and the keys it reads in `for`:

```ts
new OutputField({ key: "total", for: ["price", "qty"], calculation: "Number(price) * Number(qty)" })
```

## What does not carry over

- **`hooks`** (`onInit`, `onChanges`) and functions on the config. Preforms has no per-field
  lifecycle hooks; use a trigger (`on: "init"`, `on: "change"`) or `@FieldEvent` in a custom field.
- **Wrappers.** There is no wrapper chain; the renderer draws the field, and a different look
  is a custom component.
- **Mutating `model`.** The form owns its value. Read it from the outputs; set it with `[value]`
  or an `update` trigger.
- **Formly UI packages.** Preforms ships a native HTML renderer and a Material one.
  [docs/field-matrix.md](field-matrix.md) says which renderer draws which field.
- **Expression strings with arbitrary JavaScript.** Preforms expressions are a small
  sandboxed language ([docs/security.md](security.md) lists what you can write).

## A migration order that works

1. Render one existing Formly form with `<preforms>` next to it, from the same field data.
2. Move static settings first (`label`, `required`, `options`); they keep their names.
3. Turn each `hideExpression` and `expressions` into a trigger, one at a time.
4. Move validators; cross-field ones become `validate` triggers.
5. Run `validateForm(form)` ([docs/repair-loop.md](repair-loop.md)); it finds a trigger aimed at a
   missing id and the other mistakes a renderer ignores quietly.
