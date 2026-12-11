import{b as N,d as R}from"./chunk-FHV63REL.js";import{b as P,e as C,h as b}from"./chunk-537XRVQG.js";import"./chunk-CXFPS5VS.js";import"./chunk-FDJWYKGQ.js";import{f as E}from"./chunk-3OWDM3B4.js";import{Ab as T,Bb as F,Cb as u,Db as r,Eb as s,Kb as S,Mb as f,Ob as d,Pa as l,U as c,Xb as g,Z as h,_ as p,ac as m,bc as y,db as w,hc as x,qb as v,wb as k,xb as A}from"./chunk-TISHW4DH.js";import"./chunk-PGHOU3HN.js";var q={quickstart:`Install Preforms, render a form and read what the user typed. You need an Angular 20 or 21
application.

## 1. Install

In an Angular CLI app, one command installs both packages and registers the native (plain HTML)
renderer:

\`\`\`sh
ng add @preforms/angular
\`\`\`

Use \`ng add @preforms/angular --renderer material\` for Angular Material.

To install by hand instead:

\`\`\`sh
npm i @preforms/ts @preforms/angular
\`\`\`

Then register a renderer in \`app.config.ts\`:

\`\`\`ts
import { ApplicationConfig } from "@angular/core";
import { provideNativeForms } from "@preforms/angular/native";

export const appConfig: ApplicationConfig = {
  providers: [provideNativeForms()],
};
\`\`\`

## 2. Write a form

A form is a list of fields. \`<preforms>\` renders it.

\`\`\`ts
import { Component } from "@angular/core";
import { Preforms } from "@preforms/angular/core";
import { Email, Submit, TextField } from "@preforms/ts";

@Component({
  selector: "app-contact",
  imports: [Preforms],
  template: \`<preforms [fields]="fields" (submittedData)="save($event)" />\`,
})
export class ContactComponent {
  fields = [
    new TextField({ key: "name", label: "Full name", required: true }),
    new Email({ required: true }),
    new Submit("Save"),
  ];

  save(value: Record<string, unknown>) {
    console.log(value);
  }
}
\`\`\`

Add \`<app-contact />\` to a template, with \`ContactComponent\` in that component's \`imports\`.

## 3. Submit it

Press **Save** with the fields empty: each one shows its error, and \`save\` is not called. Fill
them in and press it again. \`save\` receives one value per field, named by its \`key\` (\`Email\`
uses \`email\` unless you pass another):

\`\`\`json
{ "name": "Ann Lee", "email": "ann@example.com" }
\`\`\`

The [Basic Form example](/examples/basic-form) runs a form like this one in
the browser.

## Next steps

- [Concepts](/guides/concepts): fields, triggers, projections and aggregates.
- [Cookbook](/guides/cookbook): login, signup, dependent selects, server errors and more.
- [Forms from JSON](/guides/cookbook-json): the same recipes as data a server can send.
- [Troubleshooting](/guides/troubleshooting): \`Unknown field type\` and other common errors.
`,concepts:'Preforms has four ideas: **fields**, **triggers**, **projections** and **aggregates**. This\npage says what each one is, how they connect, and then uses all four in one form.\n\n## The one idea\n\nA form is data. A form is a list of fields, and a field can carry triggers that say what\nhappens when something changes. Nothing in that list needs a component, a subscription or a\nclass of your own, so the whole definition can be plain objects or JSON, and a server can\nsend it (see "Definition is portable data" in the [README](https://github.com/GilSokolov/preforms/blob/main/README.md)).\n\n## How the pieces connect\n\n```text\nEvent: init, change, blur, custom:*\n  \u2502\n  \u25BC\nTrigger: does the condition pass? \u2500\u2500 no \u2500\u2500\u25B6 nothing happens\n  \u2502 yes\n  \u25BC\nAction (do)\n  \u251C\u2500 fetch \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u25B6 Projection \u2500\u2500\u25B6 Field state: value, options, hidden...\n  \u251C\u2500 update, toggle \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u25B6 Field state\n  \u251C\u2500 validate, validateAsync \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u25B6 Errors on the field\n  \u2514\u2500 load, submit, reset, dialogs, emit\n\nFieldArray rows \u2500\u2500\u25B6 Aggregate: sum, count, avg, product, unique \u2500\u2500\u25B6 Errors on the array\n```\n\nAn event comes in. A trigger that listens for it checks its `condition`, then runs its action.\nMost actions end as new **field state**; validation actions end as errors. A `fetch` passes the\nresponse through a **projection** first. Array rows are different: an **aggregate** watches all\nthe rows together and reports one error for the array.\n\n## Field\n\nA field is a model such as `TextField`, `Select` or `NumberField`. It has a `key` (its\nname in the form value), its settings (`label`, `required`, `hidden`, `options`...) and\noptionally its triggers. Field state is live: a trigger can change any of it after the form\nhas rendered.\n\n```ts\nnew TextField({ key: "email", label: "Email", required: true });\n```\n\nA field with no `label` gets one made from its `key` (`notes` becomes "Notes"). Pass\n`label: ""` for none.\n\n## Trigger\n\nA trigger is `on` + `do`, with optional settings:\n\n| Part | Meaning |\n|---|---|\n| `on` | The event, or a list of events: a field event (`init`, `change`, `input`, `blur`, `focus`, `select`, `check`, `uncheck`, `click`), a form event, or `custom:name` |\n| `do` | The action: `update`, `toggle`, `fetch`, `validate`, `validateAsync`, `load`, `submit`, `reset`, `openDialog`, `closeDialog`, `emit` |\n| `condition` | Run only when it passes: a value, a list, an operator, an expression (`{ when: "qty > 10" }`) or a function. An `update` can give `else` the state for when it does not |\n| `source` / `target` | `source`: listen to another field\'s events (the trigger sits on the field it acts on). `target`: which fields an `update`, `toggle` or dialog action changes; it defaults to the field that owns the trigger. A `fetch` patches the owning field and ignores `target` |\n| `once` / `debounce` | Fire a single time, or wait until the user stops typing (milliseconds) |\n\n```ts\nnew UserName({\n  triggers: [\n    {\n      on: FieldEventType.CHANGE,\n      do: TriggerAction.VALIDATE_ASYNC,\n      fetchUrl: "/api/check-username/$value",\n      debounce: 300,\n    },\n  ],\n});\n```\n\n## Projection\n\nA projection turns an API response into field state. It belongs to a `fetch` trigger and says\nwhich part of the response to read (`source`), which property of the target field to set\n(`projection.target`) and how to shape each item (`select`). A string `select` gives a plain\narray; an object `select` maps new names to paths in each item.\n\n```ts\nprojection: {\n  target: "options",        // property to set on the field\n  source: "results",        // the response is { results: [...] }\n  select: { value: "url", label: "name" },\n}\n```\n\nThe projection\'s `target` is *which property* of the field to set. (A trigger\'s own `target`\npicks the fields for `update`, `toggle` and dialog actions; `fetch` patches the field that owns\nthe trigger.)\n\n## Aggregate\n\nAn aggregate is a rule over all the rows of a `FieldArray`: `sum`, `count`, `avg`, `product`\n(multiply the listed fields in each row, then add up the rows) or `unique`. It compares the\nresult with a `value` using an operator (`eq`, `gt`, `gte`, `lt`, `lte`) and shows `message`\nwhen the rule fails. Rows can be added and removed and the rule keeps working.\n\n```ts\nAggregate.product({\n  field: ["price", "qty"],\n  operator: "lte",\n  value: 2000,\n  message: "total cannot exceed $2000",\n});\n```\n\n## All four together\n\nA shipping form: choosing a country loads the cities for it, and the order lines cannot add up\nto more than $2000.\n\n```ts\nconst fields = [\n  new Select({\n    key: "country",\n    label: "Country",\n    options: [\n      { value: "us", label: "United States" },\n      { value: "fr", label: "France" },\n    ],\n  }),\n  new Select({\n    key: "city",\n    label: "City",\n    options: [],\n    triggers: [\n      {\n        on: FieldEventType.CHANGE,            // event\n        source: "country",                        // ...of the country field\n        do: TriggerAction.FETCH,                  // action\n        fetchUrl: "/api/cities?country=$value",   // $value = the country just chosen\n        mode: "patch",\n        projection: {\n          target: "options",                      // set the city field\'s options\n          select: { value: "id", label: "name" }, // response: [{ id, name }, ...]\n        },\n      },\n    ],\n  }),\n\n  new FieldArray({\n    key: "items",\n    addButton: true,\n    removeButton: true,\n    fields: [\n      new NumberField({ key: "price", label: "Price" }),\n      new NumberField({ key: "qty", label: "Quantity" }),\n    ],\n    aggregates: [\n      Aggregate.product({\n        field: ["price", "qty"],\n        operator: "lte",\n        value: 2000,\n        message: "total cannot exceed $2000",\n      }),\n    ],\n  }),\n];\n```\n\nRead it with the diagram: the `change` event on `country` reaches the trigger on `city`, the\ntrigger runs `fetch`, the projection shapes the response into `options`, and the `city` field now\nhas those options. A `fetch` always patches the field that owns the trigger, so the trigger sits\non the field that receives the data and `source` names the field it listens to. The `items` rows never touch a trigger; their aggregate checks the whole array\nwhenever a row changes.\n\n## Where next\n\n- [Cookbook](/guides/cookbook): recipes for common forms\n- [README](https://github.com/GilSokolov/preforms/blob/main/README.md): the same ideas with more examples, forms from JSON and from a server\n- [Accessibility](https://github.com/GilSokolov/preforms/blob/main/docs/accessibility.md) and [Security](https://github.com/GilSokolov/preforms/blob/main/docs/security.md)\n',cookbook:`Thirteen recipes for forms people actually build. Each one is a problem, the code, and why it works.
Read [Concepts](/guides/concepts) first if "trigger" and "projection" are new words.

The code on this page is the code in
[\`packages/angular/src/lib/cookbook.spec.ts\`](https://github.com/GilSokolov/preforms/blob/main/packages/angular/src/lib/cookbook.spec.ts). That
file is type-checked (\`pnpm --filter @preforms/angular typecheck:cookbook\`), most recipes are run
in it, and a second spec fails if this page and that file disagree. The edit form (recipe 7) is
compiled but not run, the wizard (recipe 9) has no snippet here, and the rich-text field (recipe 11)
is a component that lives in the example app, which builds it.

Every snippet assumes the imports a form needs: field classes and \`TriggerAction\` from
\`@preforms/ts\`, \`Preforms\` from \`@preforms/angular/core\`, and \`provideNativeForms()\` (or the
Material equivalent) in the component's \`providers\`. The "live example" lines name pages of the
example app (\`pnpm start:example\`, folder \`example-app/src/app/examples\`).

The recipes that are form definitions also exist as plain JSON, for pasting into a prompt or
sending from a server: [cookbook-json.md](/guides/cookbook-json).

1. [Login form](/guides/cookbook#1-login-form)
2. [Signup with matching passwords and date order](/guides/cookbook#2-signup-with-matching-passwords-and-date-order)
3. [Check a username while the user types](/guides/cookbook#3-check-a-username-while-the-user-types)
4. [Country, then city: a dependent select](/guides/cookbook#4-country-then-city-a-dependent-select)
5. [Show and hide fields by another field's value](/guides/cookbook#5-show-and-hide-fields-by-another-fields-value)
6. [Order lines with subtotals and a total cap](/guides/cookbook#6-order-lines-with-subtotals-and-a-total-cap)
7. [Edit form with an unsaved-changes guard](/guides/cookbook#7-edit-form-with-an-unsaved-changes-guard)
8. [Show a server's errors after submit](/guides/cookbook#8-show-a-servers-errors-after-submit)
9. [A multi-step wizard](/guides/cookbook#9-a-multi-step-wizard)
10. [A form that comes from a server as JSON](/guides/cookbook#10-a-form-that-comes-from-a-server-as-json)
11. [A rich-text field, loaded only when used](/guides/cookbook#11-a-rich-text-field-loaded-only-when-used)
12. [Autosave a draft](/guides/cookbook#12-autosave-a-draft)
13. [Keep a draft across reloads](/guides/cookbook#13-keep-a-draft-across-reloads)

## 1. Login form

**Problem:** an email, a password of at least 8 characters, and a submit button that only sends
valid data.

<!-- recipe: login -->
\`\`\`ts
const loginFields = [
  new Email(),
  new Password({ minLength: 8 }),
  new Submit("Sign in"),
];
\`\`\`

\`\`\`html
<preforms [fields]="loginFields" (submittedData)="signIn($event)" />
\`\`\`

\`Email\` and \`Password\` are required by default and \`Email\` checks its own format. \`(submittedData)\`
fires only when the form is valid, with the values keyed by field \`key\`:
\`{ email, password }\`. Nothing to wire for labels, error text or the disabled state.

Live example: [\`basic-form\`](/examples/basic-form).

## 2. Signup with matching passwords and date order

**Problem:** the confirmation must equal the password, and an end date must not come before the
start date.

<!-- recipe: signup -->
\`\`\`ts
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
\`\`\`

A \`validate\` trigger compares the field's own value with another field, named by \`compareTo\`:
\`value <operator> compareTo-value\`. The error appears on the field that owns the trigger, after the
user has touched it. There are 14 operators (\`eq\`, \`gt\`, \`gte\`, \`in\`, \`matches\`, \`empty\`...).
Put the trigger on the field the user fills in last, so the message shows where they are.

Live example: [\`cross-field-validation\`](/examples/cross-field-validation).

## 3. Check a username while the user types

**Problem:** ask the server whether a username is free, without a request per keystroke.

<!-- recipe: username -->
\`\`\`ts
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
\`\`\`

\`validateAsync\` builds the URL from the field's value (\`$value\`, percent-encoded) and \`debounce\`
waits until the user stops typing. A newer request cancels one still in flight, so a slow old
answer cannot overwrite a newer one, and the form is not valid while a check is pending. The
fetcher is \`HttpClient\` through \`providePreformsHttpFetcher()\` or your own function under
\`PREFORMS_FETCHER\`. An empty array, or \`errors: null\`, means the value is fine.

Live example: [\`async-validation\`](/examples/async-validation).

## 4. Country, then city: a dependent select

**Problem:** the city options depend on the country the user chose.

<!-- recipe: dependent-select -->
\`\`\`ts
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
\`\`\`

The trigger sits on \`city\`, the field that receives the data, and \`source: "country"\` makes it
listen to the country's \`change\` events. \`fetch\` requests the URL (\`$value\` is the country just
chosen), the \`projection\` shapes each item into \`{ value, label }\`, and the result patches the
field's \`options\`. A \`fetch\` always patches the field that owns the trigger, which is why the
trigger is on \`city\` and not on \`country\`.

Live example: [\`dynamic-select-fetch\`](/examples/dynamic-select-fetch).

## 5. Show and hide fields by another field's value

**Problem:** a company name only matters for business accounts.

<!-- recipe: show-hide -->
\`\`\`ts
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
\`\`\`

Two \`update\` triggers state the outcome for each value, so the field always follows the select.
\`condition\` runs the trigger only when the changed value matches. Use \`toggle\` for a button that
flips a property each time it is pressed, and \`update\` when the state should follow a value. A
hidden field stays in the DOM with the \`hidden\` attribute.

### One trigger for both outcomes

An \`update\` trigger takes \`else\`, the state for when its condition does not pass, and a
condition can be an expression over the form's values. \`on\` and \`source\` take lists, so one
trigger can keep a property right however many fields it depends on:

\`\`\`ts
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
\`\`\`

The expression has the syntax and sandbox of an output's \`calculation\`
([security](https://github.com/GilSokolov/preforms/blob/main/docs/security.md#expressions)). It is only checked when one of the listed events fires,
so list every field it reads in \`source\`. \`validateForm\` does not look inside it.

The same two triggers drive \`required\` and \`disabled\`, not only \`hidden\`. The state you pass to
\`update\` can hold any field property, so one trigger can change several at once:

<!-- recipe: state-flags -->
\`\`\`ts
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
\`\`\`

The checkbox makes the email required and enabled when ticked, and optional and disabled when
cleared. The button uses \`toggle\`, which flips each listed property (\`hidden\`, \`disabled\`,
\`required\`, ...) every time it is pressed, so it needs no \`condition\`. Prefer \`update\` when the
state should follow a value, because it says the outcome and can be replayed; use \`toggle\` for a
control that is only ever pressed.

Live example: [\`room-selection\`](/examples/room-selection).

## 6. Order lines with subtotals and a total cap

**Problem:** rows of items with a price and quantity, a subtotal per row, and a limit on the total.

<!-- recipe: order-lines -->
\`\`\`ts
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
\`\`\`

\`FieldArray\` gives add and remove buttons and the value as an array of row objects. \`OutputField\`
computes a subtotal per row: \`$index\` is the row, and \`for\` lists the fields that make it
recalculate. The aggregates look at all rows together: \`product\` multiplies the listed fields in
each row and adds the rows up before comparing, and \`unique\` rejects a repeated name. Rows can be
added and removed and the rules keep working.

Live examples: [\`cart-builder\`](/examples/cart-builder) and [\`order-form\`](/examples/order-form).

## 7. Edit form with an unsaved-changes guard

**Problem:** show a saved record, and ask before the user leaves with edits they have not saved.

<!-- recipe: edit-form -->
\`\`\`ts
@Component({
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: \`<preforms [fields]="fields" [value]="saved" warnOnUnload />\`,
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
\`\`\`

\`[value]\` fills the form and resets the "unsaved" state, and \`Preforms.dirty\` turns true on the first
edit. The router guard asks \`window.confirm\` when the form is dirty (provide
\`PREFORMS_LEAVE_CONFIRM\` to show your own dialog), and \`warnOnUnload\` adds the browser's prompt
for closing or reloading the tab. A clean form leaves without a prompt. The guard reads the
\`Preforms\` from the routed component, which is what \`HasPreforms\` asks for.

Live example: the [\`leave-guard\`](/leave-guard) route of the example app.

## 8. Show a server's errors after submit

**Problem:** the server rejects a submit ("email is already taken") and the message belongs on the
field.

<!-- recipe: server-errors -->
\`\`\`ts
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
\`\`\`

\`setErrors\` takes \`{ fieldKey: message }\`, shows each message at once (whatever \`errorTiming\` is),
lists it in the error summary, and clears it when the user edits that field. It returns the keys
that matched no field, so you can show those another way. \`clearErrors()\` removes them all. A
field's own rule errors stay.

## 9. A multi-step wizard

**Problem:** split a long form into steps with a Next and a Back button.

A wizard is not a built-in field. The example app builds one as a custom field on top of
\`mat-stepper\`, about 35 lines of component, which is also the pattern for adding any other layout
to Preforms: a field model plus a component registered for it. Read it in
\`example-app/src/app/examples/extensible-form-wizard\`, and run it as the [\`extensible-wizard\`](/examples/extensible-wizard)
example. It has no snippet here because it is a component, not a form definition, and its gaps
(per-step validation, a native renderer) are listed on the roadmap (FLOW-4).

## 10. A form that comes from a server as JSON

**Problem:** the server, a CMS or an LLM decides which fields a form has.

<!-- recipe: from-json -->
\`\`\`ts
// On the server
const json = JSON.stringify(
  new FormSchema({
    fields: [new Email(), new Password({ minLength: 8 }), new Submit("Sign in")],
  }),
);

// In the browser: <preforms [fields]="form.fields" />
const form = JSON.parse(json);
\`\`\`

A form is data, so \`JSON.stringify\` of a \`FormSchema\` is the whole definition, triggers included,
and the parsed result renders as it is, with no rebuilding step. Two things do not survive JSON:
regular expression flags and function conditions (use an operator condition, and an ISO string for
a date). \`@preforms/ts\` ships a JSON Schema (\`form.schema.json\`) to check a definition before it is
sent. See "Forms as JSON" in the [README](https://github.com/GilSokolov/preforms/blob/main/README.md).

## 11. A rich-text field, loaded only when used

**Problem:** one form needs a rich-text editor, but the editor is large and most pages never show it.

Preforms ships no rich-text field, and should not: an editor is tens of kilobytes the library
cannot spare. Build it as a custom field and register it lazily, so its code is a separate chunk
that downloads only when a form with that field is rendered. This is the [\`lazy-loading\`](/examples/lazy-loading-fields) example
(\`example-app/src/app/examples/lazy-loading\`), with [Quill](https://quilljs.com) through \`ngx-quill\`.

\`\`\`ts
// 1. The field model: a name for the component, nothing else.
export class EditorField extends FormField<string> {
  constructor(key: string) {
    super({ component: "editor", key });
  }
}

// 2. The component. It extends BaseFieldComponent, so it gets \`control\` and \`field\`.
@Component({
  selector: "app-editor",
  imports: [QuillModule, ReactiveFormsModule],
  template: \`<quill-editor [formControl]="control" />\`,
})
export class EditorComponent extends BaseFieldComponent<FormControl<string>, EditorField> {}

// 3. Register it with a loader, once, in the application providers.
providePreformsLazyFields([
  {
    type: "editor",
    loader: () => import("./editor.component").then((m) => m.EditorComponent),
  },
]);
\`\`\`

\`<preforms [fields]="[new EditorField('blogContent'), new Submit('Save')]" />\` now renders the
editor. The loader runs the first time a form contains an \`editor\` field, so a page without one
never fetches Quill. In the example build, Quill is its own chunk of about 50 kB gzipped, kept out
of the initial bundle.

Three things to know before you ship it:

- **The value is HTML.** Quill gives the form a string of markup. Treat it as untrusted on the
  server and sanitize it there, and sanitize it again before showing it anywhere; the form does not.
- **Styles are yours to load.** The example adds Quill's stylesheet from a CDN when the component
  starts, which is fine for a demo. In an app, import the stylesheet in \`angular.json\` or from a
  lazy route instead, so nothing is fetched from a third-party host at run time.
- **It sits outside the built-in field chrome.** The component above shows no label, hint or error.
  Wrap it in \`<preforms-form-field [field]="field" [control]="control" [error]="error">\` (exported by
  \`@preforms/angular/native\`) to get them. Its label points at an element with the field's id, and
  Quill's editor has none, so also give the editor an \`aria-label\` for screen readers.

Only components you registered can be loaded this way; see [Security](https://github.com/GilSokolov/preforms/blob/main/docs/security.md).

## 12. Autosave a draft

**Problem:** save what the user has typed every so often, without showing errors on a form that
is still half filled in.

<!-- recipe: autosave -->
\`\`\`ts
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
\`\`\`

A \`submit\` trigger with \`skipValidation: true\` submits without validating, like a
\`formnovalidate\` button: an invalid form goes through and no error appears. With \`on: "change"\` and
a \`debounce\` it fires once the user pauses. Handle it in \`(submitted)\`: the event has
\`validated: false\`, so you can tell a draft from the real submit (the Publish button, which
validates). The trigger is plain data, so a server can send it in the form JSON like any other.

The form counts as saved after each autosave (\`dirty\` turns false), so the leave guard of recipe 7
stops warning. Put the trigger on each field you want to react to; it can name a \`source\` to
listen to others.

## 13. Keep a draft across reloads

**Problem:** the user closes the tab half way through; when they come back the form should be
where they left it, rows of a repeating group included.

<!-- recipe: draft -->
\`\`\`ts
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
  template: \`<preforms [fields]="fields" [value]="draft" (submitted)="onSubmitted($event)" />\`,
})
export class PostPage {
  // Read once, before the form renders; \`null\` (no draft yet) leaves the form empty.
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
\`\`\`

The loop is recipe 12's autosave plus three steps: **save** the form's \`raw\` value in \`(submitted)\`
when \`validated === false\`, **restore** it by binding the stored value to \`[value]\`, and **clear**
it after the real submit (\`validated\` is absent). \`[value]\` also rebuilds the rows of a field array
to match the draft, and a later \`reset()\` returns to the restored state.

Replace \`localStorage\` with \`sessionStorage\` or your own API as needed. Clear the draft only once
the publish has succeeded, or a failed request loses it. The autosave trigger sits on each field
that should save; a row's field carries it too, so adding a tag alone does not save until the user
types in it.

## Where next

- [Concepts](/guides/concepts) and [Migrating from Reactive Forms](/guides/migrating-from-reactive-forms)
- [README](https://github.com/GilSokolov/preforms/blob/main/README.md): the full feature list
- [Accessibility](https://github.com/GilSokolov/preforms/blob/main/docs/accessibility.md) and [Security](https://github.com/GilSokolov/preforms/blob/main/docs/security.md)
`,"cookbook-json":`The recipes of the [cookbook](/guides/cookbook) that are form definitions, written as plain JSON: the
form a server, a CMS or a model would send. Each one is a list of fields you can paste into a
prompt or hand to \`<preforms [fields]="...">\` after \`normalizeForm\`. For what each setting means,
read the matching recipe in the cookbook and the [cheatsheet](https://github.com/GilSokolov/preforms/blob/main/packages/ts/CHEATSHEET.md).

Every recipe here is checked against \`form.strict.schema.json\` and \`validateForm\` by
\`packages/ts/src/schema/cookbook-json.spec.ts\`, and the angular spec \`cookbook-json.spec.ts\`
renders them and submits two. Not repeated here, because they are Angular code and not a form
definition: the unsaved-changes guard (7), server errors after submit (8), the wizard (9), the
rich-text field (11) and the draft in \`localStorage\` (13). Recipe 10 is this page.

Two notes on the JSON form: give every field an \`id\` (\`normalizeForm\` fills a missing one from
\`key\`, but \`validateForm\` on raw JSON asks for it), and use operator conditions, never functions.

## 1. Login form

An email, a password of at least 8 characters, and a submit button that only sends valid data.

<!-- recipe: login -->
\`\`\`json
[
  { "component": "input", "type": "email", "key": "email", "id": "email", "label": "Email", "required": true },
  { "component": "input", "type": "password", "key": "password", "id": "password", "label": "Password", "required": true, "minLength": 8 },
  { "component": "button", "type": "submit", "id": "submit", "label": "Sign in" }
]
\`\`\`

## 2. Signup with matching passwords and date order

The confirmation must equal the password, and an end date must not come before the start date.
A \`validate\` trigger compares the field's own value with the field named by \`compareTo\`; put it on
the field the user fills in last.

<!-- recipe: signup -->
\`\`\`json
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
\`\`\`

## 3. Check a username while the user types

Ask the server whether a username is free, without a request per keystroke. \`$value\` is the
field's value, percent-encoded; \`debounce\` waits until the user stops typing. The server answers
with a patch for the field: \`[{ "id": "username", "errors": { "taken": { "message": "already taken" } } }]\`;
an empty array means the value is fine.

<!-- recipe: username -->
\`\`\`json
[
  { "component": "input", "key": "username", "id": "username", "label": "Username", "required": true,
    "triggers": [
      { "on": "change", "do": "validateAsync", "fetchUrl": "/api/check-username/$value", "debounce": 300 }
    ] },
  { "component": "button", "type": "submit", "id": "submit", "label": "Register" }
]
\`\`\`

## 4. Country, then city: a dependent select

The city options come from the API when the country changes. The trigger sits on \`city\`, the field
that receives the data, and \`source\` makes it listen to \`country\`. The response is
\`[{ "id": "nyc", "name": "New York" }, ...]\`; the projection turns each item into \`{ value, label }\`
and sets the field's \`options\`.

<!-- recipe: dependent-select -->
\`\`\`json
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
\`\`\`

## 5. Show and hide fields by another field's value

A company name only matters for business accounts. Two \`update\` triggers state the outcome for each
value, so the field always follows the select.

<!-- recipe: show-hide -->
\`\`\`json
[
  { "component": "select", "key": "type", "id": "type", "label": "Account type", "value": "personal",
    "options": ["personal", "business"],
    "triggers": [
      { "on": "change", "do": "update", "target": "company", "condition": "business", "state": { "hidden": false } },
      { "on": "change", "do": "update", "target": "company", "condition": "personal", "state": { "hidden": true } }
    ] },
  { "component": "input", "key": "company", "id": "company", "label": "Company", "hidden": true }
]
\`\`\`

The same two triggers can drive \`required\` and \`disabled\`, and \`toggle\` flips properties each time
a button is pressed:

<!-- recipe: state-flags -->
\`\`\`json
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
\`\`\`

## 6. Order lines with subtotals and a total cap

Rows of items with a price and quantity, a subtotal per row, and a limit on the total. \`for\` lists
the fields that make the subtotal recalculate; the aggregates look at all rows together.

<!-- recipe: order-lines -->
\`\`\`json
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
\`\`\`

## 12. Autosave a draft

Save what the user has typed every so often, without errors on a half-filled form. A \`submit\`
trigger with \`skipValidation\` submits without validating; with \`on: "change"\` and a \`debounce\` it
fires once the user pauses. Handle it in \`(submitted)\`: a draft has \`validated: false\`, the real
submit does not.

<!-- recipe: autosave -->
\`\`\`json
[
  { "component": "input", "key": "title", "id": "title", "label": "Title",
    "triggers": [{ "on": "change", "do": "submit", "skipValidation": true, "debounce": 800 }] },
  { "component": "input", "key": "body", "id": "body", "label": "Body", "required": true },
  { "component": "button", "type": "submit", "id": "submit", "label": "Publish" }
]
\`\`\`
`,"generate-form":`"Describe a form" and get one that is valid and renders. A model writes the form as JSON; your
code checks it and sends the problems back until it passes. Three parts:

1. **A prompt** that says what a form is and which rules to follow.
2. **The strict schema**, so the model can only write settings that exist.
3. **The repair loop** ([repair-loop.md](https://github.com/GilSokolov/preforms/blob/main/docs/repair-loop.md)), for what a schema cannot see, such as
   a trigger that targets a field nobody has.

The demo is the [**Describe a form**](/examples/generate-form) example in the example app. It uses a scripted stand-in for
the model, so it runs offline and answers the same way every time: its first answer has a
mistake, the loop sends it back, and the second answer is rendered.

## The loop

You supply \`generate\`: a function that calls your model with the system prompt, the
conversation and the schema, and returns the model's text. The loop does the rest.

\`\`\`ts
export type Message = { role: 'user' | 'assistant'; content: string };

/** What the loop sends your model call: the rules, the conversation, and the schema. */
export type Request = { system: string; messages: Message[]; schema: Record<string, unknown> };

/** Your model call. Pass \`schema\` as the response format if your API can enforce one. */
export type Generate = (request: Request) => Promise<string>;

/** One try: what the model said, and what was wrong with it (empty when it was fine). */
export type Attempt = { answer: string; problems: string[] };

export const SYSTEM_PROMPT = \`You write forms for Preforms, as JSON.
Reply with one JSON object, {"fields": [...]}, and nothing else.
- Give every field that holds a value a unique "key". Leave "id" out; it is filled from "key".
- Use only the components and settings in the schema.
- A trigger's "target" is the "key" of another field. Show and hide with "update" and a "state".
- No functions, no code, no comments. Every URL is relative or https.\`;

/** Models often wrap JSON in a code fence; take it off. */
const unfence = (text: string) => text.trim().replace(/^\`\`\`(?:json)?\\s*|\\s*\`\`\`$/g, '');

/**
 * Ask for a form, check it, and send the problems back until it is valid or the attempts
 * run out. \`form\` is set only when an attempt passed. \`check\` adds your own tests, such as
 * the strict JSON Schema with a validator library; return a message for each problem.
 */
export async function generateForm(
  prompt: string,
  generate: Generate,
  schema: Record<string, unknown>,
  options: {
    attempts?: number;
    system?: string;
    components?: string[];
    check?: (form: Form) => string[];
  } = {},
): Promise<{ form?: Form; attempts: Attempt[] }> {
  const { attempts = 3, system = SYSTEM_PROMPT, components = [], check } = options;
  const messages: Message[] = [{ role: 'user', content: prompt }];
  const tried: Attempt[] = [];
  for (let i = 0; i < attempts; i++) {
    const answer = await generate({ system, messages: [...messages], schema });
    let problems: string[];
    let form: Form | undefined;
    try {
      form = normalizeForm(JSON.parse(unfence(answer)) as Form);
      if (!Array.isArray(form.fields)) throw new Error('The answer has no \`fields\` list.');
      problems = [
        ...validateForm(form, { json: true, components })
          .filter((issue) => issue.severity === 'error')
          .map((issue) => \`\${issue.path}: \${issue.message} \${issue.fix}\`),
        ...(check?.(form) ?? []),
      ];
    } catch (error) {
      problems = [String(error)];
    }
    tried.push({ answer, problems });
    if (problems.length === 0) return { form, attempts: tried };
    messages.push(
      { role: 'assistant', content: answer },
      { role: 'user', content: \`Fix these problems and send the whole form again:\\n\${problems.join('\\n')}\` },
    );
  }
  return { attempts: tried };
}
\`\`\`

It needs \`normalizeForm\` and \`validateForm\` from \`@preforms/ts\` and the \`Form\` type from
\`@preforms/ts/json-schema\`. This is the code the example runs; the full file is
[\`generate-form.ts\`](https://github.com/GilSokolov/preforms/blob/main/example-app/src/app/examples/generate-form/generate-form.ts), and a spec
fails if the block above drifts from it.

## Use it with a real model

Call your API inside \`generate\`, and pass the schema as its structured-output format when it
supports one:

\`\`\`ts
import { FORM_JSON_SCHEMA } from '@preforms/ts/json-schema';

const generate: Generate = async ({ system, messages, schema }) => {
  // Your API call. Send \`system\`, \`messages\` and, if it can enforce a JSON Schema, \`schema\`.
  // Return the text of the reply.
};

const { form, attempts } = await generateForm('A signup form with a company field for teams', generate, FORM_JSON_SCHEMA);
\`\`\`

Render the result with \`<preforms [fields]="form.fields" />\`, as the example does.

- **Add the cheatsheet to the prompt.** Pass \`system: SYSTEM_PROMPT + cheatsheet\`, where
  \`cheatsheet\` is the text of \`@preforms/ts/CHEATSHEET.md\`: it lists every component, trigger
  action and operator. Without it the model works from the schema alone.
- **Check the strict schema too.** If your API cannot enforce a schema, \`validateForm\` does not
  report a misspelled setting. On a server, pass \`check\` a validator over
  \`@preforms/ts/form.strict.schema.json\`:

  \`\`\`ts
  import Ajv2020 from 'ajv/dist/2020.js';

  const validate = new Ajv2020({ allErrors: true, strict: false }).compile(strictSchema);
  const check = (form: Form) =>
    validate(form) ? [] : (validate.errors ?? []).map((e) => \`\${e.instancePath || '/'} \${e.message}\`);
  \`\`\`

  Keep this out of the browser: Ajv builds code at run time, which a strict
  Content-Security-Policy forbids.
- **Name your own components.** Pass \`components: ['map']\`, and describe them in the prompt.

## What it does not do

- **A valid form is not a trusted form.** The loop checks that a form works, not that it is
  safe: a model can write one that sends what the user types to the wrong place. Limit the
  hosts a generated form can reach and read [security.md](https://github.com/GilSokolov/preforms/blob/main/docs/security.md) before you render one.
- **It does not bound size.** A model can write a form with thousands of fields; cap the
  field count yourself.
- **It does not know your intent.** A form can pass every check and still not be the one the
  person asked for. Show it to them before they rely on it.
`,"migrating-from-reactive-forms":'This page maps what you write with Angular\'s `FormGroup` API onto Preforms, side by side. Read\n[Concepts](/guides/concepts) first if "trigger" and "projection" are new words.\n\n## Should you migrate?\n\nPreforms pays off when behavior (loading options, async checks, showing and hiding, cross-field\nrules) can live in the form definition, or when the form comes from a server. A fixed form that\nyou want typed down to each control is better left in Reactive Forms: `Preforms<T>` takes the\nvalue type from you, and the field list is runtime data, so nothing is inferred from it. The\n[README comparison](https://github.com/GilSokolov/preforms/blob/main/README.md) has the full table, and you can migrate one form at a time.\n\n## The big change\n\nReactive Forms builds a `FormGroup` in code and binds each control in the template. Preforms takes\na list of field objects and builds the group, the controls and the markup for you. You no longer\nhold a `FormGroup`: `<preforms>` keeps it to itself, and you reach the form through its outputs,\nits `state` signals and a handle.\n\n## A whole form, before and after\n\nReactive Forms:\n\n```ts\n@Component({\n  imports: [ReactiveFormsModule],\n  template: `\n    <form [formGroup]="form" (ngSubmit)="signIn()">\n      <label>Email <input formControlName="email" type="email" /></label>\n      @if (form.controls.email.touched && form.controls.email.errors) {\n        <small>Enter a valid email</small>\n      }\n      <label>Password <input formControlName="password" type="password" /></label>\n      <button [disabled]="form.invalid">Sign in</button>\n    </form>\n  `,\n})\nexport class LoginComponent {\n  form = new FormGroup({\n    email: new FormControl("", [Validators.required, Validators.email]),\n    password: new FormControl("", [Validators.required, Validators.minLength(8)]),\n  });\n\n  signIn() {\n    if (this.form.valid) this.http.post("/api/login", this.form.value).subscribe();\n  }\n}\n```\n\nPreforms:\n\n```ts\n@Component({\n  imports: [Preforms],\n  providers: [provideNativeForms()],\n  template: `<preforms [fields]="fields" (submittedData)="signIn($event)" />`,\n})\nexport class LoginComponent {\n  fields = [\n    new Email(),\n    new Password({ minLength: 8 }),\n    new Submit("Sign in"),\n  ];\n\n  signIn(value: Record<string, unknown>) {\n    this.http.post("/api/login", value).subscribe();\n  }\n}\n```\n\n`(submittedData)` fires only when the form is valid, so the `if (this.form.valid)` check goes away.\nThe labels, the error text and the disabled state are the renderer\'s job. `Email` and `Password`\nare required by default (their constructors default `required` to true), and `Email` brings its\nown email check.\n\n## Concept map\n\n| Reactive Forms | Preforms |\n|---|---|\n| `new FormControl(value)` | A field model with a `key` and a `value`: `new TextField({ key: "city", value: "Paris" })` |\n| `new FormGroup({...})` | The `fields` list. The group is built for you |\n| `formControlName="email"` in the template | Nothing. The renderer binds each field |\n| `FormArray` | `FieldArray`, with add and remove buttons, row templates and aggregates |\n| `form.value` | `(submittedData)` on submit, `(valueChange)` or `[(value)]` while editing, `f.state.value()` as a signal |\n| `form.valid`, `dirty`, `touched`, `pending` | `f.state.valid()`, `dirty()`, `touched()`, `pending()` signals |\n| `form.patchValue({...})` / `setValue` | `[value]="{ city: \'Paris\' }"`, or a trigger with `do: "update"` |\n| `form.reset()` | A `Reset` field, a `reset` trigger, or a new `[value]` (reset goes back to the values passed through `[value]`) |\n| `form.disable()` | `[disabled]="saving"` on `<preforms>` |\n| `control.setErrors({...})` from a server reply | `f.setErrors({ email: "is already taken" })`, with `clearErrors()` |\n| `control.valueChanges.subscribe(...)` | A trigger, or `@FieldEvent({ type: "change", field: "email" })` inside a custom field |\n| `form.markAllAsTouched()` | `touchAll()` on the form handle or the service |\n| `ControlValueAccessor` | A custom field model plus component, or a control that follows the Signal Forms contract (a `value` `model()`) |\n\n## Validators\n\nBuilt-in validators become field settings:\n\n| Reactive Forms | Preforms |\n|---|---|\n| `Validators.required` | `required: true` |\n| `Validators.minLength(8)`, `maxLength(20)` | `minLength: 8`, `maxLength: 20` |\n| `Validators.min(1)`, `max(10)` | `min: 1`, `max: 10` |\n| `Validators.pattern(/^\\d+$/)` | `pattern: [/^\\d+$/, "digits only"]` (a regex or string, and the message) |\n| `Validators.email` | The `Email` field |\n\nError text comes from a table of messages, one function per rule, so there is no template `@if`\nper error. The pattern rule carries its own message, as above. When a form is written as JSON, a\npattern is a string.\n\n### Cross-field rules\n\nA group validator that compares two controls becomes a `validate` trigger on one of the fields:\n\n```ts\n// Reactive Forms\nform = new FormGroup(\n  { password: new FormControl(""), confirm: new FormControl("") },\n  { validators: (g) => g.value.password === g.value.confirm ? null : { mismatch: true } },\n);\n```\n\n```ts\n// Preforms\nnew Password({ key: "password", minLength: 8 }),\nnew Password({\n  key: "confirmPassword",\n  triggers: [\n    {\n      on: "input",\n      do: TriggerAction.VALIDATE,\n      validation: { operator: "eq", compareTo: "password", message: "must match password" },\n    },\n  ],\n}),\n```\n\nThe error shows on `confirmPassword`, not on the group, which is usually where you wanted it.\nThere are 14 operators (`eq`, `gt`, `gte`, `in`, `matches`, `empty`...), and `compareTo` takes a\ndot path.\n\n### Async validators\n\n```ts\n// Reactive Forms\nnew FormControl("", { asyncValidators: [uniqueUsername(this.http)], updateOn: "blur" });\n```\n\n```ts\n// Preforms\nnew UserName({\n  triggers: [\n    {\n      on: "change",\n      do: TriggerAction.VALIDATE_ASYNC,\n      fetchUrl: "/api/check-username/$value",\n      debounce: 300,\n    },\n  ],\n});\n```\n\nThe URL is built from the field\'s value and percent-encoded, a newer request cancels one still in\nflight, and `pending()` is true while the check runs. The server answers with a patch for the\nfield, such as `[{ "id": "username", "errors": { "taken": { "message": "already taken" } } }]`\n(an empty array or `errors: null` means valid), and the field shows that message. There is no\nerror key to map in a template.\n\n### A validator that only code can express\n\nA validator function has no field setting. There are two routes: a `validateAsync` trigger that asks\nyour server, or a custom field type registered with `validators` or `asyncValidators`\n(`PreformsRegistry.register(type, loader, { validators })`), which takes Angular `ValidatorFn`s. If you have many of these, say so in an issue: it would shape what Preforms\nadds.\n\n## Reacting to changes\n\nThe usual Reactive Forms pattern is a `valueChanges` subscription that patches another control.\nThat becomes a trigger on the field that changes:\n\n```ts\n// Reactive Forms: show "company" only for business accounts\nform.controls.type.valueChanges.subscribe((type) => {\n  type === "business" ? form.controls.company.enable() : form.controls.company.disable();\n});\n```\n\n```ts\n// Preforms\nnew Select({\n  key: "type",\n  options: [{ value: "personal", label: "Personal" }, { value: "business", label: "Business" }],\n  triggers: [\n    { on: "change", do: TriggerAction.UPDATE, target: "company", condition: "business", state: { hidden: false } },\n    { on: "change", do: TriggerAction.UPDATE, target: "company", condition: "personal", state: { hidden: true } },\n  ],\n}),\nnew TextField({ key: "company", hidden: true }),\n```\n\nTwo `update` triggers say the state outright for each value. `toggle` flips the listed\nproperties every time its trigger fires, so use it for a button and use `update` when the state\nshould follow a value.\n\nDependent options (a `valueChanges` plus an HTTP call plus `setValue`) are one `fetch` trigger with\na projection, shown in [Concepts](/guides/concepts#all-four-together).\n\n## Arrays\n\n`FormArray` plus a `FormGroup` factory plus add and remove methods becomes:\n\n```ts\nnew FieldArray({\n  key: "items",\n  addButton: true,\n  removeButton: true,\n  fields: [new TextField({ key: "name" }), new NumberField({ key: "qty" })],\n  aggregates: [Aggregate.unique("name")],\n});\n```\n\nThe value is an array of row objects, as `FormArray` of groups gives you. Rules over all rows\n(`sum`, `count`, `avg`, `product`, `unique`) are `aggregates`, where Reactive Forms makes you write\nan array validator.\n\n## Things that do not carry over\n\n- **No `FormGroup` in your hands.** You cannot call `form.get("a.b")` or add a control from the\n  outside. Change the `fields` input, use `[value]`, or use a trigger.\n- **No `updateOn`.** Choose the event on a trigger (`input`, `change`, `blur`) and add `debounce`.\n- **No `ControlValueAccessor` for the whole form.** `<preforms>` cannot be used as a control\n  inside another form.\n- **Typing is manual.** `Preforms<Login>` states the value shape, and nothing checks it against\n  the field list.\n\n## A migration order that works\n\n1. Pick one form with simple validators and port it as shown above.\n2. Replace its `valueChanges` subscriptions with triggers, one at a time.\n3. Move cross-field group validators to `validate` triggers.\n4. Last, move whatever loads data (options, defaults) to `fetch` triggers with projections.\n\nReactive Forms and Preforms forms can live in the same app and the same page.\n\n## Where next\n\n- [Concepts](/guides/concepts)\n- [README](https://github.com/GilSokolov/preforms/blob/main/README.md): forms from JSON, server errors, form state as signals\n- [Accessibility](https://github.com/GilSokolov/preforms/blob/main/docs/accessibility.md) and [Security](https://github.com/GilSokolov/preforms/blob/main/docs/security.md)\n',"migrating-from-formly":'This page maps what you write with [ngx-formly](https://formly.dev) onto Preforms, side by side.\nRead [Concepts](/guides/concepts) first if "trigger" and "projection" are new words. The Formly code\nbelow is the usual v6 style (`props`, `expressions`, `fieldGroup`); check it against the\nversion you run.\n\n## Should you migrate?\n\nBoth turn a list of field objects into a form. They differ in where behavior lives.\n\n- **Formly** keeps behavior in strings and functions on the field config\n  (`hideExpression`, `expressions`, `validators`, `hooks`), reads and writes a `model` object you\n  own, and draws fields through types and wrappers.\n- **Preforms** keeps behavior in data: a field lists its `triggers` (`on` an event, `do` an\n  action), and the whole form, behavior included, is plain JSON that a server or a model can\n  send. Expressions are interpreted by a sandbox, never compiled with `new Function` or `eval`.\n\nPreforms pays off when forms come from a server or a model, when you want behavior you can\nstore and diff, or when you want the built-in checks (`validateForm`, a JSON Schema). Formly\npays off when you rely on its wrapper system, `model` mutation or the many UI packages built\nfor it. You can migrate one form at a time.\n\n## A whole form, before and after\n\nFormly:\n\n```ts\n@Component({\n  imports: [ReactiveFormsModule, FormlyModule, FormlyBootstrapModule],\n  template: `\n    <form [formGroup]="form" (ngSubmit)="signIn()">\n      <formly-form [form]="form" [fields]="fields" [model]="model"></formly-form>\n      <button type="submit" [disabled]="form.invalid">Sign in</button>\n    </form>\n  `,\n})\nexport class LoginComponent {\n  form = new FormGroup({});\n  model = { email: "", password: "" };\n  fields: FormlyFieldConfig[] = [\n    { key: "email", type: "input", props: { label: "Email", type: "email", required: true } },\n    { key: "password", type: "input", props: { label: "Password", type: "password", required: true, minLength: 8 } },\n  ];\n\n  signIn() {\n    if (this.form.valid) this.http.post("/api/login", this.model).subscribe();\n  }\n}\n```\n\nPreforms:\n\n```ts\n@Component({\n  imports: [Preforms],\n  providers: [provideNativeForms()],\n  template: `<preforms [fields]="fields" (submittedData)="signIn($event)" />`,\n})\nexport class LoginComponent {\n  fields = [new Email(), new Password({ minLength: 8 }), new Submit("Sign in")];\n\n  signIn(value: Record<string, unknown>) {\n    this.http.post("/api/login", value).subscribe();\n  }\n}\n```\n\nThere is no `FormGroup` and no `model` to hold: `<preforms>` keeps the group, and you get the\nvalue from `(submittedData)` (only when valid), `(valueChange)` or `[(value)]`. The field list\ncan also be JSON:\n\n```json\n[\n  { "component": "input", "type": "email", "key": "email", "id": "email", "label": "Email", "required": true },\n  { "component": "input", "type": "password", "key": "password", "id": "password", "label": "Password", "required": true, "minLength": 8 },\n  { "component": "button", "type": "submit", "label": "Sign in" }\n]\n```\n\n## Concept map\n\n| Formly | Preforms |\n|---|---|\n| `FormlyFieldConfig` | A field model (`TextField`, `Select`...) or its JSON, with a `component` name |\n| `type: "input"` | `component: "input"` (class `TextField`) |\n| `props: { label, required, minLength }` | The same settings on the field itself: `label`, `required`, `minLength` |\n| `props.type: "email"` | `type: "email"`, or the `Email` class |\n| `props.options` | `options: ["a", "b"]` or `[{ value, label }]` |\n| `defaultValue` | `value` |\n| `model` | `[value]` in, `(valueChange)` or `[(value)]` out |\n| `fieldGroup` | `FieldGroup`: an object in the value, with `fields` |\n| `fieldGroup` with no `key` (layout only) | `FormRow`, `FormGrid`, `Fieldset` or `Details` |\n| `type: "repeat"` with `fieldArray` | `FieldArray`: rows, add and remove, `minItems`, `maxItems` |\n| `className` | `className` |\n| `FormlyModule.forRoot({ types })` | `@PreformsElement({ component: "name" })` on a component |\n| Wrappers (`wrappers: ["form-field"]`) | The renderer draws label, hint and error. Another look is a custom component or theming ([docs/theming.md](https://github.com/GilSokolov/preforms/blob/main/docs/theming.md)) |\n| `form.valid`, `form.value` | `f.state.valid()`, `f.state.value()` signals, or the outputs |\n\n## Dynamic behavior\n\n### Show and hide\n\nFormly:\n\n```ts\n{ key: "company", type: "input", props: { label: "Company" }, hideExpression: "!model.isBusiness" }\n```\n\nPreforms: the controlling field says what happens when it changes.\n\n```ts\nnew Checkbox({\n  key: "isBusiness",\n  id: "isBusiness",\n  triggers: [\n    { on: "change", do: "toggle", target: "company", toggle: ["hidden"], condition: { operator: "eq", value: false } },\n  ],\n}),\nnew TextField({ key: "company", id: "company", hidden: true }),\n```\n\n`target` is a field `id`. Use `update` with `state: { hidden: false }` when the flag should follow\nthe value instead of flipping each time ([docs/cookbook.md](/guides/cookbook) has both).\n`required` and `disabled` work the same way, in place of Formly\'s\n`expressions: { "props.required": "model.isBusiness" }`.\n\n### Validators\n\n| Formly | Preforms |\n|---|---|\n| `props.required`, `minLength`, `maxLength`, `min`, `max`, `pattern` | The same names as field settings |\n| `validators: { validation: ["email"] }` | The `Email` field, or `type: "email"` |\n| A custom `validation` function | A `validate` trigger ([below](/guides/migrating-from-formly#cross-field-rules)), or a custom field |\n| `asyncValidators` | A `validateAsync` trigger with a `fetchUrl` |\n| `validation: { messages: {...} }` | `providePreformsValidationMessages(...)`, one function per rule |\n\n### Cross-field rules\n\nFormly puts a group validator on the parent. Preforms puts a `validate` trigger on the field\nthat shows the error:\n\n```ts\nnew Password({ key: "password", id: "password", minLength: 8 }),\nnew Password({\n  key: "confirmPassword",\n  id: "confirmPassword",\n  triggers: [\n    { on: "input", do: "validate", validation: { operator: "eq", compareTo: "password", message: "must match password" } },\n  ],\n}),\n```\n\n### Options from a server\n\nFormly takes an `Observable` in `props.options`:\n\n```ts\n{ key: "country", type: "select", props: { options: this.http.get<Option[]>("/api/countries") } }\n```\n\nPreforms describes the request, so it stays data:\n\n```ts\nnew Select({\n  key: "country",\n  options: [],\n  triggers: [\n    {\n      on: "init",\n      do: "fetch",\n      fetchUrl: "/api/countries",\n      mode: "patch",\n      projection: { target: "options", select: { value: "id", label: "name" } },\n    },\n  ],\n}),\n```\n\nFor a request whose URL depends on another field, put `{key}` in `fetchUrl`. Which hosts a form may\nreach is set in the app with `providePreformsFetchPolicy` ([docs/security.md](https://github.com/GilSokolov/preforms/blob/main/docs/security.md)).\n\n### Computed values\n\nFormly: `expressions: { "model.total": "model.price * model.qty" }`. Preforms: an `OutputField`\nwith a sandboxed `calculation` and the keys it reads in `for`:\n\n```ts\nnew OutputField({ key: "total", for: ["price", "qty"], calculation: "Number(price) * Number(qty)" })\n```\n\n## What does not carry over\n\n- **`hooks`** (`onInit`, `onChanges`) and functions on the config. Preforms has no per-field\n  lifecycle hooks; use a trigger (`on: "init"`, `on: "change"`) or `@FieldEvent` in a custom field.\n- **Wrappers.** There is no wrapper chain; the renderer draws the field, and a different look\n  is a custom component.\n- **Mutating `model`.** The form owns its value. Read it from the outputs; set it with `[value]`\n  or an `update` trigger.\n- **Formly UI packages.** Preforms ships a native HTML renderer and a Material one.\n  [docs/field-matrix.md](https://github.com/GilSokolov/preforms/blob/main/docs/field-matrix.md) says which renderer draws which field.\n- **Expression strings with arbitrary JavaScript.** Preforms expressions are a small\n  sandboxed language ([docs/security.md](https://github.com/GilSokolov/preforms/blob/main/docs/security.md) lists what you can write).\n\n## A migration order that works\n\n1. Render one existing Formly form with `<preforms>` next to it, from the same field data.\n2. Move static settings first (`label`, `required`, `options`); they keep their names.\n3. Turn each `hideExpression` and `expressions` into a trigger, one at a time.\n4. Move validators; cross-field ones become `validate` triggers.\n5. Run `validateForm(form)` ([docs/repair-loop.md](https://github.com/GilSokolov/preforms/blob/main/docs/repair-loop.md)); it finds a trigger aimed at a\n   missing id and the other mistakes a renderer ignores quietly.\n',troubleshooting:'Problems people hit, with the cause and the fix. Each entry names the message or symptom first.\nIt starts from what the code and the checks report, so add a row when a real issue turns up.\n\n**First step for any form that misbehaves:** run `validateForm(form)` (or\n`npx @preforms/ts validate form.json`). It finds a trigger aimed at a missing id, a keyed field\nwith no `id`, an unknown component and a bad `{placeholder}`, each with a path and a fix. In a\ndevelopment build `<preforms>` runs it for you and logs what it finds. Add `[debug]="true"` to\nlog every trigger and what became of it.\n\n## `Unknown field type: <name>`\n\nNo component is registered for that `component` name. Either the renderer is not provided\n(add `provideNativeForms()` or `provideMaterialForms()` to the app\'s providers), or the name is\nwrong or a custom one you did not register (`@PreformsElement({ component: "<name>" })`, or\n`providePreformsLazyFields` for a lazy one). The `Meter` model has no renderer yet.\n[docs/field-matrix.md](https://github.com/GilSokolov/preforms/blob/main/docs/field-matrix.md) says which renderer draws what. Use one renderer per\napp.\n\n## A trigger does nothing\n\nAlmost always an id problem. A trigger finds fields by `id`, not `key`:\n\n- `target` or `source` names an id no field has (`validateForm` reports\n  `unknown-trigger-target` and `unknown-trigger-source`).\n- The field has a `key` but no `id` (`missing-id`). Class-built fields get an id from the key;\n  raw JSON does not until `normalizeForm` runs.\n- A `fetch`, `validateAsync` or `load` trigger sits on the wrong field: these change the field\n  that owns them and ignore `target` (`fetch-target-ignored`).\n- A `condition` names a key that does not exist (`unknown-condition-field`), so it never passes.\n\n## `Preforms blocked a request to "<url>"`\n\nThe fetch policy refused the URL. With `providePreformsFetchPolicy({ allowedHosts: [...] })`\nonly those hosts may be reached; with `[trusted]="false"` and no policy, nothing may be, not\neven a relative URL. Add the host (and `allowRelative: true` for same-origin paths).\n[docs/security.md](https://github.com/GilSokolov/preforms/blob/main/docs/security.md) has the details.\n\n## Fields from a server are missing, or a console error says one was removed\n\n`[trusted]="false"` removes what an untrusted form must not render: a field whose `component`\nis not built in, and an `iframe`, `form-image` or `link` whose URL the policy does not allow.\nEach removal is reported with `console.error`. A form over 500 fields, or nested more than 12\nlevels, is rejected whole, and an `array` holds at most 100 rows.\n\n## A field looks stale after a trigger changed it\n\nField state is changed in place and the service refreshes the root view only, so a component\nthat sets `ChangeDetectionStrategy.OnPush` will not redraw. Leave field components on the\ndefault strategy. This is why the library\'s own field components do.\n\n## The value has strings where I expected numbers or booleans\n\nNumbers and booleans are typed by the field, not the JSON. Use `component: "number"` (or\n`type: "number"`) for a number and `checkbox` or `toggle` for a boolean. A plain `input` holds\na string.\n\n## A `calculation` shows nothing\n\n`OutputField.calculation` is a sandboxed expression, not JavaScript: no `eval`, only the\ndocumented operators and functions. Check `for` lists the keys it reads, and inside an array\nrow use the row\'s own field names. [docs/security.md](https://github.com/GilSokolov/preforms/blob/main/docs/security.md) lists what you can write.\n\n## My form from a model fails `validateForm`\n\nFeed the issues back to the model; each has a `fix`. [docs/repair-loop.md](https://github.com/GilSokolov/preforms/blob/main/docs/repair-loop.md) shows\nthe loop. Common ones: a function in the JSON (`function-value`, use a JSON `condition` or a\n`calculation` string), a duplicate `id` or `key`, and a `select` with no `options`.\n\n## Still stuck\n\nOpen an issue with the form (code or JSON), the package versions, and what you saw. For a\nsecurity problem use the private route in [SECURITY.md](https://github.com/GilSokolov/preforms/blob/main/SECURITY.md).\n'};var L=t=>["/guides",t],I=(t,n)=>n.id;function j(t,n){if(t&1){let e=S();r(0,"p",1)(1,"a",2),m(2,"Docs"),s()(),r(3,"h1"),m(4),s(),r(5,"div",3,0),f("click",function(i){h(e);let a=g(6),O=d();return p(O.openSection(i,a))}),r(7,"markdown",4),f("ready",function(){h(e);let i=g(6),a=d();return p(a.addSectionIds(i))}),s()()}if(t&2){let e=d();l(4),y(e.guide.heading),l(3),u("data",e.markdown)}}function G(t,n){if(t&1&&(r(0,"li")(1,"a",6),m(2),s()()),t&2){let e=n.$implicit;l(),u("routerLink",x(2,L,e.id)),l(),y(e.title)}}function _(t,n){if(t&1&&(r(0,"h1"),m(1,"Docs"),s(),r(2,"ul",5),T(3,G,3,4,"li",null,I),s()),t&2){let e=d();l(3),F(e.guides)}}var M=class t{guides=b;route=c(P).snapshot;location=c(E);app=c(v);id=this.route.paramMap.get("id")??"";guide=b.find(n=>n.id===this.id);markdown=q[this.id]??"";addSectionIds(n){for(let o of Array.from(n.querySelectorAll("h2, h3, h4")))o.id=o.textContent.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu,"").replace(/\s/g,"-");let{fragment:e}=this.route;e&&this.app.whenStable().then(()=>this.scrollTo(n,e))}openSection(n,e){if(n.ctrlKey||n.metaKey||n.shiftKey)return;let o=n.target.closest("a")?.getAttribute("href"),[i,a]=o?.split("#")??[];i!==`/guides/${this.id}`||!a||(n.preventDefault(),this.location.go(`${i}#${a}`),this.scrollTo(e,a))}scrollTo(n,e){Array.from(n.querySelectorAll("[id]")).find(o=>o.id===e)?.scrollIntoView()}static \u0275fac=function(e){return new(e||t)};static \u0275cmp=w({type:t,selectors:[["app-guide"]],decls:2,vars:1,consts:[["body",""],[1,"crumb"],["routerLink","/guides"],[3,"click"],[1,"guide-body",3,"ready","data"],[1,"guide-list"],[3,"routerLink"]],template:function(e,o){e&1&&k(0,j,8,2)(1,_,5,0),e&2&&A(o.guide?0:1)},dependencies:[R,N,C],styles:["[_nghost-%COMP%]{display:block;max-width:820px;padding:2rem 1.5rem 3rem;color:var(--body)}h1[_ngcontent-%COMP%]{font-family:var(--mono);color:var(--bright);letter-spacing:-.03em;margin:0 0 1rem}.crumb[_ngcontent-%COMP%]{margin:0 0 .5rem;color:var(--muted)}.guide-list[_ngcontent-%COMP%]{line-height:2}a[_ngcontent-%COMP%]{color:var(--teal, #3dcfb6)}"]})};export{M as GuideComponent};
