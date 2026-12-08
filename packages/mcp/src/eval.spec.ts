import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { checkRegression, scoreForm, type CorpusEntry, type ScoreRun } from "./eval";

const evals = join(process.cwd(), "../../evals");
const corpus = JSON.parse(readFileSync(join(evals, "corpus.json"), "utf-8")) as { entries: CorpusEntry[] };
const entry = (id: string) => corpus.entries.find((e) => e.id === id)!;

describe("eval scoring", () => {
  it("passes every reference form in evals/forms", () => {
    const files = readdirSync(join(evals, "forms"));
    expect(files.length).toBeGreaterThanOrEqual(5);
    for (const file of files) {
      const form = JSON.parse(readFileSync(join(evals, "forms", file), "utf-8"));
      const score = scoreForm(entry(file.replace(/\.json$/, "")), form);
      expect(score.problems, file).toEqual([]);
      expect(score.pass, file).toBe(true);
    }
  });

  it("fails a form that is missing a field, a rule and a trigger", () => {
    const form = [{ component: "input", key: "name", id: "name" }];
    const s = scoreForm(entry("signup-password-confirm"), form);
    expect(s).toMatchObject({ valid: true, renders: true, fields: false, triggers: false, submit: false, pass: false });
    expect(s.problems.join("\n")).toContain('field "email" is missing');
    expect(s.problems.join("\n")).toContain('no trigger on "change" doing "validate"');
  });

  it("fails an invalid form and one with an unknown component", () => {
    const bad = [{ component: "nope", key: "email", id: "email" }];
    const s = scoreForm(entry("login"), bad);
    expect(s).toMatchObject({ valid: false, renders: false, pass: false });
  });

  it("matches keys without regard to case and trigger actions to their old spelling", () => {
    const form = JSON.parse(readFileSync(join(evals, "forms", "country-state.json"), "utf-8"));
    form[0].key = "Country";
    form[0].triggers[0].do = "TOGGLE";
    expect(scoreForm(entry("country-state"), form).fields).toBe(true);
    expect(scoreForm(entry("country-state"), form).triggers).toBe(true);
  });
});

describe("regression check", () => {
  const run = (label: string, passed: number, scored: number, release = "0.1.0"): ScoreRun => ({ label, release, date: "2026-12-08", passed, scored });
  const runs = [run("reference", 5, 5), run("model-a", 20, 30, "0.1.0"), run("model-a", 24, 30, "0.2.0")];

  it("passes with no earlier run for the label", () => {
    expect(checkRegression(runs, { label: "model-b", passed: 0, scored: 30 }, 5).ok).toBe(true);
  });
  it("compares with the latest run of the same label only", () => {
    expect(checkRegression(runs, { label: "model-a", passed: 23, scored: 30 }, 5).ok).toBe(true);
    expect(checkRegression(runs, { label: "model-a", passed: 22, scored: 30 }, 5).ok).toBe(false);
    expect(checkRegression(runs, { label: "model-a", passed: 30, scored: 30 }, 5).ok).toBe(true);
  });
  it("fails when prompts disappear, even at the same rate", () => {
    const r = checkRegression(runs, { label: "reference", passed: 4, scored: 4 }, 5);
    expect(r.ok).toBe(false);
    expect(r.message).toContain("scored 4 prompts, was 5");
  });
});
