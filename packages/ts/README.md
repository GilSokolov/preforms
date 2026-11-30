# @preforms/ts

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
