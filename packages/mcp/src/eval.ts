import { normalizeForm, validateForm } from "@preforms/ts";
import { submit } from "./submit";

/**
 * Scores one form against one corpus entry (`evals/corpus.json`). Four checks, each pass or
 * fail: the form is `valid` (no `validateForm` error, plain JSON), it `renders` (it
 * normalizes and every component is a built-in one), its fields and triggers are there
 * (`triggers`), and `submit` accepts and rejects the entry's value sets. Keys match
 * without regard to case; trigger actions without regard to case or underscores.
 */

type Node = Record<string, unknown>;
const isNode = (v: unknown): v is Node => typeof v === "object" && v !== null && !Array.isArray(v);

export interface CorpusEntry {
  id: string;
  prompt: string;
  expect: {
    fields: { key: string; component?: string; required?: boolean; multiple?: boolean }[];
    triggers: { on: string; do: string }[];
    accepts: Record<string, unknown>[];
    rejects: { values: Record<string, unknown>; path: string }[];
  };
}

export interface Score {
  id: string;
  valid: boolean;
  renders: boolean;
  fields: boolean;
  triggers: boolean;
  submit: boolean;
  pass: boolean;
  /** What failed, one line each. */
  problems: string[];
}

const flat = (value: unknown): string => String(value ?? "").toLowerCase().replace(/[_-]/g, "");

function collect(fields: unknown, into: Node[] = []): Node[] {
  if (!Array.isArray(fields)) return into;
  for (const f of fields) {
    if (!isNode(f)) continue;
    into.push(f);
    collect(f["fields"], into);
  }
  return into;
}

export function scoreForm(entry: CorpusEntry, form: unknown): Score {
  const problems: string[] = [];
  const issues = validateForm(form, { json: true }).filter((i) => i.severity === "error");
  for (const i of issues) problems.push(`invalid: ${i.path} ${i.message}`);

  let normalized: unknown;
  let renders = true;
  try {
    normalized = normalizeForm(form);
  } catch (e) {
    renders = false;
    problems.push(`does not normalize: ${(e as Error).message}`);
  }
  if (issues.some((i) => i.code === "unknown-component")) {
    renders = false;
    problems.push("renders: a component has no built-in renderer");
  }

  const all = collect(isNode(normalized) ? normalized["fields"] : normalized);
  let fieldsOk = true;
  for (const want of entry.expect.fields) {
    const found = all.find((f) => flat(f["key"]) === flat(want.key));
    if (!found) {
      fieldsOk = false;
      problems.push(`field "${want.key}" is missing`);
      continue;
    }
    if (want.component && found["component"] !== want.component) {
      fieldsOk = false;
      problems.push(`field "${want.key}" is "${String(found["component"])}", expected "${want.component}"`);
    }
    if (want.multiple && found["multiple"] !== true) {
      fieldsOk = false;
      problems.push(`field "${want.key}" is not multiple`);
    }
  }

  const triggers = all.flatMap((f) => (Array.isArray(f["triggers"]) ? f["triggers"].filter(isNode) : []));
  let triggersOk = true;
  for (const want of entry.expect.triggers) {
    if (!triggers.some((t) => [t["on"]].flat().some((on) => flat(on) === flat(want.on)) && flat(t["do"]) === flat(want.do))) {
      triggersOk = false;
      problems.push(`no trigger on "${want.on}" doing "${want.do}"`);
    }
  }

  let submitOk = true;
  for (const values of entry.expect.accepts) {
    const r = submit(form, values);
    if (!r.ok) {
      submitOk = false;
      problems.push(`submit rejects ${JSON.stringify(values)}: ${r.issues.map((i) => `${i.path} ${i.code}`).join(", ")}`);
    }
  }
  for (const want of entry.expect.rejects) {
    const r = submit(form, want.values);
    if (!r.issues.some((i) => flat(i.path.split(/[.[]/)[0]) === flat(want.path.split(/[.[]/)[0]))) {
      submitOk = false;
      problems.push(`submit does not reject ${JSON.stringify(want.values)} at "${want.path}"`);
    }
  }

  const valid = issues.length === 0;
  return {
    id: entry.id,
    valid,
    renders,
    fields: fieldsOk,
    triggers: triggersOk,
    submit: submitOk,
    pass: valid && renders && fieldsOk && triggersOk && submitOk,
    problems,
  };
}

/** One recorded run in `evals/scores.json`. */
export interface ScoreRun {
  /** What produced the forms: a model id, or `reference` for the forms in `evals/forms`. */
  label: string;
  /** The package version, or a date, to tell releases apart. */
  release: string;
  date: string;
  passed: number;
  scored: number;
}

export const rateOf = (run: { passed: number; scored: number }): number =>
  run.scored === 0 ? 0 : (100 * run.passed) / run.scored;

/**
 * Compares a new run with the latest recorded run of the same label. It fails when the pass
 * rate fell by more than `margin` percentage points, or when fewer prompts were scored
 * (a form silently dropped is a regression too). With no earlier run it passes.
 */
export function checkRegression(
  runs: readonly ScoreRun[],
  now: { label: string; passed: number; scored: number },
  margin: number,
): { ok: boolean; message: string } {
  const before = [...runs].reverse().find((r) => r.label === now.label);
  if (!before) return { ok: true, message: `no earlier run for "${now.label}", nothing to compare` };
  const drop = rateOf(before) - rateOf(now);
  if (now.scored < before.scored)
    return { ok: false, message: `"${now.label}" scored ${now.scored} prompts, was ${before.scored} (${before.release})` };
  if (drop > margin)
    return { ok: false, message: `"${now.label}" fell ${drop.toFixed(1)} points to ${rateOf(now).toFixed(1)}% from ${rateOf(before).toFixed(1)}% (${before.release}); margin is ${margin}` };
  return { ok: true, message: `"${now.label}" is ${rateOf(now).toFixed(1)}%, was ${rateOf(before).toFixed(1)}% (${before.release}); margin is ${margin}` };
}
