// AIDOC-4 helper: adds `@example` blocks to the TSDoc of exports that have none.
//   node scripts/add-doc-examples.mjs --convert        turn "Examples:" + a fence into `@example`
//   node scripts/add-doc-examples.mjs examples.json    insert { "Name": "code" } from a JSON file
// It only edits the doc comment just above the declaration (creating one if there is none).
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const root = resolve(import.meta.dirname, "..");
const SRC = ["packages/ts/src", "packages/angular/src/lib"].map((p) => join(root, p));

function* files(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* files(path);
    else if (/\.ts$/.test(name) && !/\.spec\.ts$|\.d\.ts$/.test(name)) yield path;
  }
}
const all = SRC.flatMap((d) => [...files(d)]);

function find(name) {
  const re = new RegExp(`^export (declare )?(abstract )?(async )?(class|function|const|enum) ${name}\\b`);
  for (const file of all) {
    const text = readFileSync(file, "utf8");
    const lines = text.split(/\r?\n/);
    const i = lines.findIndex((l) => re.test(l));
    if (i >= 0) return { file, text, lines, i, eol: text.includes("\r\n") ? "\r\n" : "\n" };
  }
  return null;
}

/** Index range [start, end] of the comment above the declaration, skipping decorators. */
function docAbove(lines, i) {
  // Walk up over decorators (their bodies are indented, so only col-0 lines are looked at).
  let top = i;
  for (let j = i - 1; j >= 0; j--) {
    const l = lines[j];
    if (/^@\w/.test(l)) top = j;
    else if (/^(import|export|const|let|function|class|type|interface|enum)\b/.test(l) || /^\s*\/\*\*/.test(l) || /^ ?\*\/\s*$/.test(l) || /^\/\//.test(l)) break;
  }
  const j = top - 1;
  if (j >= 0 && /\*\/\s*$/.test(lines[j])) {
    let k = j;
    while (k >= 0 && !/\/\*\*/.test(lines[k])) k--;
    if (k >= 0) return { start: k, end: j };
  }
  return { start: -1, end: -1, insertAt: top };
}

const [mode] = process.argv.slice(2);
const missing = spawnSync("node", [join(root, "scripts/check-doc-examples.mjs"), "--missing"], { encoding: "utf8" }).stdout
  .split(/\r?\n/).filter((l) => /^ {2}\S/.test(l)).map((l) => l.trim());

let changed = 0;
if (mode === "--convert") {
  for (const name of missing) {
    const hit = find(name);
    if (!hit) continue;
    const { start, end } = docAbove(hit.lines, hit.i);
    if (start < 0) continue;
    let did = false;
    for (let k = start; k < end; k++) {
      if (/^\s*\*\s*Examples?:\s*$/.test(hit.lines[k]) && /^\s*\*\s*```/.test(hit.lines[k + 1] ?? "")) {
        hit.lines[k] = hit.lines[k].replace(/Examples?:\s*$/, "@example");
        did = true;
        break;
      }
    }
    if (!did) {
      const f = hit.lines.findIndex((l, k) => k > start && k < end && /^\s*\*\s*```(ts|typescript)\b/.test(l));
      if (f > 0 && !hit.lines.slice(start, end).some((l) => /@example/.test(l))) {
        // Only a bare fence that closes right before the end of the comment (or before a blank line then more fences).
        hit.lines.splice(f, 0, " * @example");
        did = true;
      }
    }
    if (did) { writeFileSync(hit.file, hit.lines.join(hit.eol)); changed++; console.log("converted", name); }
  }
} else {
  const raw = readFileSync(resolve(mode), "utf8");
  // A .txt file holds sections: a line "=== Name", then the example's code.
  const data = mode.endsWith(".txt")
    ? Object.fromEntries(
        raw
          .split(/^=== /m)
          .slice(1)
          .map((section) => {
            const [name, ...code] = section.split(/\r?\n/);
            return [name.trim(), code.join("\n").replace(/\s+$/, "")];
          }),
      )
    : JSON.parse(raw);
  for (const [name, code] of Object.entries(data)) {
    const hit = find(name);
    if (!hit) { console.log("NOT FOUND", name); continue; }
    const { start, end, insertAt } = docAbove(hit.lines, hit.i);
    const indent = "";
    const body = [" * @example", " * ```ts", ...code.split("\n").map((l) => (l ? ` * ${l}` : " *")), " * ```"];
    if (start >= 0) {
      if (hit.lines.slice(start, end + 1).some((l) => /@example/.test(l))) { console.log("has example", name); continue; }
      if (start === end) {
        const one = /^\s*\/\*\*\s*(.*?)\s*\*\/\s*$/.exec(hit.lines[start]);
        hit.lines.splice(start, 1, "/**", ...(one && one[1] ? [` * ${one[1]}`, " *"] : []), ...body, " */");
      } else hit.lines.splice(end, 0, " *", ...body);
    } else {
      hit.lines.splice(insertAt, 0, "/**", ...body, " */");
    }
    writeFileSync(hit.file, hit.lines.join(hit.eol));
    changed++;
  }
}
console.log(`${changed} files changed`);
