# example-app

The demo and documentation site at [preforms.dev](https://preforms.dev). Every example is also
documentation: a visitor sees the live form, what it submitted, and the code that made it.

It depends on the workspace packages, so run everything from the repository root.
[AGENTS.md](AGENTS.md) has the rules for working here; the root [AGENTS.md](../AGENTS.md)
covers the library.

```sh
pnpm install
pnpm start:example                      # ng serve on http://localhost:4200
pnpm build:example                      # production build, prerendered to dist/example-app/browser
pnpm --filter example-app test --no-watch   # unit specs (Vitest)
pnpm test:e2e                           # Playwright against this app (port 4310)
```

`start`, `build` and `test` first run `sync:examples`, which copies each example's source into
the code tabs and regenerates `llms.txt` and the guide pages. Do not edit the `*.ts.txt`,
`*.html.txt` or `*.scss.txt` copies.

## What is where

| Path | What lives there |
|---|---|
| `src/app/examples/<name>/` | One example: a standalone component, an `index.ts` with its definition and a `content.ts` with what loads when it opens |
| `src/app/examples/index.ts` | `EXAMPLES`, the list that drives the sidebar, the routes and the prerender |
| `src/app/example-registry.ts` | `ExampleDefinition`, `CATEGORIES` and the `guideDoc` and `repoDoc` link helpers |
| `src/app/pages/` | The home page, the example page, guide pages and the not-found page |
| `src/app/custom-form-fields/`, `custom-elements/` | Fields and elements that examples register themselves |
| `src/app/seo.ts` | Per-route titles, descriptions and canonical links |
| `scripts/` | Build steps: code-tab copies, guide pages, the sitemap |

## Add an example

1. Create `src/app/examples/<name>/<name>.component.ts`: a standalone component that
   renders `<preforms>`, provides `provideNativeForms()`, and has
   `@Output() formChange = new EventEmitter<Record<string, unknown>>()`. Emit the submitted
   values from it; the page shows them under "Result".
2. Create `content.ts` next to it, with the component and its code tabs. The site loads it only
   when the example is opened, so do not import either from `index.ts`:

   ```ts
   import { ExampleContent } from 'src/app/example-registry';
   import { MyComponent } from './my.component';
   import code from './my.component.ts.txt';

   const exampleContent: ExampleContent = {
     component: MyComponent,
     assets: [{ label: 'TS', language: 'typescript', content: code }],
   };

   export default exampleContent;
   ```

   Then create `index.ts` and export an `ExampleDefinition`:

   ```ts
   import { ExampleDefinition, guideDoc } from 'src/app/example-registry';

   export const MY_EXAMPLE: ExampleDefinition = {
     id: 'my-example',            // the URL: /examples/my-example
     title: 'My example',
     description: `One plain sentence first: search results show it. Then Markdown.`,
     category: 'fields',          // an id from CATEGORIES
     docs: [guideDoc('cookbook', 'Cookbook')],
     load: async () => (await import('./content')).default,
   };
   ```

3. Add it to `EXAMPLES` in `src/app/examples/index.ts`, inside its category. Examples show in
   that order within their group.
4. Run `pnpm --filter example-app test --no-watch`. `examples.spec.ts` mounts every example
   and fails on a console error, an empty code tab, a bad category or a broken doc link;
   `seo.spec.ts` checks the title and description. Add a spec of your own if the example has
   logic worth testing (see `json-form/load-form.spec.ts`).

Keep an example small and focused on one idea, and import from the published entry points
(`@preforms/ts/fields`, `@preforms/angular/native`), as an app would.

## How the site is built

`ng build` prerenders every route to static HTML (`app.routes.server.ts`), then
`scripts/build-sitemap.mjs` writes `sitemap.xml` and `404.html`. `pnpm --filter example-app deploy:docs`
publishes `dist/example-app/browser` to GitHub Pages with the `preforms.dev` CNAME.
