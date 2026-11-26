// Collects the `--preforms-*` custom properties the library reads, from the `var(...)`
// calls in its styles. Shared by `scripts/theming-docs.mjs` and the docs spec.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { basename, join, relative } from "node:path";

const ROOT = new URL("../packages/angular/src", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");

function* files(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* files(path);
    else if (/\.(ts|css|scss)$/.test(name) && !/\.spec\.ts$/.test(name)) yield path;
  }
}

/** The text of the `var(` call starting at `start` (the index of its first character after `var(`). */
function callBody(text, start) {
  let depth = 1;
  for (let i = start; i < text.length; i++) {
    if (text[i] === "(") depth++;
    else if (text[i] === ")" && --depth === 0) return text.slice(start, i);
  }
  return text.slice(start);
}

/** @returns {Map<string, { defaults: Set<string>, users: Set<string> }>} */
export function collectTokens() {
  const tokens = new Map();
  for (const path of files(ROOT)) {
    const text = readFileSync(path, "utf8");
    const user = basename(path).replace(/\.(component|styles)?\.?(ts|css|scss)$/, "").replace(/\.(ts|css|scss)$/, "");
    for (const m of text.matchAll(/var\(\s*(--preforms-[a-z0-9-]+)\s*(,)?/g)) {
      const entry = tokens.get(m[1]) ?? { defaults: new Set(), users: new Set() };
      tokens.set(m[1], entry);
      entry.users.add(user);
      if (m[2]) {
        const body = callBody(text, m.index + 4);
        const fallback = body.slice(body.indexOf(",") + 1).trim().replace(/\s+/g, " ");
        if (fallback) entry.defaults.add(fallback);
      }
    }
  }
  return new Map([...tokens].sort(([a], [b]) => a.localeCompare(b)));
}

export const sourceRoot = ROOT;
export { relative };
