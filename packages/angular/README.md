# @preforms/angular

[![npm](https://img.shields.io/npm/v/@preforms/angular?label=%40preforms%2Fangular)](https://www.npmjs.com/package/@preforms/angular)
[![npm](https://img.shields.io/npm/v/@preforms/ts?label=%40preforms%2Fts)](https://www.npmjs.com/package/@preforms/ts)
[![CI](https://img.shields.io/github/actions/workflow/status/GilSokolov/preforms/ci.yml?branch=main&label=CI)](https://github.com/GilSokolov/preforms/actions/workflows/ci.yml)
[![license](https://img.shields.io/npm/l/@preforms/angular)](https://github.com/GilSokolov/preforms/blob/main/LICENSE)
[![@preforms/ts size](https://img.shields.io/bundlejs/size/@preforms/ts?label=%40preforms%2Fts%20gzip)](https://bundlejs.com/?q=@preforms/ts)
[![docs](https://img.shields.io/badge/docs-preforms.dev-blue)](https://preforms.dev)

**Define fields. Attach triggers. Let the form handle the rest.**

Angular renderer and field components for Preforms, a TypeScript-first form
engine that makes complex forms feel simple.

- Async validation? One trigger.
- Dependent selects from an API? One projection.
- Dynamic cart validation? One aggregate.
- Lazy-loaded custom fields? Built in.
- A Pokemon battle powered by form state? Somehow, yes.

**[Full docs and examples ->](https://preforms.dev/)**

## Quick Start

In an Angular CLI app, one command installs both packages and registers the native
renderer in your root providers:

```sh
ng add @preforms/angular
```

Use `--renderer material` for Angular Material, and `--project <name>` when the workspace
has several applications. Or install by hand:

```sh
npm i @preforms/ts @preforms/angular
```

`@preforms/ts` defines the field models and trigger types, while
`@preforms/angular` renders them. Array fields reorder with up and down buttons,
so there is no extra dependency.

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

Bind `[fields]` before `[value]`. Reset restores each field's own `value`, not
values passed through `[value]`.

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
      target: "options",
      source: "results",
      select: {
        value: "url",
        label: "name",
      },
    },
  },
];
```

Fetch remote data on init, project it into the shape the field needs, and patch
the form before the user touches anything.

## Lazy Custom Fields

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

## Entry Points

```ts
import { Preforms } from "@preforms/angular/core";
import { provideNativeForms } from "@preforms/angular/native";
import { provideMaterialForms } from "@preforms/angular/material";
```

`provideNativeForms()` and `provideMaterialForms()` register a renderer's field
components, and replace listing `NATIVE_FORM_ELEMENTS` or `MATERIAL_FORM_ELEMENTS` by
hand (both constants still work). Use one renderer per application: the components
register themselves by field type when their entry point is imported, so importing both
makes the last one win.

Native controls are included. For Material components, install Angular Material:

```sh
npm i @angular/material
```

## Row sizing

`FormRow` is a grid with one column per visible field. Text fields share the
available width equally; selects take up to `11rem`; buttons, checkboxes and
toggles keep their natural size. These layout styles ship with the renderer and
work with native and Material fields, including rows nested in arrays. The row
does not wrap.

The label, description, control and hint lines are shared by every cell, so
controls line up even when one field has a description or hint and its
neighbour has none. Fields that do not use the field wrapper (buttons,
checkboxes, Material fields) sit on the control line.

Configure select sizing through the row's `style` option:

```ts
new FormRow([methodField, urlField], {
  style: { "--preforms-row-select-width": "9rem" },
});
```

A field's `className` goes on the field itself, not on the cell the row draws around it. To
style or size a cell, target it with `.preforms-row-item` and the field's id in
`data-preforms-field`, for example a submit button whose label changes can keep a stable width
with `.preforms-row-item[data-preforms-field="submit"] { min-width: 10rem; }` (or
`.preforms-row-item:has(.my-class)` when the field has no key).
Existing `gap` and `position` options still apply; justification distributes
space only when the fields have not already consumed it.

## Theming

Native fields read a set of `--preforms-*` custom properties. Every token has a
system-colour fallback, so a form with no tokens set follows `color-scheme`
(light or dark). The library never declares the tokens itself: set them on any
ancestor, so one form can be themed differently from another.

| Token | Used for | Fallback |
| --- | --- | --- |
| `--preforms-border` | control/fieldset borders, array item outlines, dividers | `color-mix(in srgb, currentColor 25%, transparent)` |
| `--preforms-radius` | inputs, buttons, array items | `0.5rem` |
| `--preforms-field` | recessed background of input/select/textarea | `Field` |
| `--preforms-surface` | raised areas: dialog panel, details body | `Canvas` |
| `--preforms-muted` | labels, hints, descriptions, divider labels, array move buttons | `color-mix(in srgb, currentColor 60%, transparent)` |
| `--preforms-danger` | `.preforms-field-error`, invalid borders | `#dc2626` |
| `--preforms-accent` | focus ring, primary button, checked controls | `AccentColor` |
| `--preforms-on-accent` | text on accent | `AccentColorText` |
| `--preforms-focus-outline` | the focus ring on inputs, selects and textareas; `none` when a wrapper draws the ring | `2px solid var(--preforms-accent)` |
| `--preforms-choice-pad` | padding of one radio/checkbox option | `0` |
| `--preforms-choice-checked` | background of a checked radio/checkbox option | `transparent` |
| `--preforms-card-header` | background of a `preforms-card` fieldset's header | `color-mix(in srgb, currentColor 5%, transparent)` |
| `--preforms-card-header-pad` | padding of that header | `0.7rem 1rem` |
| `--preforms-card-body-pad` | padding of that fieldset's fields | `0.75rem` |
| `--preforms-gap` | space between fields, inside groups and rows | `1rem` |
| `--preforms-control-pad` | padding inside inputs | `0.5rem` |
| `--preforms-field-width` | width of text inputs, selects and textareas | `100%` |
| `--preforms-dialog-radius` | dialog corners | `var(--preforms-radius)` |
| `--preforms-dialog-width` | dialog max-width | `min(90vw, 500px)` |
| `--preforms-shadow` | dialog | `0 8px 24px rgb(0 0 0 / 0.2)` |
| `--preforms-backdrop` | dialog `::backdrop` | `rgb(0 0 0 / 0.45)` |
| `--preforms-pill-radius` | dialog close button | `999px` |
| `--preforms-array-pad` | padding inside array items | `0.5rem` |
| `--preforms-font-size-sm` | hints, descriptions, labels, divider labels | `0.85rem` |
| `--preforms-line-height` | hints, descriptions | `1.4` |

Array rows expose `.preforms-array-move`, `.preforms-array-move-up` and
`.preforms-array-move-down` for styling the reorder buttons.

```html
<div class="checkout-theme">
  <preforms [fields]="fields" />
</div>
```

```css
.checkout-theme {
  --preforms-accent: #7c3aed;
  --preforms-on-accent: white;
  --preforms-radius: 0.25rem;
  --preforms-field: #f5f3ff;
}
```

`demo/theming.html` shows light, dark and overridden themes side by side,
including an open dialog and an array item mid-drag.

Every token, with its default and what it controls, is listed in
[docs/theming.md](../../docs/theming.md).

## License

MIT
