# Preforms

[![npm](https://img.shields.io/npm/v/@preforms/angular?label=%40preforms%2Fangular)](https://www.npmjs.com/package/@preforms/angular)
[![CI](https://img.shields.io/github/actions/workflow/status/GilSokolov/preforms/ci.yml?branch=main&label=CI)](https://github.com/GilSokolov/preforms/actions/workflows/ci.yml)
[![license](https://img.shields.io/npm/l/@preforms/angular)](https://github.com/GilSokolov/preforms/blob/main/LICENSE)
[![@preforms/ts size](https://img.shields.io/bundlejs/size/@preforms/ts?label=%40preforms%2Fts%20gzip)](https://bundlejs.com/?q=@preforms/ts)

**Define fields. Attach triggers. Let the form handle the rest.**

A **TypeScript-first** form engine for Angular that makes complex forms feel simple.

- Async validation? One trigger.
- Dependent selects from an API? One projection.
- Dynamic cart validation? One aggregate.
- Lazy-loaded custom fields? Built in.
- A Pokémon battle powered by form state? Somehow, yes.

**[Full docs and examples →](https://preforms.dev/)**

## Quick Start

```sh
npm i @preforms/ts @preforms/angular @angular/cdk
```

Install the Preforms packages for Angular apps: `@preforms/ts` defines the field
models and trigger types, while `@preforms/angular` renders them. `@angular/cdk`
powers drag-and-drop array fields.

```ts
import { Component } from "@angular/core";
import { Preforms } from "@preforms/angular/core";
import { provideNativeForms } from "@preforms/angular/native";
import { Email, Password, SubmitButton } from "@preforms/ts";

@Component({
  selector: "app-login",
  imports: [Preforms],
  providers: [provideNativeForms()],
  template: `<preforms [fields]="fields" />`,
})
export class LoginComponent {
  fields = [new Email(), new Password(), new SubmitButton("Sign in")];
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
  fields = [new Email(), new Password(), new SubmitButton("Sign in")];

  signIn(value: Record<string, unknown>) {
    console.log(value); // { email: "...", password: "..." }
  }
}
```

`(submitted)` emits the same payload plus a `FormData` copy and the form's
`action` and `method`. `(fieldChange)` fires on every field event.

## Set Initial Values

Give a field its own `value`, or patch several at once with `[value]`:

```ts
import { Email, SubmitButton, TextField } from "@preforms/ts";

fields = [
  new Email("ann@example.com"), // a field's own initial value
  new TextField({ key: "city" }),
  new SubmitButton("Save"),
];
```

```html
<preforms [fields]="fields" [value]="{ city: 'Paris' }" />
```

`[value]` and `[fields]` can be bound in either order. Reset restores the values
passed through `[value]`, on top of each field's own `value`.

## Why It Feels Different

A field can declare behavior, not just shape:

```ts
new UserName({
  required: true,
  triggers: [
    {
      on: FormFieldEventType.CHANGE,
      do: TriggerAction.VALIDATE_ASYNC,
      fetchUrl: "/api/check-username/$value",
    },
  ],
});
```

That field validates itself through the form engine. No component subscription,
no custom validator class, no state glue.

## API Data Becomes Form State

```ts
triggers: [
  {
    on: FormFieldEventType.INIT,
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
      calculation: "Number(items[$index].price) * Number(items[$index].qty)",
      for: ["price[$index]", "qty[$index]"],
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
provideDynamicFormLazyFields([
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
- Field icons that can run actions, commands, or expressions
- Custom Angular field components
- Lazy-loaded field components

`@preforms/ts` can also be used outside Angular when you only need typed form models, schemas, triggers, and transformation utilities.

## Entry Points

```ts
import { Preforms } from "@preforms/angular/core";
import { provideNativeForms } from "@preforms/angular/native";
import { provideMaterialForms } from "@preforms/angular/material";
import { TextField, TriggerAction } from "@preforms/ts";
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
```

## Security

Form definitions can come from a server or a model, so expressions run in a sandbox,
URL placeholders are encoded, and `provideFetchPolicy` limits which hosts a form can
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
