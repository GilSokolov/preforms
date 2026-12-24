# @preforms/mcp

## 0.2.1

### Patch Changes

- cf49e95: A `list` can now be a summary card: rows with a `label`, `value`, `icon` and `prominent` total (`new ListItem({...})` or the plain object), groups of rows (a nested `new List({...})`, or `{ label, options }` in JSON), and a `subtitle`. A list of strings looks as before.
- Updated dependencies [3335c54]
- Updated dependencies [3335c54]
- Updated dependencies [cf49e95]
  - @preforms/ts@1.2.0

## 0.2.0

### Minor Changes

- 4d2bd22: New tool `form_from_schema`: builds a form from a JSON Schema, or from a schema or JSON request body of an OpenAPI document (local `$ref` and `allOf` are resolved), so an agent edits a schema instead of writing a form.
- d699209: New package: an MCP server with the tools `list_fields`, `get_field_schema`, `validate_form`, `normalize_form` and `render_preview`, so an agent can check and preview a form it writes. Run it with `npx @preforms/mcp`.
- 2f88e51: New tool `submit_form`: give it a form and values and it returns the typed values and the validation issues (required, type, options, min/max, length, pattern, array size), so an agent can check its own answer.

### Patch Changes

- 677cf8c: `validateValue` (and `submit_form` in `@preforms/mcp`) now accepts a captcha token and returns it in `value`, where it reported it as `unknown-field`. A missing token is now a `required` error. Verifying the token with the provider is still the server's job.
- 120f0c8: Point the package `homepage` at https://preforms.dev, so the npm pages link to the docs site.
- 0b84b16: Add `validateValue(form, value)` to `@preforms/ts`: it checks a submitted value against the form definition that produced it (required, type, options, min, max, step, length, pattern, array size, unknown keys) and returns `{ valid, value, errors }` with a path for each error, so a server can trust or reject a payload. `submit_form` in `@preforms/mcp` now uses it and also checks `step`.
- Updated dependencies [362724d]
- Updated dependencies [677cf8c]
- Updated dependencies [e4c893d]
- Updated dependencies [409084c]
- Updated dependencies [120f0c8]
- Updated dependencies [a3f3a08]
- Updated dependencies [8036fe9]
- Updated dependencies [6fa5b92]
- Updated dependencies [30a857e]
- Updated dependencies [ad7e76a]
- Updated dependencies [e27a3aa]
- Updated dependencies [9cc4fe2]
- Updated dependencies [0b84b16]
- Updated dependencies [409084c]
  - @preforms/ts@1.1.0
