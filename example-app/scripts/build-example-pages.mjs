// An example page shows one code tab at a time, so a program that fetches it sees only the first.
// This writes each example, with every file, to public/examples/<id>.md. build-llms.mjs calls it
// and lists the pages in llms.txt. Needs the code-tab copies (copy-to-txt.js) to exist.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const app = fileURLToPath(new URL('..', import.meta.url));
const examplesDir = `${app}src/app/examples/`;

const read = (path) => readFileSync(path, 'utf-8').replace(/^﻿/, '').replace(/\r\n/g, '\n');
const parse = (path) => ts.createSourceFile(path, read(path), ts.ScriptTarget.Latest, true);

/** Every node under `node`, itself included. */
function* walk(node) {
  yield node;
  for (const child of node.getChildren()) yield* walk(child);
}

/** Imported name -> module path. */
const imports = (source) =>
  new Map(
    source.statements.filter(ts.isImportDeclaration).flatMap((statement) => {
      const clause = statement.importClause;
      const named = clause?.namedBindings?.elements ?? [];
      const names = [clause?.name, ...named.map((e) => e.name)].filter(Boolean);
      return names.map((name) => [name.text, statement.moduleSpecifier.text]);
    }),
  );

const properties = (object) =>
  new Map(object.properties.map((p) => [p.name.getText(), p.initializer ?? p.name]));

const initializerOf = (source, test) =>
  [...walk(source)].find((n) => ts.isVariableDeclaration(n) && test(n.name.getText()))?.initializer;

function literal(node, where) {
  if (node && ts.isStringLiteralLike(node)) return node.text;
  throw new Error(`${where}: expected a plain string`);
}

function readExample(folder) {
  const index = parse(`${examplesDir}${folder}/index.ts`);
  const definition = [...walk(index)].find(
    (n) => ts.isObjectLiteralExpression(n) && properties(n).has('id'),
  );
  const fields = properties(definition);
  const text = (name) => literal(fields.get(name), `${folder}/index.ts ${name}`).trim();

  const content = parse(`${examplesDir}${folder}/content.ts`);
  const files = imports(content);
  const assets = initializerOf(content, (name) => name === 'exampleContent');
  const tabs = properties(assets).get('assets').elements.map((element) => {
    const tab = properties(element);
    const imported = files.get(tab.get('content').getText());
    const path = posix.join(folder, imported);
    return {
      label: literal(tab.get('label'), `${folder}/content.ts label`),
      language: literal(tab.get('language'), `${folder}/content.ts language`),
      file: posix.basename(path).replace(/\.txt$/, ''),
      code: read(examplesDir + path).trim(),
    };
  });

  return { id: text('id'), title: text('title'), description: text('description'), tabs };
}

/** The registered examples, in sidebar order. */
export function readExamples() {
  const registry = parse(`${examplesDir}index.ts`);
  const folders = imports(registry);
  return initializerOf(registry, (name) => name === 'EXAMPLES').elements.map((element) =>
    readExample(folders.get(element.getText())),
  );
}

function markdown({ id, title, description, tabs }, site) {
  const about = description.replace(/\]\(\//g, `](${site}/`);
  const sections = tabs.map(({ label, language, file, code }) => {
    // A fence longer than any in the code, so Markdown inside a string cannot close it.
    const fence = '`'.repeat(Math.max(3, ...[...code.matchAll(/`+/g)].map((m) => m[0].length + 1)));
    return `## ${label === 'TS' ? file : `${label} (${file})`}\n\n${fence}${language}\n${code}\n${fence}`;
  });
  return `# ${title}\n\n${about}\n\nLive demo: ${site}/examples/${id}\n\n${sections.join('\n\n')}\n`;
}

/** Writes the pages and returns the examples, for llms.txt. */
export function writeExamplePages(site) {
  const out = `${app}public/examples/`;
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  const examples = readExamples();
  for (const example of examples) {
    writeFileSync(`${out}${example.id}.md`, markdown(example, site));
  }
  return examples;
}
