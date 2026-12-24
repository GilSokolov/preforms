# Preforms

[![npm](https://img.shields.io/npm/v/@preforms/angular?label=%40preforms%2Fangular)](https://www.npmjs.com/package/@preforms/angular)
[![npm](https://img.shields.io/npm/v/@preforms/ts?label=%40preforms%2Fts)](https://www.npmjs.com/package/@preforms/ts)
[![CI](https://img.shields.io/github/actions/workflow/status/GilSokolov/preforms/ci.yml?branch=main&label=CI)](https://github.com/GilSokolov/preforms/actions/workflows/ci.yml)
[![license](https://img.shields.io/npm/l/@preforms/angular)](https://github.com/GilSokolov/preforms/blob/main/LICENSE)
[![@preforms/ts size](https://img.shields.io/bundlejs/size/@preforms/ts?label=%40preforms%2Fts%20gzip)](https://bundlejs.com/?q=@preforms/ts)
[![docs](https://img.shields.io/badge/docs-preforms.dev-blue)](https://preforms.dev)

**Define fields. Attach triggers. Let the form handle the rest.**

A **TypeScript-first** form engine for Angular that makes complex forms feel simple.

- Async validation? One trigger.
- Dependent selects from an API? One projection.
- Dynamic cart validation? One aggregate.
- Lazy-loaded custom fields? Built in.
- A Pokémon battle powered by form state? Somehow, yes.

**[Full docs and examples →](https://preforms.dev/)**

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/GilSokolov/preforms/tree/main/examples/stackblitz-login?file=src%2Fmain.ts) a 10-line login form, running in your browser.

## Quick Start

In an Angular CLI app, one command installs both packages and registers the native
renderer in your root providers (`--renderer material` for Angular Material):

```sh
ng add @preforms/angular
```

Or install by hand:

```sh
npm i @preforms/ts @preforms/angular
```

Install the Preforms packages for Angular apps: `@preforms/ts` defines the field
models and trigger types, while `@preforms/angular` renders them. Array fields
reorder with up and down buttons, so there is no extra dependency.

```ts
import { Component } from "@angular/core";
import { Preforms } from "@preforms/angular/core";
import { provideNativeForms } from "@preforms/angular/native";
import { Email, Password, Submit } from "@preforms/ts";

@Component({
  selector: "app-login",
  imports: [Preforms],
  providers: [provideNativeForms()],
  template: `<preforms [fields]="fields" />`,
})
export class LoginComponent {
  fields = [new Email(), new Password(), new Submit("Sign in")];
}
```

## Read the Value

Listen to `(submittedData)`. It emits the form value, keyed by each field's `key`,
only when the form is valid.

```ts
@Component({
  selector: "app-login",
  imports: [Preforms],
  providers: [provideNativeForms()],
  template: `<preforms [fields]="fields" (submittedData)="signIn($event)" />`,
})
export class LoginComponent {
  fields = [new Email(), new Password(), new Submit("Sign in")];

  signIn(value: Record<string, unknown>) {
    console.log(value); // { email: "...", password: "..." }
  }
}
```

`(submitted)` emits the same payload plus a `FormData` copy and the form's
`action` and `method`. `(fieldChange)` fires on every field event.

## Error Summary

Add `errorSummary` to list every error after a failed submit. It puts an `ErrorSummary` field at the top of the form; the list takes focus, and each entry links to its field, so keyboard and screen-reader users learn that the submit failed and where. Entries drop out as the user fixes them. It is off by default.

```html
<preforms [fields]="fields" errorSummary errorSummaryTitle="Please fix these" />
```

When the form comes from a server, let the definition decide: add an `ErrorSummary` field (`new ErrorSummary("Please fix these")`) wherever the box should sit. The field has a native and a Material renderer. Its presence turns the summary on, so the `errorSummary` input is not needed; if the fields already hold one, the input adds nothing.

## Set Initial Values

Give a field its own `value`, or patch several at once with `[value]`:

```ts
import { Email, Submit, TextField } from "@preforms/ts";

fields = [
  new Email("ann@example.com"), // a field's own initial value
  new TextField({ key: "city" }),
  new Submit("Save"),
];
```

```html
<preforms [fields]="fields" [value]="{ city: 'Paris' }" />
```

`[value]` and `[fields]` can be bound in either order. Reset restores the values
passed through `[value]`, on top of each field's own `value`.

## Unsaved Changes

`Preforms.dirty` is true once the user edits a value, and false again after a reset, a
successful submit, or a new `[value]`. Two opt-ins build on it:

```ts
// routes: ask before leaving the page (needs @angular/router)
import { canDeactivatePreforms, HasPreforms } from "@preforms/angular/router";

{ path: "edit/:id", component: EditPage, canDeactivate: [canDeactivatePreforms] }

class EditPage implements HasPreforms {
  @ViewChild(Preforms, { static: true }) preforms!: Preforms; // what the guard reads
}
```

```html
<!-- also ask before the tab closes or reloads -->
<preforms [fields]="fields" warnOnUnload />
```

A clean form leaves without a prompt. A dirty one asks `window.confirm("Discard your
changes?")`. To show your own dialog, use `providePreformsLeaveConfirm`; your function returns a
`boolean`, an `Observable<boolean>` or a `Promise<boolean>`:

```ts
providePreformsLeaveConfirm(() =>
  inject(MatDialog).open(DiscardDialog).afterClosed(), // true leaves, false stays
)
```

`warnOnUnload` shows the browser's own generic dialog (its text cannot be changed). The
listener exists only while the form is dirty.

## Server Errors After Submit

A `validateAsync` trigger already shows the errors a server replies with. When the
app sends the form itself (from `(submittedData)`) and the server rejects it, push the
errors in:

```ts
this.http.post("/api/signup", data).subscribe({
  error: (err) => {
    const left = this.f.setErrors(err.error.fields); // { email: "is already taken" }
    if (left.length) this.banner = left.join(", ");  // keys that matched no field
  },
});
```

Keys are field `name`s (or `id`s). Each message shows at once, whatever `errorTiming` is,
appears in the error summary, and goes away when the user edits that field. A field's own
rule errors stay. `clearErrors()` removes the server errors.

## Form State as Signals

`Preforms.state` holds read-only signals, so they work in `computed()`, `effect()` and
`OnPush` templates:

```ts
@ViewChild(Preforms) f!: Preforms<Login>;
canSave = computed(() => this.f.state.valid() && this.f.state.dirty());
```

| Signal | Is |
|---|---|
| `value()` | the values, shaped like `submittedData` (an empty field is `null`) |
| `valid()` | no field has an error (false while an async check is pending) |
| `dirty()` | the user changed a value since the form was built, filled, reset or submitted |
| `touched()` | the user left a field, or a submit was attempted |
| `pending()` | an async validation is in flight |

They follow the form when `fields` or `schema` change and it is rebuilt.

In a template, a ref gives you the same handle without a `@ViewChild`:

```html
<preforms #f="preforms" [fields]="fields" />
<button [disabled]="!f.state.valid()">Next</button>
```

## Reacting to the Form from Inside It

`<preforms>` gives its own subtree a `FormService` and an event bus, and keeps the
underlying `FormGroup` to itself. A custom field component (anything under `<preforms>`)
reacts and reads through these instead:

```ts
export class StepNoteComponent extends BaseFieldComponent<FormControl<string>, StepNote> {
  private readonly form = inject(FormService);

  // One field's changes, in place of `group.get("email").valueChanges`.
  @FieldEvent({ type: FieldEventType.INPUT, field: "email" })
  onEmail(e: FieldEventData) { /* e.value */ }

  // The whole form's lifecycle.
  @FormEvent("becomeDirty")
  onDirty() { /* first edit */ }

  check() {
    this.form.touchAll();                      // show every error, no submit
    return this.form.fieldState("email")?.valid;
  }
}
```

`@FormEvent` types that carry a field name use it as `fieldKey`:

| Event | Fires | Payload |
|---|---|---|
| `change` | a field's value changed (typing, a trigger, `update()`) | `fieldKey`, `value` |
| `focus`, `blur` | a field gained or lost focus | `fieldKey` |
| `becomeDirty` | the form's first edit | none |
| `becomePristine` | the form went back to clean (reset, a successful submit, a new `[value]`) | none |
| `reset`, `submit` | after a reset, after a valid submit | none |

`touchAll()` marks every field touched, so each shows its error under the default
`errorTiming`, without submitting or making the form dirty. It does not count as a
submit attempt, so `errorTiming="submit"` still waits for a real submit.

`fieldState(idOrName)` returns a copy of one field's state, or `undefined`:
`{ id, name, value, errors, valid, pending, touched, dirty, disabled }`. Changing the
copy leaves the form alone. It is a snapshot, not a stream; use `@FieldEvent` to
follow changes.

The page that hosts `<preforms>` cannot inject the service, so the handle has the same
two methods, `f.touchAll()` and `f.fieldState("email")`, next to `state` (above),
`setErrors` and the outputs. The decorators can work there too: add
`providers: [PreformsEventService]` to the page and extend `FormHost`, and `<preforms>` shares
that bus.

## Two-Way Value

`[(value)]` keeps a property or signal in step with the form:

```html
<preforms [fields]="fields" [(value)]="draft" />
<p>{{ draft() | json }}</p>   <!-- draft = signal({}) -->
```

`valueChange` fires after every change (typing, a trigger, a reset) with the same shape
as `submittedData`. Handing the value back does not reset the form: a `[value]` equal to
the current values is ignored, so `dirty` stays true. Set the signal to something
different and the form is replaced with it, clean, as with a plain `[value]`.

## Disable or Lock the Whole Form

```html
<preforms [fields]="fields" [disabled]="saving" />   <!-- nothing is interactive -->
<preforms [fields]="fields" [readonly]="viewMode" /> <!-- visible, focusable, not editable -->
```

`disabled` disables every control. A field that is disabled in its own config stays
disabled when the form is enabled again. Angular reports all values while every control is
disabled, but leaves a disabled control out once the others are enabled.

A server can disable the form itself with `"disabled": true` next to `fields`, for
`[schema]`, even when the `[disabled]` input is off.

`readonly` keeps the values and the submit, and stops edits: text fields become
read-only, and checkboxes, radios and selects ignore clicks and keys (they carry
`aria-readonly` where the role allows it). Each field host also gets `data-readonly`
for styling. Material select, radio, checkbox and toggle are `inert` instead, so they
cannot be focused. A repeating list (`array`) disables its add, remove and move buttons.

A server can lock the form itself with `readonly` next to `fields`, for `[schema]`. It
locks even when the `[readonly]` input is off:

```json
{ "readonly": true, "fields": [{ "component": "input", "type": "text", "key": "name" }] }
```

## Why It Feels Different

A field can declare behavior, not just shape:

```ts
new UserName({
  required: true,
  triggers: [
    {
      on: FieldEventType.CHANGE,
      do: TriggerAction.VALIDATE_ASYNC,
      fetchUrl: "/api/check-username/$value",
    },
  ],
});
```

That field validates itself through the form engine. No component subscription,
no custom validator class, no state glue.

Add `debounce: 300` (milliseconds) to the trigger to wait until the user stops typing: only the
last value is sent. `debounce` works on any trigger, and a pending one is dropped when the form is
destroyed. A newer request from the same trigger cancels the one still in flight, so a slow old
answer can never overwrite a newer one.

## API Data Becomes Form State

```ts
triggers: [
  {
    on: FieldEventType.INIT,
    do: TriggerAction.FETCH,
    fetchUrl: "https://pokeapi.co/api/v2/type/", // yes, really
    mode: "patch",
    projection: {
      target: "options", // field prop to patch
      source: "results", // API returns { results: [...] }
      select: {
        // shape each result however you need
        value: "url",
        label: "name",
      },
    },
  },
];
```

Fetch remote data on init, project it into the shape the field needs,
and patch the form before the user touches anything.

## Dynamic Arrays Can Validate Themselves

```ts
new FieldArray({
  key: "items",
  addButton: true,
  removeButton: true,
  fields: [
    new NumberField({ key: "price" }),
    new NumberField({ key: "qty" }),
    new OutputField({
      key: "subtotal",
      calculation: "Number(price) * Number(qty)",
      for: ["price", "qty"],
    }),
  ],
  aggregates: [
    // Multiplies price * qty for each row, then validates the cart total.
    Aggregate.product({
      field: ["price", "qty"],
      operator: "lte",
      value: 2000,
      message: "total cannot exceed $2000",
    }),
    Aggregate.unique("name"),
  ],
});
```

Rows can be added and removed, subtotals recalculate per row, and aggregate rules
still validate the whole array.

## Controls Written for Signal Forms

A component that follows the Signal Forms control contract (a `value` `model()`, plus any
of the optional `disabled`, `readonly`, `errors`, `invalid`, `touched`, `required` and
`name` inputs) works as a Preforms field without knowing about Preforms. Register it by
name, then point a `ValueControl` at that name:

```ts
@Component({ selector: "star-rating", template: `...` })
class StarRating {
  readonly value = model(0);
  readonly disabled = input(false);
  readonly errors = input<readonly { kind: string }[]>([]);
}

// providers
import { providePreformsValueControls } from "@preforms/angular/value-control";
providePreformsValueControls({ "star-rating": StarRating });

// fields
new ValueControl({ key: "stars", label: "Rating", control: "star-rating", value: 3 });
```

The form value goes into `value`, and a change made in the component is written back and
marks the field dirty. An input the component does not declare is skipped. `errors` holds
`{ kind, message? }` entries, one per failing rule. Because the control is a name, a form
built on a server can use it. The contract is matched by shape, so nothing imports the
experimental `@angular/forms/signals`.

## Inside an Existing Reactive Form

`<preforms>` can be a control of a form you already have, with `formControlName`,
`formControl` or `ngModel`. Import the directive:

```ts
import { PreformsControlValueAccessor } from "@preforms/angular/forms-interop";

// imports: [Preforms, ReactiveFormsModule, PreformsControlValueAccessor]
```

```html
<form [formGroup]="order" (ngSubmit)="save()">
  <preforms formControlName="address" [fields]="addressFields" />
  <button>Save</button>
</form>
```

The control's value is the whole sub-form's value. It is invalid while the sub-form is
invalid or pending, `disable()` disables every field, and moving focus out of the
sub-form marks it touched. `setValue(null)` or `reset()` puts the sub-form back to its
own initial values.

HTML does not allow a form inside a form (server rendering drops the inner tag), so in
this mode `<preforms>` draws a `<div role="group">` instead of a `<form>`. That changes
two things: a submit button inside it only shows the fields' errors, and the outer form
does the submitting; a reset button resets the sub-form, not the outer form. You can set
the same mode yourself with `<preforms embedded>`.

## Server Rendering

`<preforms>` renders on the server (checked with `@angular/platform-server`): the form
and its initial values are in the server HTML. Triggers wait for the browser. A `FETCH`
on `init` is not sent during server rendering, so it goes out once, after hydration,
and there is no duplicate request. The cost is that a field filled by that fetch, such
as a select's options, is empty in the server HTML until the answer arrives.

## JSON Schema for Forms Built on a Server

`@preforms/ts` ships a JSON Schema for the form definition, so a server, an editor or an
LLM can check a form before it is sent:

```json
{ "$schema": "./node_modules/@preforms/ts/schema/form.schema.json", "fields": [] }
```

It is also importable as `@preforms/ts/form.schema.json`. It checks the shape of every
field, option, pattern, icon and trigger (a `fetch` trigger needs `fetchUrl`, and so on),
and the settings the built-in fields need (`captcha` needs `provider` and `siteKey`).
Properties it does not know are allowed, so custom fields keep working.

## Check a Form Before You Render It

`validateForm` reads a form definition, built from classes or parsed from JSON, and lists the
mistakes the renderer would ignore quietly:

```ts
import { validateForm } from "@preforms/ts";

const issues = validateForm(form); // [] when there is nothing to report
// [{ path: "fields[1].triggers[0].target", code: "unknown-trigger-target",
//    severity: "error", message: "...", fix: "..." }]
```

| Code | Severity | Means |
|---|---|---|
| `unknown-component` | error | A `component` the shipped renderers do not draw (the meter has a model but no renderer). Pass `{ components: ["rating"] }` for your own field types |
| `missing-id` | error | A field with a `key` and no `id`. Triggers, `setErrors` and the error summary find fields by id; class-built fields get one from the key |
| `duplicate-id`, `duplicate-key` | error | Two fields share an id or a key where they sit: the form, a group, or an array row (radio inputs of one group may share a key) |
| `unknown-trigger-target`, `unknown-trigger-source` | error | No field has that id, so the trigger changes nothing or never fires |
| `unknown-placeholder` | error | A `{name}` in a trigger URL matches no field key, so it is sent as written |
| `fetch-target-ignored` | warning | A `fetch`, `validateAsync` or `load` trigger sets `target`; it changes the field that owns it, so put the trigger on the field that receives the data and name the field it listens to with `source` |
| `empty-options` | warning | A select, radio or checkbox group with no options and no `fetch` or `load` trigger to fill them, or an option group with none |

An `error` breaks the form; a `warning` is probably wrong but can be intended. It reads the
definition only: nothing is rendered or fetched, so it suits a test, a server before it sends a
form, or the repair loop of a model that writes forms.

`<preforms>` runs the same check for you in a development build and logs one grouped message
per distinct problem (`console.error` when any is an error, `console.warn` when all are
warnings). The names of the registered components, including your custom and lazy fields, are
passed in, so they are not reported as unknown. A production build never runs it: Angular
removes the call and `validateForm` with it. Turn it off for a form that is unusual on purpose
with `<preforms [validate]="false">`. A `<preforms>` nested inside another, such as a dialog's
content, is not checked on its own: the form around it is.

### From the command line

`@preforms/ts` ships a `preforms` command that checks JSON files, for a pre-commit hook, a CI step
or an agent that writes forms:

```sh
npx @preforms/ts validate forms/signup.json forms/order.json
```

```text
forms/signup.json: ok
forms/order.json
  error    fields[1].triggers[0].target  unknown-trigger-target
           No field has the id "totl", so this trigger changes nothing.
           Fix: Set `target` to the id of an existing field.

1 error, 0 warnings in 2 files
```

Each file is run through `normalizeForm` and then `validateForm(form, { json: true })`, the same
steps `<preforms>` takes, so a hand-written form needs no `id` or `label`. A file that is not JSON,
or not a form, is an error too. `-` reads the form from standard input.

| Option | Does |
|---|---|
| `--json` | Prints `[{ file, ok, error?, issues }]`; `error` says why a file could not be checked |
| `--component <names>` | Accepts your custom components (comma separated, or repeat the option) |

The exit code is `0` with no errors (warnings are allowed), `1` when a file has an error and `2`
for wrong usage.

## Form Settings

A `FormSchema` takes the settings of an HTML form, and `<preforms [schema]>` puts them on the
`<form>` element: `action`, `method`, `target`, `enctype` (the content type), `autocomplete`,
`name` and `rel`. `title` becomes the form's accessible name (`aria-label`); for a visible
heading use a `Title` field.

Preforms does not navigate: the native submit is cancelled and you get the `submitted` event,
which carries `action`, `method`, `enctype` and `target`. A button's `formaction`,
`formmethod`, `formenctype` and `formtarget` override the form's. `method: "dialog"` is the
exception: a valid submit closes the surrounding `<dialog>`, and an invalid one keeps it open.
HTML has no `patch` or `delete`, so those are reported in the event but not set on the element.
A `<preforms>` nested in another renders no `<form>`, so only `title` applies to it.

## Forms as JSON

A form built from classes can be sent as JSON and rendered from the parsed result, with
no rebuilding step:

```ts
const json = JSON.stringify(new FormSchema({ fields: [/* TextField, Select, ... */] }));

// elsewhere, in the browser
const form = JSON.parse(json); // <preforms [schema]="form" />  or  [fields]="form.fields"
```

What comes through unchanged: every field setting, options and option groups, triggers,
nested groups, arrays and layout fields. Pattern rules are written as their regular
expression source (`{ rule: "^\d{5}$", message: "..." }`) and the renderer accepts
those, so a `pattern` behaves the same before and after. What does not come through:

- **Regular expression flags** (`/abc/i` becomes `abc`). Put the case-insensitive part in
  the expression, as `[Aa][Bb][Cc]`.
- **Function conditions** (`condition: (ctx) => ...`) and `Date` values. Use an operator
  condition, and an ISO string for dates. An operator condition tests the value that
  fired the trigger; add `field` to test another field instead, as a function does with
  `ctx.values()`: `condition: { field: "country", operator: "eq", value: "NL" }` (a dotted
  path such as `address.country` reaches into a group), or an expression:
  `condition: { when: "country === 'NL' && qty > 10" }`. `validateForm(form, { json: true })`
  reports any function left in a form, and a `field` that matches no key.
- **Class instances as such.** The parsed form is plain data, which is all `<preforms>`
  needs; `instanceof TextField` is false on it.

### A strict schema for models

`@preforms/ts/form.strict.schema.json` describes a form for structured output, where the API
forces a model's answer to match a schema. Every object is closed, each built-in component has
its own definition (so a `divider` cannot take `options`, and a `button` needs a `type`), triggers
are one shape per action, and a condition is `{ field, operator, value }` or `{ when }`. `id`, `name`, `label`
and `kind` are optional: run the answer through `normalizeForm`, then `validateForm(form, { json: true })`.
When there are errors, send them back to the model and ask again: [docs/repair-loop.md](docs/repair-loop.md)
has the loop, and [docs/generate-form.md](docs/generate-form.md) puts the prompt, the schema and the
loop together (the **Describe a form** example runs it).

To use it in code, import the constant and the matching type from `@preforms/ts/json-schema`
(a separate entry, so it adds nothing to an app that does not import it):

```ts
import { FORM_JSON_SCHEMA, type Form } from "@preforms/ts/json-schema";

// pass FORM_JSON_SCHEMA as the schema of a structured-output call, then:
const form: Form = JSON.parse(answer);
```

`Form` is generated from the same schema, so it accepts what the schema accepts: an unknown
component or a `divider` with `options` is a compile error.

It is a subset on purpose, written for strict modes that need closed objects (Anthropic's
structured outputs). OpenAI's strict mode also wants every property listed as required, which
this schema does not do. Left out: custom components, `external` fields, and the open maps
`data`, `style`, `meta` and `errors` (`aria` lists the usual attributes). Controls share one set
of settings, so a checkbox accepts `maxLength`; use `form.schema.json` to describe a form you
write yourself. Regenerate with `pnpm build:schema` in `packages/ts`; a spec fails if the file is stale.

## Fields from a JSON Schema

If your backend already describes a payload with JSON Schema, build the form from it:

```ts
import { fromJsonSchema } from "@preforms/ts";

const { fields, warnings } = fromJsonSchema(schema);
// <preforms [fields]="fields" />   (add a Submit yourself)
```

It maps `string` (with `format`, `minLength`, `maxLength`, `pattern`), `number` and
`integer` (`minimum`, `maximum`, `multipleOf`), `boolean`, `enum` and a `oneOf` of
`const`s (their `title`s are the labels), arrays of enum values (a multiple select),
nested objects (groups), arrays of objects (field arrays), and `required`, `title`,
`description`, `default` and `readOnly`. A property it cannot map (`$ref`, `allOf`,
`anyOf`, mixed types) is skipped and listed in `warnings` with its path, so a gap is
never silent. `exclusiveMinimum` and `exclusiveMaximum` are noted and ignored.

### From Zod, Valibot or ArkType

Schema libraries export JSON Schema, and that is all `fromJsonSchema` needs. Your schema
does not change, and the same schema keeps validating on the server:

```ts
import { z } from "zod";
const Signup = z.object({ email: z.string().email(), age: z.number().int().min(18) });
const { fields } = fromJsonSchema(z.toJSONSchema(Signup)); // Zod 4

import { toJsonSchema } from "@valibot/to-json-schema";
const { fields } = fromJsonSchema(toJsonSchema(SignupSchema)); // Valibot

const { fields } = fromJsonSchema(Signup.toJsonSchema()); // ArkType
```

`required`, limits, patterns, enums and formats become field settings, so the browser and
the field UI see them (a number field gets its `min`, an email field its type). Checked
with Zod 4, Valibot 1 and ArkType 2. Two things to know:

- **What the export drops, Preforms cannot see.** A function such as Zod's `.refine()`
  has no JSON Schema form, so a rule like "end after start" is not in the export. Keep it
  in your schema for the server, and add it to the form as a trigger.
- **Library output differs a little.** ArkType's `string.email` combined with a length
  limit exports a pattern but no `format`, so that field is a text input with the pattern.

### Adding what a schema cannot say

The second argument adds settings to a generated field, keyed by the property's dotted
path (`address.city`; an array's item properties sit directly under the array, as
`lines.qty`):

```ts
const { fields } = fromJsonSchema(z.toJSONSchema(Booking), {
  fields: {
    end: {
      label: "Check-out",
      triggers: [
        {
          on: "change",
          do: "validate",
          validation: { compareTo: "start", operator: "gte", message: "End must be on or after start" },
        },
      ],
    },
  },
});
```

Use it for labels, hints, placeholders and cross-field `validate` triggers. A key that
matches no generated field is reported in `warnings`. The server must still enforce the
rule with its own schema: the trigger is for the user's benefit.

## Extensible When You Need It

Custom fields are just field models plus Angular components:

```ts
export class EditorField extends FormField<string> {
  constructor(key: string) {
    super({ component: "editor", key });
  }
}
```

```ts
providePreformsLazyFields([
  {
    type: "editor",
    loader: () => import("./editor.component").then((m) => m.EditorComponent),
  },
]);
```

Heavy controls, editors, pickers, and custom UI can load only when the form
actually needs them.

## What You Get

- Typed field models from `@preforms/ts`
- Angular renderer from `@preforms/angular/core`
- Native form controls from `@preforms/angular/native`
- Material form controls from `@preforms/angular/material`
- Triggers for validation, async validation, fetching, patching, toggling, dialogs, submit, and reset
- Projection helpers for turning API responses into field state
- Calculated `OutputField`s that react to other fields
- Aggregate validation for dynamic arrays
- Field icons that can run actions, commands, or expressions, drawn by an icon view you choose ([docs/icons.md](docs/icons.md))
- Custom Angular field components
- Lazy-loaded field components

`@preforms/ts` can also be used outside Angular when you only need typed form models, schemas, triggers, and transformation utilities.

## Preforms vs the Alternatives

The other libraries are good at the shape of a form: fields, types and validators.
Preforms is built around what a form does: what happens when a field changes,
what loads, what shows, what is checked against what. The table is grouped that way.

"Reactive Forms" means Angular's `FormGroup` API. "Signal Forms" is the newer
`@angular/forms/signals` API. For those two, "in code" means you write it in the
component, not in the form definition.

| | Preforms | Reactive Forms | Formly | Signal Forms |
|---|---|---|---|---|
| **Behavior: what happens when a field changes** | A trigger on the field: an event (`init`, `change`, `input`, `blur`, `select`, `check`, `click`, `custom:*`), an optional condition, and an action (update, toggle, fetch, validate, validate async, load, submit, reset, open or close a dialog). `source`, `target`, `once` and `debounce` are options. It is data, so a server can send it | `valueChanges` subscriptions, in code | `expressions` and `hooks`, mostly functions or strings | Schema rules and `effect()`, in code |
| **Event bus for custom code** | `@FieldEvent({ type, field })` and `@FormEvent(type)` bind a method to one field's events, to `field: "*"`, or to a form lifecycle event (reset, submit, dirty, dialogs). A field component can react to another field with one decorator (the password-strength example) | Wire your own observables | `hooks` per field | Wire your own effects |
| **Cross-field validation** | A `validate` trigger with `compareTo` (dot paths), 14 operators (`eq`, `gt`, `in`, `matches`, `empty`...), a message and an error key. Password confirm and date ordering are a few lines of data. Array rules (`Aggregate.product`, `Aggregate.unique`) validate across rows | A group validator function | Form-level validators in code | `validate()` rules in the schema |
| **Lazy loading** | A field type registers a loader (`providePreformsLazyFields`). The component loads only when a form uses it, once however many fields share it, with its validators attached and a warning if the load fails | Not part of the API; you lazy-load components yourself | Possible, by registering types at module level | Not part of the API |
| **Loading data into the form** | `fetch` with a projection that maps the response onto any field property (options, labels, hidden). `load` goes through pluggable adapters (protocol slots for http, graphql, websocket, storage and memory; you supply the transport, none ship). A fetcher token, an `HttpClient` fetcher, and an optional host allowlist | You write the HTTP calls and the patching | Via `expressions` or hooks, in code | `resource()` in code |
| **Async validation** | One trigger (`validateAsync` with a URL template). The URL is built from field values and percent-encoded | An async validator function | An async validator function | `validateAsync()` |
| **Calculated values, arrays** | `OutputField` with an expression per row (`$index`), `FieldArray` with min and max rows, add, remove, drag reorder, and a dialog per row | Write it yourself | `fieldArray` type, calculations in code | Arrays in the model |
| **Definition is portable data** | The whole form, triggers included, is plain objects, a `FormSchema`, or JSON (function conditions and `Date` values are the exceptions). Expressions run in a sandboxed interpreter ([docs/security.md](docs/security.md)) | No | Config is data except functions; string expressions use `new Function` | No |
| **Extending it** | A custom field is a model class plus a component. The wizard example is about 35 lines on top of `mat-stepper` | Write components | Custom types and wrappers (strong ecosystem) | Custom controls |
| **UI** | Native and Material renderers, layout (row, grid, fieldset, dialog), content (title, image, list, link), field icons with actions, CSS tokens | None | Many UI themes | None |
| **Typing of the form value** | `Preforms<T>` is explicit. The field list is runtime data, so it is not inferred | Typed forms | Weak | Strong, inferred from the model |
| **Signals, control-value-accessor, ecosystem, maturity** | `state` signals and `[(value)]` for signals; usable as a control inside another form through `@preforms/angular/forms-interop`; 1.0, but new, with a small ecosystem | Stable, native | Mature, large ecosystem | Native signals, still evolving |

How to choose:

- Pick **Preforms** when the form comes from an API, a CMS or an LLM, or when you
  want fetching, validation, visibility and calculations to live in the form
  definition and not in component code.
- Pick **Reactive Forms** or **Signal Forms** when the forms are fixed, known at
  build time, and you want the framework's own API with the strongest typing.
- Pick **Formly** when you need its ecosystem today and your configs are mostly code.

The Formly, Reactive Forms and Signal Forms cells come from general knowledge, not a
fresh check of their docs. Check them before you decide, and open an issue if a cell is wrong.

## Entry Points

```ts
import { Preforms } from "@preforms/angular/core";
import { provideNativeForms } from "@preforms/angular/native";
import { provideMaterialForms } from "@preforms/angular/material";
import { canDeactivatePreforms } from "@preforms/angular/router"; // optional, needs @angular/router
import { providePreformsValueControls } from "@preforms/angular/value-control"; // optional
import { PreformsControlValueAccessor } from "@preforms/angular/forms-interop"; // optional
import { PreformsDebugPanel } from "@preforms/angular/debug"; // dev aid: <preforms-debug [for]="form" />, with [debug] on; its "Copy form as JSON" button exports the form for a model
import { fillField, submit } from "@preforms/angular/testing"; // in your tests: type into a field, pick an option, submit (native renderer)
import { TextField, TriggerAction } from "@preforms/ts";
// or from the narrowest path: /fields, /semantic, /buttons, /layout, /external
import { Money, Otp } from "@preforms/ts/fields";
import { Submit } from "@preforms/ts/buttons";
```

`provideNativeForms()` and `provideMaterialForms()` register a renderer's field
components, and replace listing `NATIVE_FORM_ELEMENTS` or `MATERIAL_FORM_ELEMENTS` by
hand (both constants still work). Use one renderer per application: the components
register themselves by field type when their entry point is imported, so importing both
makes the last one win.

For Material components:

```sh
npm i @angular/material
```

## Development

```sh
pnpm build
pnpm lint
pnpm test
pnpm --filter @preforms/ts test:coverage
```

`@preforms/ts` is at about 85% line coverage and 95% branch coverage (measured
2026-11-20). CI fails if it drops below the thresholds in
[packages/ts/vitest.config.ts](packages/ts/vitest.config.ts). The Angular package has no
coverage report yet.

## Upgrading

Most field classes lost their `Field` suffix in `@preforms/ts` 0.2: the old and new names, and a command that updates your code, are in [docs/migrating-to-0.2.md](docs/migrating-to-0.2.md).

## Concepts

Fields, triggers, projections and aggregates, how they connect, and one form that uses
all four: [docs/concepts.md](docs/concepts.md).

## Cookbook

Ten recipes (login, signup, username check, dependent select, show and hide, order lines,
edit with an unsaved-changes guard, server errors, wizard, forms from JSON), each with code
that is compiled and run in the test suite: [docs/cookbook.md](docs/cookbook.md).

## Field matrix

Which field models the native and Material renderers can draw, and the gaps:
[docs/field-matrix.md](docs/field-matrix.md).

## Translating a form

Translating labels and the built-in validation messages, with `$localize` or a runtime library:
[docs/i18n.md](docs/i18n.md).

## Migrating from Reactive Forms

Validators, cross-field rules, `valueChanges`, arrays and server errors side by side, and
what does not carry over: [docs/migrating-from-reactive-forms.md](docs/migrating-from-reactive-forms.md). Coming from ngx-formly: [docs/migrating-from-formly.md](docs/migrating-from-formly.md). Something not working? [docs/troubleshooting.md](docs/troubleshooting.md).

## Accessibility

Labels, error and hint linking, live error announcements, fieldset groups, an opt-in
error summary and keyboard row reordering are built in. What is covered, what you must
provide and the known gaps are in [docs/accessibility.md](docs/accessibility.md).

## Security

Form definitions can come from a server or a model, so expressions run in a sandbox,
URL placeholders are encoded, and `providePreformsFetchPolicy` limits which hosts a form can
reach. See [docs/security.md](docs/security.md).

## Releasing

Versions and changelogs come from [Changesets](https://github.com/changesets/changesets);
publishing happens in CI when a tag is pushed.

1. In each PR that changes a published package, run `pnpm changeset`, pick the bump, and
   commit the generated file.
2. To release, run `pnpm version-packages`. It bumps versions, writes the changelogs and
   refreshes the lockfile. Review, commit and merge that.
3. On `main`, run `pnpm release:tag` and `git push --tags`.

Each tag (`@preforms/ts@x.y.z`, `@preforms/angular@x.y.z`) runs
[publish.yml](.github/workflows/publish.yml): it checks the tag against `package.json`,
skips versions already on npm, runs lint, tests and the build, then publishes with npm
provenance. `@preforms/angular` is published from `dist/angular`, not its source folder.

One-time setup: add an `NPM_TOKEN` repository secret (an npm automation token with publish
rights to the `@preforms` scope).

## License

MIT
