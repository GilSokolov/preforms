# AGENTS.md (example-app)

The demo and docs site at preforms.dev. It depends on the workspace packages, so run it from
the repository root. The root [AGENTS.md](../AGENTS.md) covers the library, the rules and the
commit style.

```sh
pnpm start:example            # ng serve on http://localhost:4200 (runs sync:examples first)
pnpm build:example            # production build
pnpm --filter example-app test
pnpm test:e2e                 # Playwright against this app (port 4310)
```

## How examples work

- One example is a folder under `src/app/examples/<name>/` with a standalone component, an
  `index.ts` that exports its `ExampleDefinition` (`id`, `title`, `description`, `category`,
  `load`, `docs`) and a `content.ts` that exports the `component` and the code-tab `assets`
  (see `src/app/example-registry.ts` and `examples/form-fields/`). `load` imports `content.ts`
  lazily: `index.ts` must not import the component or a `.txt`, or it ships in the initial bundle. `category` is an id from `CATEGORIES`. Add the definition to
  `EXAMPLES` in `src/app/examples/index.ts`, inside its category: the sidebar follows that
  order. `README.md` walks through adding one.
- The code tabs on the site are generated: `npm run sync:examples` (`scripts/copy-to-txt.js`)
  copies each example's `.ts`, `.html` and `.scss` to `.ts.txt`, `.html.txt` and `.scss.txt`.
  An example's `content.ts` imports its `.ts.txt` as the code tab, so the sync must have run
  before it compiles. The copies are git-ignored; never edit them. `start`, `build` and
  `test` run the sync for you.
- The same sync writes each example with every tab to `public/examples/<id>.md` and lists it in
  `llms.txt` (`scripts/build-example-pages.mjs`). It reads `index.ts` and `content.ts` as source, so
  keep `id`, `title`, `description`, `label` and `language` plain strings.
- Keep an example small and focused on one idea. It is documentation, so the code a visitor
  reads must be code you would want copied.
- Examples import from the published entry points (`@preforms/ts/fields`,
  `@preforms/angular/native`), as an app would, never from `packages/*/src`.
- Custom fields and elements used by examples live in `src/app/custom-form-fields/` and
  `src/app/custom-elements/`. Register them with `@PreformsElement`, as the library's own
  fields do.
