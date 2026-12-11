---
name: build-preforms-form
description: Write, validate and render a Preforms form definition (JSON or @preforms/ts classes) for an Angular app. Use when asked to build, generate or fix a form with Preforms, or when a project depends on @preforms/ts or @preforms/angular.
---

# Build a Preforms form

Preforms is an Angular form engine where a form is data: a list of fields, each of which can
carry validation, options and triggers (`on` an event, `do` an action). Write the form as plain
JSON (or the same thing with the classes in `@preforms/ts`), check it, then render it.

## Workflow

1. **Read the reference first.** Open `node_modules/@preforms/ts/CHEATSHEET.md` (every
   component, trigger action, event and operator on one page). If it is not installed, or the
   package is older than the file, read https://preforms.dev/llms-full.txt instead (about eight
   times the size, so only then). For one
   component's exact shape, see `docs/field-examples.md` in https://github.com/GilSokolov/preforms.
   Do not guess a component name, a setting or an action: use only what the reference lists.

2. **Write the form** as JSON: a list of fields, or `{ "id": "...", "fields": [...] }`. If the
   data already has a JSON Schema or OpenAPI description and the `@preforms/mcp` tools are
   available, call `form_from_schema` instead of writing the fields yourself.
   - Every field has a `component` (such as `input`, `select`, `button`) and, if it holds a
     value, a unique `key` (its name in the submitted value). Leave `id` out: it is filled from
     `key`. Write one only when two fields share a `key`, or a trigger targets a field with none.
   - Put behaviour in the field's `triggers`, not in component code: show or hide with
     `toggle`, change another field with `update`, fill options from an API with `fetch` and a
     `projection`, compare fields with `validate`.
   - Plain JSON only: no functions and no `Date`. A `condition` is a value, a list,
     `{ "operator", "value", "field" }` or `{ "when": "expression" }`. Give an `update`
     an `else` state instead of writing a second trigger for the opposite outcome.
   - Prefer a built-in component. If you need your own, name it and tell the user it must be
     registered with `@PreformsElement`.

3. **Check it** and fix every error, then check again:

   ```sh
   npx @preforms/ts validate form.json            # add --json for machine-readable output
   npx @preforms/ts validate form.json --component map,rich-text   # accept your own components
   ```

   It reports each mistake a renderer would ignore quietly (unknown component, a trigger aimed
   at a missing field, a bad `{placeholder}` in a URL) with a path and a fix. Exit code 1 means
   an error. A warning is probably wrong but can be intended. Do not stop at the first clean
   run if you changed the form afterwards.

   To catch misspelled settings too, validate against
   `node_modules/@preforms/ts/schema/form.strict.schema.json` with a JSON Schema library.

4. **Render it** (Angular):

   ```ts
   import { Component } from "@angular/core";
   import { Preforms } from "@preforms/angular/core";
   import { provideNativeForms } from "@preforms/angular/native";
   import { normalizeForm } from "@preforms/ts";

   @Component({
     selector: "app-signup",
     imports: [Preforms],
     providers: [provideNativeForms()], // or provideMaterialForms() from /material, never both
     template: `<preforms [fields]="fields" (submittedData)="save($event)" />`,
   })
   export class SignupComponent {
     fields = normalizeForm(formFromJson).fields;
     save(value: unknown) { /* the form value, keyed by each field's key, when valid */ }
   }
   ```

   `normalizeForm` fills `id`, `name` and `label` from `key` and expands shorthand such as
   plain-string `options`.

5. **Tell the user what you did not verify**: whether it renders, which renderer they use,
   and any custom component you assumed.

## Safety

A valid form is not a trusted form. If the form comes from a user, a server or a model, it can
still send what someone types to the wrong place. Do not add a `fetchUrl` or `load` URL you
were not given. Before rendering an untrusted form, limit where it may send requests and read
https://github.com/GilSokolov/preforms/blob/main/docs/security.md.
