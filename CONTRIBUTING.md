# Contributing to Preforms

Thanks for helping. This page gets you from a clone to a passing test run, and says
what a good pull request looks like.

## Layout

| Path | What it is |
|---|---|
| `packages/ts` | `@preforms/ts`: field models, triggers, the trigger engine. No Angular |
| `packages/mcp` | `@preforms/mcp`: an MCP server that lets an agent validate, normalize and preview a form |
| `packages/angular` | `@preforms/angular`: the `<preforms>` renderer, native and Material field components |
| `example-app` | The demo app. Every example there doubles as documentation |
| `e2e` | Playwright specs that run against the example app |
| `docs` | Security notes and the public API audit |

## Setup

You need Node 24 (what CI uses) and pnpm. The pnpm version is pinned in
`package.json` (`packageManager`), so `corepack enable` picks the right one.

```sh
git clone https://github.com/GilSokolov/preforms.git
cd preforms
pnpm install
```

## Everyday commands

Run these from the repository root.

```sh
pnpm lint              # ESLint in every package
pnpm test              # unit specs in every package (Vitest)
pnpm build             # build @preforms/ts and @preforms/angular
pnpm start:example     # run the example app
pnpm test:e2e          # Playwright, against the example app
pnpm test:angular-matrix   # run the Angular specs against Angular 20 and 21
```

To work on one package, use a filter or run Vitest in that folder:

```sh
pnpm --filter @preforms/ts test
pnpm --dir packages/angular exec vitest        # watch mode
```

The first e2e run needs a browser: `pnpm exec playwright install chromium`. The e2e
config starts the example app on port 4310 by itself.

CI runs lint, the unit specs, the e2e suite and the Angular 20/21 matrix on every pull
request. Run lint and the unit specs before you push; they are the quickest to fail.

## Making a change

1. Open an issue first for anything bigger than a small fix, so we agree on the shape.
2. Write the test first when you fix a bug: reproduce it with a failing spec, fix it,
   keep the spec. Features need specs too.
3. Keep the change small. One idea per pull request is easier to review and to revert.
4. If the change touches a published package, add a changeset:

   ```sh
   pnpm changeset
   ```

   Pick the packages, the bump (patch for a fix, minor for a feature, and note a
   breaking change clearly in the text) and write one line a user would understand.
   Commit the generated file in `.changeset/`. Docs, tests and example-app changes do
   not need one.

Releasing is the maintainer's job. The steps are in the README under "Releasing".

## Commit messages

Commits follow [Conventional Commits](https://www.conventionalcommits.org/): a type, an
optional scope, then a short summary in the imperative.

```text
fix(angular): share in-flight lazy field loads between fields
test(angular): cover the async validate trigger end to end
docs(readme): add a comparison with Reactive Forms, Formly and Signal Forms
feat(security): encode URL placeholders, add HttpClient fetcher and fetch policy
```

Common types: `feat`, `fix`, `docs`, `test`, `refactor`, `chore`. Common scopes: `ts`,
`angular`, `example`, `e2e`, `readme`, `roadmap`, `security`. Use the body to say why,
not what.

## Code notes

- **Behavior lives in the form definition.** A field declares triggers, conditions and
  actions as data. Prefer extending the trigger engine over adding component glue.
- **Never evaluate form-supplied strings with `new Function` or `eval`.** Expressions
  run through the interpreter in `packages/angular/src/lib/core/utils/expression.ts`, and
  ESLint rejects `new Function`. See [docs/security.md](docs/security.md).
- **One renderer per app.** Native and Material components register by field type when
  their entry point is imported. A new field type needs a model in `@preforms/ts` and a
  component in each renderer you want to support.
- **Public API is deliberate.** [docs/api-surface.md](docs/api-surface.md) lists what is
  exported. Do not export a new symbol without a reason.

## Reporting a security problem

Do not open a public issue for a vulnerability. Follow [SECURITY.md](SECURITY.md). For how the
library treats untrusted form definitions, see [docs/security.md](docs/security.md).

## License

By contributing you agree that your work is released under the [MIT license](LICENSE).
