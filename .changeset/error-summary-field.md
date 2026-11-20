---
"@preforms/ts": minor
"@preforms/angular": minor
---

Add an `ErrorSummary` field, so a form definition (for example one built on a server) can turn the error summary on and choose where it sits.

- `new ErrorSummary("title")` or `new ErrorSummary({ title })` in `@preforms/ts` (component `"error-summary"`, so it is plain JSON too). It renders nothing until a submit fails, then shows the same alert box as `<preforms errorSummary>` and takes focus.
- Native and Material renderers (`ErrorSummaryFieldComponent` in each entry point). Material draws it with the `--mat-sys-*` colors.
- The `errorSummary` input is now shorthand: it adds an `ErrorSummary` field at the top of the form (unless the fields already hold one). `<preforms>` no longer draws a box itself, so a custom renderer set must include the field (both `NATIVE_FORM_ELEMENTS` and `MATERIAL_FORM_ELEMENTS` do).
- `<preforms>` now builds its form in `ngOnInit`, once, from all the inputs bound together, instead of on each of `fields` and `schema` as they are set. Later changes still rebuild it.
