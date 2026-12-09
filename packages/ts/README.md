# @preforms/ts

[![npm](https://img.shields.io/npm/v/@preforms/ts?label=%40preforms%2Fts)](https://www.npmjs.com/package/@preforms/ts)
[![CI](https://img.shields.io/github/actions/workflow/status/GilSokolov/preforms/ci.yml?branch=main&label=CI)](https://github.com/GilSokolov/preforms/actions/workflows/ci.yml)
[![license](https://img.shields.io/npm/l/@preforms/ts)](https://github.com/GilSokolov/preforms/blob/main/LICENSE)
[![docs](https://img.shields.io/badge/docs-preforms.dev-blue)](https://preforms.dev)

TypeScript field models, schemas, trigger types, and transformation utilities
for Preforms.

This is the form engine package behind `@preforms/angular`. Use it to define
forms as plain TypeScript models, share those definitions across apps, or build
your own renderer around the same field and trigger primitives.

**[Full docs and examples ->](https://preforms.dev/)**

## Quick Start

```ts
import { Email, Password, Submit } from "@preforms/ts";

export const fields = [
  new Email(),
  new Password(),
  new Submit("Submit"),
];
```

## Check JSON Forms

```sh
npx @preforms/ts validate form.json
```

Lists the mistakes a renderer would ignore quietly, and exits with `1` when there is an error.
Add `--json` for machine-readable output.

## Writing Forms With a Model

Three files in this package describe a form definition, for a person or an LLM:

- `CHEATSHEET.md`: every component, trigger action, event and operator on one page.
- `schema/form.strict.schema.json`: the JSON Schema for a structured-output call.
- `schema/form.schema.json`: the permissive schema, for custom components too.

They are at `node_modules/@preforms/ts/` and importable as `@preforms/ts/CHEATSHEET.md`,
`@preforms/ts/form.strict.schema.json` and `@preforms/ts/form.schema.json`. Run a model's output
through `validateForm` and `normalizeForm` before you render it.

## Editor and lint help

- **VS Code snippets**: copy `node_modules/@preforms/ts/snippets/preforms.code-snippets` into
  `.vscode/`, then type `pf-` (`pf-text`, `pf-select`, `pf-trigger-toggle`...).
- **ESLint**: `preforms/for-key-exists` warns when an `OutputField`'s `for` names a key no field
  has.

  ```js
  import preforms from "@preforms/ts/eslint-plugin";
  export default [{ files: ["**/*.ts"], plugins: { preforms }, rules: { "preforms/for-key-exists": "warn" } }];
  ```

## Why Use It Directly

- Typed field models without Angular imports
- Trigger definitions for validation, fetching, patching, toggling, submit, and reset
- Projection helpers for shaping API responses into field state
- Calculated output fields and aggregate rules for dynamic arrays
- Shared form definitions that can be rendered by `@preforms/angular`

For Angular apps, install this package with the renderer:

```sh
npm i @preforms/ts @preforms/angular
```

## License

MIT
