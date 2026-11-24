# Migrating from Reactive Forms

This page maps what you write with Angular's `FormGroup` API onto Preforms, side by side. Read
[Concepts](concepts.md) first if "trigger" and "projection" are new words.

## Should you migrate?

Preforms pays off when behavior (loading options, async checks, showing and hiding, cross-field
rules) can live in the form definition, or when the form comes from a server. A fixed form that
you want typed down to each control is better left in Reactive Forms: `Preforms<T>` takes the
value type from you, and the field list is runtime data, so nothing is inferred from it. The
[README comparison](../README.md) has the full table, and you can migrate one form at a time.

## The big change

Reactive Forms builds a `FormGroup` in code and binds each control in the template. Preforms takes
a list of field objects and builds the group, the controls and the markup for you. You no longer
hold a `FormGroup`: `<preforms>` keeps it to itself, and you reach the form through its outputs,
its `state` signals and a handle.

## A whole form, before and after

Reactive Forms:

```ts
@Component({
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="signIn()">
      <label>Email <input formControlName="email" type="email" /></label>
      @if (form.controls.email.touched && form.controls.email.errors) {
        <small>Enter a valid email</small>
      }
      <label>Password <input formControlName="password" type="password" /></label>
      <button [disabled]="form.invalid">Sign in</button>
    </form>
  `,
})
export class LoginComponent {
  form = new FormGroup({
    email: new FormControl("", [Validators.required, Validators.email]),
    password: new FormControl("", [Validators.required, Validators.minLength(8)]),
  });

