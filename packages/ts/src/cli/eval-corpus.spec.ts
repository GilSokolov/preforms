import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { BUILT_IN_COMPONENTS } from "../schema/validate-form";

// evals/corpus.json is the prompt corpus for the form-writing evals (AIEVAL-1). This keeps
// its shape honest so the harness (AIEVAL-2) can rely on it.
interface Entry {
  id: string;
  prompt: string;
  expect: {
    fields: { key: string; component?: string }[];
    triggers: { on: string; do: string }[];
    accepts: Record<string, unknown>[];
    rejects: { values: Record<string, unknown>; path: string }[];
  };
}
const corpus = JSON.parse(readFileSync(join(process.cwd(), "../../evals/corpus.json"), "utf-8")) as {
  version: number;
  entries: Entry[];
};
const ACTIONS = ["update", "toggle", "fetch", "validate", "validateAsync", "load", "submit", "reset", "openDialog", "closeDialog"];

describe("evals/corpus.json", () => {
  it("has 30 entries with unique kebab-case ids and a real prompt each", () => {
    expect(corpus.entries).toHaveLength(30);
    const ids = corpus.entries.map((e) => e.id);
    expect(new Set(ids).size).toBe(30);
    for (const e of corpus.entries) {
      expect(e.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(e.prompt.length).toBeGreaterThan(30);
    }
  });

  it("names only built-in components and real trigger actions", () => {
    for (const e of corpus.entries) {
      expect(e.expect.fields.length, e.id).toBeGreaterThan(0);
      for (const f of e.expect.fields) {
        expect(f.key, e.id).toMatch(/^\w+$/);
        if (f.component) expect(BUILT_IN_COMPONENTS, `${e.id}.${f.key}`).toContain(f.component);
      }
      for (const t of e.expect.triggers) expect(ACTIONS, e.id).toContain(t.do);
    }
  });

  it("rejects only on a path the entry declares, and accepts nothing it rejects", () => {
    for (const e of corpus.entries) {
      const keys = new Set(e.expect.fields.map((f) => f.key));
      for (const r of e.expect.rejects) expect(keys, `${e.id} rejects ${r.path}`).toContain(r.path.split(/[.[]/)[0]);
      for (const a of e.expect.accepts)
        expect(e.expect.rejects.map((r) => JSON.stringify(r.values)), e.id).not.toContain(JSON.stringify(a));
    }
  });

  it("covers triggers, arrays and file upload, not only plain fields", () => {
    const all = corpus.entries;
    expect(all.filter((e) => e.expect.triggers.length > 0).length).toBeGreaterThanOrEqual(10);
    expect(all.some((e) => e.expect.fields.some((f) => f.component === "array"))).toBe(true);
    expect(all.some((e) => e.expect.fields.some((f) => f.component === "file"))).toBe(true);
  });
});
