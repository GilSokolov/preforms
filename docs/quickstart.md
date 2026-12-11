# Quickstart

Install Preforms, render a form and read what the user typed. You need an Angular 20 or 21
application.

## 1. Install

In an Angular CLI app, one command installs both packages and registers the native (plain HTML)
renderer:

```sh
ng add @preforms/angular
```

Use `ng add @preforms/angular --renderer material` for Angular Material.

To install by hand instead:

```sh
npm i @preforms/ts @preforms/angular
```

Then register a renderer in `app.config.ts`:

```ts
import { ApplicationConfig } from "@angular/core";
import { provideNativeForms } from "@preforms/angular/native";

export const appConfig: ApplicationConfig = {
  providers: [provideNativeForms()],
};
```

## 2. Write a form

A form is a list of fields. `<preforms>` renders it.

```ts
import { Component } from "@angular/core";
import { Preforms } from "@preforms/angular/core";
import { Email, Submit, TextField } from "@preforms/ts";

@Component({
  selector: "app-contact",
  imports: [Preforms],
  template: `<preforms [fields]="fields" (submittedData)="save($event)" />`,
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
```

Add `<app-contact />` to a template, with `ContactComponent` in that component's `imports`.

## 3. Submit it

Press **Save** with the fields empty: each one shows its error, and `save` is not called. Fill
them in and press it again. `save` receives one value per field, named by its `key` (`Email`
uses `email` unless you pass another):

```json
{ "name": "Ann Lee", "email": "ann@example.com" }
```

The [Basic Form example](https://preforms.dev/examples/basic-form) runs a form like this one in
the browser.

## Next steps

- [Concepts](concepts.md): fields, triggers, projections and aggregates.
- [Cookbook](cookbook.md): login, signup, dependent selects, server errors and more.
- [Forms from JSON](cookbook-json.md): the same recipes as data a server can send.
- [Troubleshooting](troubleshooting.md): `Unknown field type` and other common errors.
