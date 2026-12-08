# VS Code snippets

`preforms.code-snippets` has snippets for the common fields and triggers, in TypeScript
(`new TextField({ ... })`) and in the JSON of a form.

Install them for one project by copying the file into `.vscode/`:

```sh
mkdir -p .vscode && cp node_modules/@preforms/ts/snippets/preforms.code-snippets .vscode/
```

Or for every project: in VS Code run **Snippets: Configure Snippets**, choose **New Global
Snippets file**, and paste the file's contents.

Type `pf-` in a `.ts` or `.json` file to see them: `pf-text`, `pf-email`, `pf-select`,
`pf-trigger-toggle`, `pf-trigger-fetch` and so on. In a `.json` file the same prefixes give
the JSON form of a field.