  signIn() {
    if (this.form.valid) this.http.post("/api/login", this.form.value).subscribe();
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
  fields = [
    new Email(),
    new Password({ minLength: 8 }),
    new SubmitButton("Sign in"),
  ];

  signIn(value: Record<string, unknown>) {
    this.http.post("/api/login", value).subscribe();
  }
}
```

`(submittedData)` fires only when the form is valid, so the `if (this.form.valid)` check goes away.
The labels, the error text and the disabled state are the renderer's job. `Email` and `Password`
are required by default (their constructors default `required` to true), and `Email` brings its
own email check.

## Concept map

| Reactive Forms | Preforms |
|---|---|
| `new FormControl(value)` | A field model with a `key` and a `value`: `new TextField({ key: "city", value: "Paris" })` |
| `new FormGroup({...})` | The `fields` list. The group is built for you |
| `formControlName="email"` in the template | Nothing. The renderer binds each field |
| `FormArray` | `FieldArray`, with add and remove buttons, row templates and aggregates |
| `form.value` | `(submittedData)` on submit, `(valueChange)` or `[(value)]` while editing, `f.state.value()` as a signal |
| `form.valid`, `dirty`, `touched`, `pending` | `f.state.valid()`, `dirty()`, `touched()`, `pending()` signals |
| `form.patchValue({...})` / `setValue` | `[value]="{ city: 'Paris' }"`, or a trigger with `do: "update"` |
| `form.reset()` | A `ResetButton` field, a `reset` trigger, or a new `[value]` (reset goes back to the values passed through `[value]`) |
| `form.disable()` | `[disabled]="saving"` on `<preforms>` |
| `control.setErrors({...})` from a server reply | `f.setErrors({ email: "is already taken" })`, with `clearErrors()` |
| `control.valueChanges.subscribe(...)` | A trigger, or `@FormFieldEvent({ type: "change", field: "email" })` inside a custom field |
| `form.markAllAsTouched()` | `touchAll()` on the form handle or the service |
| `ControlValueAccessor` | A custom field model plus component, or a control that follows the Signal Forms contract (a `value` `model()`) |

## Validators

Built-in validators become field settings:

| Reactive Forms | Preforms |
|---|---|
| `Validators.required` | `required: true` |
| `Validators.minLength(8)`, `maxLength(20)` | `minLength: 8`, `maxLength: 20` |
| `Validators.min(1)`, `max(10)` | `min: 1`, `max: 10` |
| `Validators.pattern(/^\d+$/)` | `pattern: [/^\d+$/, "digits only"]` (a regex or string, and the message) |
| `Validators.email` | The `Email` field |

Error text comes from a table of messages, one function per rule, so there is no template `@if`
per error. The pattern rule carries its own message, as above. When a form is written as JSON, a
pattern is a string.

### Cross-field rules

A group validator that compares two controls becomes a `validate` trigger on one of the fields:

```ts
// Reactive Forms
form = new FormGroup(
  { password: new FormControl(""), confirm: new FormControl("") },
  { validators: (g) => g.value.password === g.value.confirm ? null : { mismatch: true } },
);
```

```ts
// Preforms
new Password({ key: "password", minLength: 8 }),
new Password({
  key: "confirmPassword",
  triggers: [
    {
      on: "input",
      do: TriggerAction.VALIDATE,
      validation: { operator: "eq", compareTo: "password", message: "must match password" },
    },
  ],
}),
```

The error shows on `confirmPassword`, not on the group, which is usually where you wanted it.
There are 14 operators (`eq`, `gt`, `gte`, `in`, `matches`, `empty`...), and `compareTo` takes a
dot path.

### Async validators

```ts
// Reactive Forms
new FormControl("", { asyncValidators: [uniqueUsername(this.http)], updateOn: "blur" });
```

```ts
// Preforms
new UserName({
  triggers: [
    {
      on: "change",
      do: TriggerAction.VALIDATE_ASYNC,
      fetchUrl: "/api/check-username/$value",
      debounce: 300,
    },
  ],
});
```

The URL is built from the field's value and percent-encoded, a newer request cancels one still in
flight, and `pending()` is true while the check runs. The server answers with the errors to show
(see "Server Errors After Submit" in the README); check that reply shape before you port a
validator that returns custom error keys, because the field shows what the server sent, not an
error key you map in a template.

### A validator that only code can express

A validator function has no field setting. There are two routes: a `validate_async` trigger that asks
your server, or a custom field type registered with `validators` or `asyncValidators`
(`DynamicFormRegistry.register(type, loader, { validators })`), which takes Angular `ValidatorFn`s. If you have many of these, say so in an issue: it would shape what Preforms
adds.

## Reacting to changes

The usual Reactive Forms pattern is a `valueChanges` subscription that patches another control.
That becomes a trigger on the field that changes:

```ts
// Reactive Forms: show "company" only for business accounts
form.controls.type.valueChanges.subscribe((type) => {
  type === "business" ? form.controls.company.enable() : form.controls.company.disable();
});
```

```ts
// Preforms
new SelectField({
  key: "type",
  options: [{ value: "personal", label: "Personal" }, { value: "business", label: "Business" }],
  triggers: [
    { on: "change", do: TriggerAction.UPDATE, target: "company", condition: "business", state: { hidden: false } },
    { on: "change", do: TriggerAction.UPDATE, target: "company", condition: "personal", state: { hidden: true } },
  ],
}),
new TextField({ key: "company", hidden: true }),
```

Two `update` triggers say the state outright for each value. `toggle` flips the listed
properties every time its trigger fires, so use it for a button and use `update` when the state
should follow a value.

Dependent options (a `valueChanges` plus an HTTP call plus `setValue`) are one `fetch` trigger with
a projection, shown in [Concepts](concepts.md#all-four-together).

## Arrays

`FormArray` plus a `FormGroup` factory plus add and remove methods becomes:

```ts
new FieldArray({
  key: "items",
  addButton: true,
  removeButton: true,
  fields: [new TextField({ key: "name" }), new NumberField({ key: "qty" })],
  aggregates: [Aggregate.unique("name")],
});
```

The value is an array of row objects, as `FormArray` of groups gives you. Rules over all rows
(`sum`, `count`, `avg`, `product`, `unique`) are `aggregates`, where Reactive Forms makes you write
an array validator.

## Things that do not carry over

- **No `FormGroup` in your hands.** You cannot call `form.get("a.b")` or add a control from the
  outside. Change the `fields` input, use `[value]`, or use a trigger.
- **No `updateOn`.** Choose the event on a trigger (`input`, `change`, `blur`) and add `debounce`.
- **No `ControlValueAccessor` for the whole form.** `<preforms>` cannot be used as a control
  inside another form.
- **Typing is manual.** `Preforms<Login>` states the value shape, and nothing checks it against
  the field list.

## A migration order that works

1. Pick one form with simple validators and port it as shown above.
2. Replace its `valueChanges` subscriptions with triggers, one at a time.
3. Move cross-field group validators to `validate` triggers.
4. Last, move whatever loads data (options, defaults) to `fetch` triggers with projections.

Reactive Forms and Preforms forms can live in the same app and the same page.

## Where next

- [Concepts](concepts.md)
- [README](../README.md): forms from JSON, server errors, form state as signals
- [Accessibility](accessibility.md) and [Security](security.md)
