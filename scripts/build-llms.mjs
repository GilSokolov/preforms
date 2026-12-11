// Builds llms.txt and llms-full.txt for the docs site (AIDOC-1), following https://llmstxt.org.
//
//   llms.txt       a short index: what Preforms is, and links to the pieces an agent needs
//   llms-full.txt  the same pieces inline, so one fetch is enough to write a working form
//   examples/*.md  each example of the site with all its code, listed in llms.txt
//
// Both come from files in this repository (the cheatsheet, field examples and docs), so they
// cannot drift from them. They are written to example-app/public, which the site serves from
// its root, and are git-ignored. `example-app` runs this before start, build and test.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { posix } from "node:path";
import { fileURLToPath } from "node:url";
import { writeExamplePages } from "../example-app/scripts/build-example-pages.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const out = fileURLToPath(new URL("../example-app/public/", import.meta.url));

const SITE = "https://preforms.dev";
const REPO = "https://github.com/GilSokolov/preforms";
const BLOB = `${REPO}/blob/main/`;
const UNPKG = "https://unpkg.com/@preforms/ts/";

/** Pieces in reading order: where the file lives in the repository, and what it is for. */
const PIECES = [
  ["packages/ts/CHEATSHEET.md", "Cheatsheet", "Every component, trigger action, event and operator on one page"],
  ["docs/field-examples.md", "Field examples", "A minimal JSON field for each built-in component"],
  ["docs/concepts.md", "Concepts", "Fields, triggers, projections and aggregates, and how they connect"],
  ["docs/cookbook.md", "Cookbook", "Thirteen recipes in TypeScript: login, signup, dependent selects, server JSON, autosave"],
  ["docs/cookbook-json.md", "Cookbook in JSON", "The same recipes as plain JSON forms, ready to paste or send"],
  ["docs/repair-loop.md", "The repair loop", "Check a model-written form with validateForm and ask again"],
  ["docs/generate-form.md", "Generate a form", "Prompt, strict schema and repair loop: from a description to a valid form"],
  ["docs/security.md", "Security and the trust model", "What a form from a model can and cannot do"],
  ["docs/field-matrix.md", "Field matrix", "Which renderer draws which component"],
];

const read = (path) => readFileSync(root + path, "utf8").replace(/\r\n/g, "\n").trim();

/** Point a relative link at the file in the repository, since the page it came from is gone. */
function absoluteLinks(markdown, from) {
  return markdown.replace(/\]\(([^)\s]+)\)/g, (whole, target) => {
    if (/^(?:[a-z][a-z0-9+.-]*:|#|\/\/)/i.test(target)) return whole;
    const [path, hash = ""] = target.split("#");
    if (!path) return whole;
    const resolved = posix.normalize(posix.join(posix.dirname(from), path));
    return `](${BLOB}${resolved}${hash ? "#" + hash : ""})`;
  });
}

const examples = writeExamplePages(SITE);
/** The first sentence of a description, on one line. */
const summary = (text) => text.replace(/\s+/g, " ").split(/(?<=\.) /)[0];

const index = `# Preforms

> Preforms is a form engine for Angular where a form is data: fields carry their own validation, triggers (an event plus an action) and options, and the whole definition can be plain JSON that a server or a model writes. \`@preforms/ts\` holds the field models, triggers and JSON Schemas; \`@preforms/angular\` renders them with native or Material components.

To write a working form from scratch, read the cheatsheet, and the field examples if you need one component's shape; llms-full.txt holds everything below in one file and is much larger. If the data already has a JSON Schema or OpenAPI description, the \`form_from_schema\` tool of \`@preforms/mcp\` builds the form; add that MCP server with \`claude mcp add preforms -- npx -y @preforms/mcp\`, or in another client run \`npx -y @preforms/mcp\` as a stdio server. Write plain JSON, run it through \`normalizeForm\` and \`validateForm\`, and fix what it reports.

## Docs

${PIECES.map(([path, title, note]) => `- [${title}](${BLOB}${path}): ${note}`).join("\n")}

## Schemas

- [Strict form schema](${UNPKG}schema/form.strict.schema.json): closed objects, one definition per built-in component; use it for a structured-output call
- [Permissive form schema](${UNPKG}schema/form.schema.json): also describes custom components

## Examples

Complete Angular components from the live site, each with all of its files.

${examples.map((e) => `- [${e.title}](${SITE}/examples/${e.id}.md): ${summary(e.description)}`).join("\n")}

## Optional

- [Everything above in one file](${SITE}/llms-full.txt)
- [README](${BLOB}README.md): install, quick start, comparison with Reactive Forms, Formly and Signal Forms
- [Public API surface](${BLOB}docs/api-surface.md)
- [Source](${REPO})
`;

const full = `# Preforms: full documentation for language models

> Preforms is a form engine for Angular where a form is data. This file holds the cheatsheet, a JSON example for every component, the concepts, the cookbook, the repair loop and the security notes, so one fetch is enough to write a working form. The index is at ${SITE}/llms.txt. Links to repository files point at ${REPO}.

Install: \`ng add @preforms/angular\` in an Angular CLI app (adds both packages and the native renderer's provider; \`--renderer material\` for Material), or \`npm i @preforms/ts @preforms/angular\` by hand. JSON Schemas ship in \`@preforms/ts\` as \`form.strict.schema.json\` and \`form.schema.json\`.

MCP server (optional): \`@preforms/mcp\` gives an agent tools to list fields, get a field's schema, validate, normalize and preview a form, build one from a JSON Schema or OpenAPI document, and check submitted values. In Claude Code: \`claude mcp add preforms -- npx -y @preforms/mcp\`. Other clients: \`{ "mcpServers": { "preforms": { "command": "npx", "args": ["-y", "@preforms/mcp"] } } }\`.

${PIECES.map(([path]) => `---\n\n<!-- source: ${path} -->\n\n${absoluteLinks(read(path), path)}`).join("\n\n")}
`;

mkdirSync(out, { recursive: true });
writeFileSync(out + "llms.txt", index);
writeFileSync(out + "llms-full.txt", full);
console.log(`${examples.length} example pages, llms.txt ${index.length} bytes, llms-full.txt ${full.length} bytes -> ${out}`);
