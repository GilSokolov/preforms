# AGENTS.md

Guide for coding agents working in this repository. Humans: [CONTRIBUTING.md](CONTRIBUTING.md)
has the same ground in prose. Read this, then the code.

## What this is

Preforms is a form engine for Angular where a form is **data**: fields declare their own
validation, triggers (`on` an event, `do` an action) and options, and a server can send the
whole thing as JSON. Two published packages and a demo app (pnpm workspace):

| Path | What lives there |
|---|---|
| `packages/ts` | `@preforms/ts`: field models, triggers, the trigger engine, `normalizeForm` and `validateForm`, the JSON Schemas. No Angular |
| `packages/mcp` | `@preforms/mcp`: an MCP server (stdio) with tools to list fields, get a field schema, validate, normalize and preview a form. Wraps `@preforms/ts`; no Angular |
| `packages/angular` | `@preforms/angular`: the `<preforms>` renderer. Entry points: `core`, `native` (plain HTML), `material` |
| `example-app` | The demo and docs site. Every example doubles as documentation (see its [AGENTS.md](example-app/AGENTS.md)) |
| `e2e` | Playwright specs that run against the example app |
| `docs` | Concepts, security, the field matrix, the public API audit |
| `agent-skills` | A Claude Code skill and a Cursor rule that teach an agent to build a Preforms form. Both files share one body; `agent-skills.spec.ts` keeps them equal |
| `examples/stackblitz-login` | Standalone app on the published packages. Not in the workspace |

`ROADMAP.md` is the live plan; every step has a stable id (`AIDOC-3`). `pnpm roadmap:progress`
reads its status column, so keep that column current when a step changes.

## Run the tests

Node 24 and pnpm (the version is pinned in `package.json`; `corepack enable`). Run from the root.

```sh
pnpm install
pnpm lint                      # ESLint in every package
pnpm test                      # unit specs in every package (Vitest)
pnpm --filter @preforms/ts test
pnpm --dir packages/ts exec vitest run src/fields/inputs/toggle.field.spec.ts   # one spec, about 2 s
pnpm --dir packages/angular exec vitest run src/lib/native/toggle-field.spec.ts # one spec, about 30 s
pnpm test:e2e                  # Playwright (first run: pnpm exec playwright install chromium)
pnpm build                     # build both packages
```

Run lint and the unit specs before you finish; they fail fastest. A bug fix starts with a
failing spec that reproduces it.

## Where things live

- **A field model**: `packages/ts/src/fields/**/<name>.field.ts`, next to its
  `<name>.field.spec.ts`. It extends `FormField<T>` and sets a `component` name.
  Semantic fields (`Email`, `Password`...) in `fields/semantic` only set defaults.
- **Its component**: `packages/angular/src/lib/native/fields/<name>.component.ts` and
  `.../material/fields/`. It is registered by `@PreformsElement({ component: "<name>" })`
  and extends `BaseFieldComponent`. A model whose `component` has no registration fails at
  render with `Unknown field type`. [docs/field-matrix.md](docs/field-matrix.md) says which
  renderer draws what.
- **Triggers and the engine**: `packages/ts/src/core/` (`trigger-engine.ts`, `interfaces/`).
- **Form state in Angular**: `packages/angular/src/lib/core/services/form.service.ts`.
- **JSON in and out**: `packages/ts/src/schema/` (`normalize-form.ts`, `validate-form.ts`).
- **The JSON Schemas**: `packages/ts/schema/form.schema.json` is hand-written and permissive.
  `form.strict.schema.json` and `src/json-schema/form-json-schema.ts` are **generated**; never
  edit them by hand.

## Add a field (checklist)

Use `Rating` (`packages/ts/src/fields/inputs/rating.field.ts`, its native component and
`rating-field.spec.ts`) or `Toggle` as the pattern to copy.

1. **Model** in `packages/ts/src/fields/inputs/<name>.field.ts`: a config interface
   (`Omit<FormFieldConfig<T>, "component">`), a class that passes `component: "<name>"`, TSDoc
   with an `@example`. Export it from the folder's `index.ts`.
2. **Model spec** next to it (see `toggle.field.spec.ts`).
3. **Component** in `native/fields` and, if you support it, `material/fields`. Import
   `PreformsElement` and `BaseFieldComponent` from `@preforms/angular/core`, keep the live
   region (`span.preforms-field-live`), `aria-invalid` and `aria-describedby` like the others,
   and add it to the array in that folder's `index.ts` plus its `export *` line.
4. **Render spec** in `packages/angular/src/lib/native/<name>-field.spec.ts`, modelled on
   `toggle-field.spec.ts` (jsdom, `NATIVE_FORM_ELEMENTS`, `settle()`).
5. **JSON side**: add the component name to the list in `packages/ts/src/schema/validate-form.ts`
   and a row `<name>: [FIELD, []]` (plus its own settings) to `COMPONENTS` in
   `packages/ts/scripts/build-strict-schema.mjs`. Then regenerate:

   ```sh
   pnpm --filter @preforms/ts build:schema
   ```

   `form.strict.schema.spec.ts` fails if the generated files are stale or a built-in
   component is missing.
6. **Size budget**: `pnpm size` fails when an entry point passes its budget in
   `scripts/check-size.mjs`. Raise a budget only on purpose, in the same change.
7. **Docs and demo**: a row in [docs/field-matrix.md](docs/field-matrix.md), a mention in
   `packages/ts/CHEATSHEET.md` and a minimal JSON example in
   [docs/field-examples.md](docs/field-examples.md) (`cheatsheet.spec.ts` and
   `field-examples.spec.ts` fail without them; both feed `llms-full.txt`), and an example in
   `example-app` if users should see it.
8. **Changeset**: `pnpm changeset` (see below).

## Rules that bite

- **Never evaluate form-supplied strings** with `new Function` or `eval`. ESLint rejects it.
  Expressions run through `packages/angular/src/lib/core/utils/expression.ts`. Forms can come
  from a model or a server, so treat them as untrusted: read [docs/security.md](docs/security.md).
- **Behaviour is data.** Prefer extending the trigger engine over adding component glue.
- **Public API is deliberate.** [docs/api-surface.md](docs/api-surface.md) lists what is
  exported; do not export a new symbol without a reason.
- **Prefer Angular's own tools** (decorators like `@PreformsElement`, DI tokens, signals) over
  raw DOM code. Do not inject `ElementRef` or add selector lists to find focusable elements.
- Field state is mutated in place and the service refreshes only the root view, so components
  stay `ChangeDetectionStrategy.Default` (see SIG-4 in the roadmap).
- **One renderer per app**: the native and Material components register by `component` name
  when their entry point is imported.

## Commits and releases

- [Conventional Commits](https://www.conventionalcommits.org/), imperative summary, body says
  why: `fix(angular): ...`, `feat(ts): ...`, `docs(roadmap): ...`. Scopes: `ts`, `angular`,
  `example`, `e2e`, `readme`, `roadmap`, `security`.
- A change to a published package needs a changeset (`pnpm changeset`, commit the file in
  `.changeset/`). Docs, tests and `example-app` do not.
- Do not commit, push or release unless asked. Releasing is the maintainer's job.
