# Cookbook

Thirteen recipes for forms people actually build. Each one is a problem, the code, and why it works.
Read [Concepts](concepts.md) first if "trigger" and "projection" are new words.

The code on this page is the code in
[`packages/angular/src/lib/cookbook.spec.ts`](../packages/angular/src/lib/cookbook.spec.ts). That
file is type-checked (`pnpm --filter @preforms/angular typecheck:cookbook`), most recipes are run
in it, and a second spec fails if this page and that file disagree. The edit form (recipe 7) is
compiled but not run, the wizard (recipe 9) has no snippet here, and the rich-text field (recipe 11)
is a component that lives in the example app, which builds it.

Every snippet assumes the imports a form needs: field classes and `TriggerAction` from
`@preforms/ts`, `Preforms` from `@preforms/angular/core`, and `provideNativeForms()` (or the
Material equivalent) in the component's `providers`. The "live example" lines name pages of the
example app (`pnpm start:example`, folder `example-app/src/app/examples`).

The recipes that are form definitions also exist as plain JSON, for pasting into a prompt or
sending from a server: [cookbook-json.md](cookbook-json.md).

1. [Login form](#1-login-form)
2. [Signup with matching passwords and date order](#2-signup-with-matching-passwords-and-date-order)
3. [Check a username while the user types](#3-check-a-username-while-the-user-types)
4. [Country, then city: a dependent select](#4-country-then-city-a-dependent-select)
5. [Show and hide fields by another field's value](#5-show-and-hide-fields-by-another-fields-value)
6. [Order lines with subtotals and a total cap](#6-order-lines-with-subtotals-and-a-total-cap)
7. [Edit form with an unsaved-changes guard](#7-edit-form-with-an-unsaved-changes-guard)
8. [Show a server's errors after submit](#8-show-a-servers-errors-after-submit)
9. [A multi-step wizard](#9-a-multi-step-wizard)
10. [A form that comes from a server as JSON](#10-a-form-that-comes-from-a-server-as-json)
11. [A rich-text field, loaded only when used](#11-a-rich-text-field-loaded-only-when-used)
12. [Autosave a draft](#12-autosave-a-draft)
13. [Keep a draft across reloads](#13-keep-a-draft-across-reloads)

## 1. Login form

**Problem:** an email, a password of at least 8 characters, and a submit button that only sends
valid data.

<!-- recipe: login -->
```ts
const loginFields = [
  new Email(),
  new Password({ minLength: 8 }),
  new Submit("Sign in"),
];
```

```html
<preforms [fields]="loginFields" (submittedData)="signIn($event)" />
```

`Email` and `Password` are required by default and `Email` checks its own format. `(submittedData)`
fires only when the form is valid, with the values keyed by field `key`:
`{ email, password }`. Nothing to wire for labels, error text or the disabled state.

Live example: [`basic-form`](https://preforms.dev/examples/basic-form).

## 2. Signup with matching passwords and date order

**Problem:** the confirmation must equal the password, and an end date must not come before the
start date.

<!-- recipe: signup -->
```ts
const signupFields = [
  new Email(),
  new Password({ key: "password", minLength: 8 }),
  new Password({
    key: "confirmPassword",
    label: "Confirm password",
    triggers: [
      {
        on: "input",
        do: TriggerAction.VALIDATE,
        validation: {
          operator: "eq",
          compareTo: "password",
          message: "must match password",
        },
      },
    ],
  }),
  new DateField({ key: "start", label: "Start" }),
  new DateField({
    key: "end",
    label: "End",
    triggers: [
      {
        on: "change",
        do: TriggerAction.VALIDATE,
        validation: {
          operator: "gte",
          compareTo: "start",
          message: "must be on or after the start date",
        },
      },
    ],
  }),
  new Submit("Create account"),
];
```

A `validate` trigger compares the field's own value with another field, named by `compareTo`:
`value <operator> compareTo-value`. The error appears on the field that owns the trigger, after the
user has touched it. There are 14 operators (`eq`, `gt`, `gte`, `in`, `matches`, `empty`...).
Put the trigger on the field the user fills in last, so the message shows where they are.

Live example: [`cross-field-validation`](https://preforms.dev/examples/cross-field-validation).

## 3. Check a username while the user types

**Problem:** ask the server whether a username is free, without a request per keystroke.

<!-- recipe: username -->
```ts
const usernameFields = [
  new UserName({
    triggers: [
      {
        on: FieldEventType.CHANGE,
        do: TriggerAction.VALIDATE_ASYNC,
        fetchUrl: "/api/check-username/$value",
        debounce: 300,
      },
    ],
  }),
  new Submit("Register"),
];
// The server answers with a patch for the field:
// [{ id: "username", errors: { taken: { message: "already taken" } } }]
```

`validateAsync` builds the URL from the field's value (`$value`, percent-encoded) and `debounce`
waits until the user stops typing. A newer request cancels one still in flight, so a slow old
answer cannot overwrite a newer one, and the form is not valid while a check is pending. The
fetcher is `HttpClient` through `providePreformsHttpFetcher()` or your own function under
`PREFORMS_FETCHER`. An empty array, or `errors: null`, means the value is fine.

Live example: [`async-validation`](https://preforms.dev/examples/async-validation).

## 4. Country, then city: a dependent select

**Problem:** the city options depend on the country the user chose.

<!-- recipe: dependent-select -->
```ts
const locationFields = [
  new Select({
    key: "country",
    label: "Country",
    options: [
      { value: "us", label: "United States" },
      { value: "fr", label: "France" },
    ],
  }),
  new Select({
    key: "city",
    label: "City",
    options: [],
    triggers: [
      {
        on: FieldEventType.CHANGE,
        source: "country",
        do: TriggerAction.FETCH,
        fetchUrl: "/api/cities?country=$value",
        mode: "patch",
        projection: {
          target: "options",
          select: { value: "id", label: "name" },
        },
      },
    ],
  }),
];
// The response is [{ id: "nyc", name: "New York" }, ...]
```

The trigger sits on `city`, the field that receives the data, and `source: "country"` makes it
listen to the country's `change` events. `fetch` requests the URL (`$value` is the country just
chosen), the `projection` shapes each item into `{ value, label }`, and the result patches the
field's `options`. A `fetch` always patches the field that owns the trigger, which is why the
trigger is on `city` and not on `country`.

Live example: [`dynamic-select-fetch`](https://preforms.dev/examples/dynamic-select-fetch).

## 5. Show and hide fields by another field's value

**Problem:** a company name only matters for business accounts.

<!-- recipe: show-hide -->
```ts
const accountFields = [
  new Select({
    key: "type",
    label: "Account type",
    value: "personal",
    options: ["personal", "business"],
    triggers: [
      {
        on: "change",
        do: TriggerAction.UPDATE,
        target: "company",
        condition: "business",
        state: { hidden: false },
      },
      {
        on: "change",
        do: TriggerAction.UPDATE,
        target: "company",
        condition: "personal",
        state: { hidden: true },
      },
    ],
  }),
  new TextField({ key: "company", label: "Company", hidden: true }),
];
```

Two `update` triggers state the outcome for each value, so the field always follows the select.
`condition` runs the trigger only when the changed value matches. Use `toggle` for a button that
flips a property each time it is pressed, and `update` when the state should follow a value. A
hidden field stays in the DOM with the `hidden` attribute.

### One trigger for both outcomes

An `update` trigger takes `else`, the state for when its condition does not pass, and a
condition can be an expression over the form's values. `on` and `source` take lists, so one
trigger can keep a property right however many fields it depends on:

```ts
new TextField({
  key: "company",
  triggers: [
    {
      on: ["init", "change"],
      source: ["type", "country"],
      do: "update",
      condition: { when: "type === 'business' && country !== ''" },
      state: { hidden: false },
      else: { hidden: true },
    },
  ],
});
```

The expression has the syntax and sandbox of an output's `calculation`
([security](security.md#expressions)). It is only checked when one of the listed events fires,
so list every field it reads in `source`. `validateForm` does not look inside it.

The same two triggers drive `required` and `disabled`, not only `hidden`. The state you pass to
`update` can hold any field property, so one trigger can change several at once:

<!-- recipe: state-flags -->
```ts
const contactFields = [
  new Checkbox({
    key: "contactMe",
    label: "Contact me by email",
    triggers: [
      {
        on: "change",
        do: TriggerAction.UPDATE,
        target: "contactEmail",
        condition: true,
        state: { required: true, disabled: false },
      },
      {
        on: "change",
        do: TriggerAction.UPDATE,
        target: "contactEmail",
        condition: false,
        state: { required: false, disabled: true },
      },
    ],
  }),
  new Email({ key: "contactEmail", disabled: true }),
  new TextField({ key: "notes", label: "Notes" }),
  new FieldButton({
    key: "lockNotes",
    type: "button",
    label: "Lock notes",
    triggers: [
      { on: "click", do: TriggerAction.TOGGLE, target: "notes", toggle: ["disabled"] },
    ],
  }),
  new Submit("Save"),
];
```

The checkbox makes the email required and enabled when ticked, and optional and disabled when
cleared. The button uses `toggle`, which flips each listed property (`hidden`, `disabled`,
`required`, ...) every time it is pressed, so it needs no `condition`. Prefer `update` when the
state should follow a value, because it says the outcome and can be replayed; use `toggle` for a
control that is only ever pressed.

Live example: [`room-selection`](https://preforms.dev/examples/room-selection).

## 6. Order lines with subtotals and a total cap

**Problem:** rows of items with a price and quantity, a subtotal per row, and a limit on the total.

<!-- recipe: order-lines -->
```ts
const orderFields = [
  new FieldArray({
    key: "items",
    addButton: true,
    removeButton: true,
    fields: [
      new TextField({ key: "name", label: "Item" }),
      new NumberField({ key: "price", label: "Price" }),
      new NumberField({ key: "qty", label: "Quantity" }),
      new OutputField({
        key: "subtotal",
        calculation: "Number(price) * Number(qty)",
        for: ["price", "qty"],
      }),
    ],
    aggregates: [
      Aggregate.product({
        field: ["price", "qty"],
        operator: "lte",
        value: 2000,
        message: "total cannot exceed $2000",
      }),
      Aggregate.unique("name"),
    ],
  }),
  new Submit("Place order"),
];
```

`FieldArray` gives add and remove buttons and the value as an array of row objects. `OutputField`
computes a subtotal per row: `$index` is the row, and `for` lists the fields that make it
recalculate. The aggregates look at all rows together: `product` multiplies the listed fields in
each row and adds the rows up before comparing, and `unique` rejects a repeated name. Rows can be
added and removed and the rules keep working.

Live examples: [`cart-builder`](https://preforms.dev/examples/cart-builder) and [`order-form`](https://preforms.dev/examples/order-form).

## 7. Edit form with an unsaved-changes guard

**Problem:** show a saved record, and ask before the user leaves with edits they have not saved.

<!-- recipe: edit-form -->
```ts
@Component({
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" [value]="saved" warnOnUnload />`,
})
export class EditProfilePage implements HasPreforms {
  // The guard reads this to ask whether the form has unsaved changes.
  @ViewChild(Preforms, { static: true }) preforms!: Preforms;

  saved = { name: "Ann", email: "ann@example.com" };
  fields = [
    new TextField({ key: "name", label: "Name" }),
    new Email({ key: "email", label: "Email" }),
    new Submit("Save"),
  ];
}

export const routes: Routes = [
  { path: "profile", component: EditProfilePage, canDeactivate: [canDeactivatePreforms] },
];
```

`[value]` fills the form and resets the "unsaved" state, and `Preforms.dirty` turns true on the first
edit. The router guard asks `window.confirm` when the form is dirty (provide
`PREFORMS_LEAVE_CONFIRM` to show your own dialog), and `warnOnUnload` adds the browser's prompt
for closing or reloading the tab. A clean form leaves without a prompt. The guard reads the
`Preforms` from the routed component, which is what `HasPreforms` asks for.

Live example: the [`leave-guard`](https://preforms.dev/leave-guard) route of the example app.

## 8. Show a server's errors after submit

**Problem:** the server rejects a submit ("email is already taken") and the message belongs on the
field.

<!-- recipe: server-errors -->
```ts
async function save(form: Preforms, value: Record<string, unknown>) {
  const response = await fetch("/api/signup", {
    method: "POST",
    body: JSON.stringify(value),
  });
  if (response.ok) return;

  const { fields } = await response.json(); // { email: "is already taken" }
  const unmatched = form.setErrors(fields);
  if (unmatched.length) console.warn("No field for", unmatched);
}
```

`setErrors` takes `{ fieldKey: message }`, shows each message at once (whatever `errorTiming` is),
lists it in the error summary, and clears it when the user edits that field. It returns the keys
that matched no field, so you can show those another way. `clearErrors()` removes them all. A
field's own rule errors stay.

## 9. A multi-step wizard

**Problem:** split a long form into steps with a Next and a Back button.

A wizard is not a built-in field. The example app builds one as a custom field on top of
`mat-stepper`, about 35 lines of component, which is also the pattern for adding any other layout
to Preforms: a field model plus a component registered for it. Read it in
`example-app/src/app/examples/extensible-form-wizard`, and run it as the [`extensible-wizard`](https://preforms.dev/examples/extensible-wizard)
example. It has no snippet here because it is a component, not a form definition, and its gaps
(per-step validation, a native renderer) are listed on the roadmap (FLOW-4).

## 10. A form that comes from a server as JSON

**Problem:** the server, a CMS or an LLM decides which fields a form has.

<!-- recipe: from-json -->
```ts
// On the server
const json = JSON.stringify(
  new FormSchema({
    fields: [new Email(), new Password({ minLength: 8 }), new Submit("Sign in")],
  }),
);

// In the browser: <preforms [fields]="form.fields" />
const form = JSON.parse(json);
```

A form is data, so `JSON.stringify` of a `FormSchema` is the whole definition, triggers included,
and the parsed result renders as it is, with no rebuilding step. Two things do not survive JSON:
regular expression flags and function conditions (use an operator condition, and an ISO string for
a date). `@preforms/ts` ships a JSON Schema (`form.schema.json`) to check a definition before it is
sent. See "Forms as JSON" in the [README](../README.md).

## 11. A rich-text field, loaded only when used

**Problem:** one form needs a rich-text editor, but the editor is large and most pages never show it.

Preforms ships no rich-text field, and should not: an editor is tens of kilobytes the library
cannot spare. Build it as a custom field and register it lazily, so its code is a separate chunk
that downloads only when a form with that field is rendered. This is the [`lazy-loading`](https://preforms.dev/examples/lazy-loading-fields) example
(`example-app/src/app/examples/lazy-loading`), with [Quill](https://quilljs.com) through `ngx-quill`.

```ts
// 1. The field model: a name for the component, nothing else.
export class EditorField extends FormField<string> {
  constructor(key: string) {
    super({ component: "editor", key });
  }
}

// 2. The component. It extends BaseFieldComponent, so it gets `control` and `field`.
@Component({
  selector: "app-editor",
  imports: [QuillModule, ReactiveFormsModule],
  template: `<quill-editor [formControl]="control" />`,
})
export class EditorComponent extends BaseFieldComponent<FormControl<string>, EditorField> {}

// 3. Register it with a loader, once, in the application providers.
providePreformsLazyFields([
  {
    type: "editor",
    loader: () => import("./editor.component").then((m) => m.EditorComponent),
  },
]);
```

`<preforms [fields]="[new EditorField('blogContent'), new Submit('Save')]" />` now renders the
editor. The loader runs the first time a form contains an `editor` field, so a page without one
never fetches Quill. In the example build, Quill is its own chunk of about 50 kB gzipped, kept out
of the initial bundle.

Three things to know before you ship it:

- **The value is HTML.** Quill gives the form a string of markup. Treat it as untrusted on the
  server and sanitize it there, and sanitize it again before showing it anywhere; the form does not.
- **Styles are yours to load.** The example adds Quill's stylesheet from a CDN when the component
  starts, which is fine for a demo. In an app, import the stylesheet in `angular.json` or from a
  lazy route instead, so nothing is fetched from a third-party host at run time.
- **It sits outside the built-in field chrome.** The component above shows no label, hint or error.
  Wrap it in `<preforms-form-field [field]="field" [control]="control" [error]="error">` (exported by
  `@preforms/angular/native`) to get them. Its label points at an element with the field's id, and
  Quill's editor has none, so also give the editor an `aria-label` for screen readers.

Only components you registered can be loaded this way; see [Security](security.md).

## 12. Autosave a draft

**Problem:** save what the user has typed every so often, without showing errors on a form that
is still half filled in.

<!-- recipe: autosave -->
```ts
const draftFields = [
  new TextField({
    key: "title",
    label: "Title",
    triggers: [
      { on: FieldEventType.CHANGE, do: TriggerAction.SUBMIT, skipValidation: true, debounce: 800 },
    ],
  }),
  new TextField({ key: "body", label: "Body", required: true }),
  new Submit("Publish"),
];
```

A `submit` trigger with `skipValidation: true` submits without validating, like a
`formnovalidate` button: an invalid form goes through and no error appears. With `on: "change"` and
a `debounce` it fires once the user pauses. Handle it in `(submitted)`: the event has
`validated: false`, so you can tell a draft from the real submit (the Publish button, which
validates). The trigger is plain data, so a server can send it in the form JSON like any other.

The form counts as saved after each autosave (`dirty` turns false), so the leave guard of recipe 7
stops warning. Put the trigger on each field you want to react to; it can name a `source` to
listen to others.

## 13. Keep a draft across reloads

**Problem:** the user closes the tab half way through; when they come back the form should be
where they left it, rows of a repeating group included.

<!-- recipe: draft -->
```ts
const DRAFT_KEY = "draft:post";

const autosave = {
  on: FieldEventType.CHANGE,
  do: TriggerAction.SUBMIT,
  skipValidation: true,
  debounce: 800,
} as const;

@Component({
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" [value]="draft" (submitted)="onSubmitted($event)" />`,
})
export class PostPage {
  // Read once, before the form renders; `null` (no draft yet) leaves the form empty.
  draft = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? "null");

  fields = [
    new TextField({ key: "title", label: "Title", triggers: [autosave] }),
    new FieldArray({
      key: "tags",
      label: "Tags",
      addButton: true,
      removeButton: true,
      fields: [new TextField({ key: "tag", label: "Tag", triggers: [autosave] })],
    }),
    new TextField({ key: "body", label: "Body", required: true, triggers: [autosave] }),
    new Submit("Publish"),
  ];

  onSubmitted(e: PreformsSubmitEvent<unknown>) {
    if (e.validated === false) {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(e.raw)); // an autosave
    } else {
      publish(e.raw); // the Publish button, which validated
      localStorage.removeItem(DRAFT_KEY);
    }
  }
}
```

The loop is recipe 12's autosave plus three steps: **save** the form's `raw` value in `(submitted)`
when `validated === false`, **restore** it by binding the stored value to `[value]`, and **clear**
it after the real submit (`validated` is absent). `[value]` also rebuilds the rows of a field array
to match the draft, and a later `reset()` returns to the restored state.

Replace `localStorage` with `sessionStorage` or your own API as needed. Clear the draft only once
the publish has succeeded, or a failed request loses it. The autosave trigger sits on each field
that should save; a row's field carries it too, so adding a tag alone does not save until the user
types in it.

## Where next

- [Concepts](concepts.md) and [Migrating from Reactive Forms](migrating-from-reactive-forms.md)
- [README](../README.md): the full feature list
- [Accessibility](accessibility.md) and [Security](security.md)
