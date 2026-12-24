import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { BUILT_IN_COMPONENTS, normalizeForm, validateForm, type FormIssue } from "@preforms/ts";
import { renderPreview } from "./preview";

/**
 * What each tool does, as plain functions: the MCP server only parses arguments and wraps
 * the result. Keeping them apart lets the specs call them without a transport.
 */

type Json = Record<string, unknown>;
const require = createRequire(import.meta.url);

let schemaCache: Json | undefined;
/** The strict schema that ships in `@preforms/ts`: one closed definition per component. */
function strictSchema(): Json {
  schemaCache ??= JSON.parse(readFileSync(require.resolve("@preforms/ts/form.strict.schema.json"), "utf-8")) as Json;
  return schemaCache;
}

const defs = (): Record<string, Json> => strictSchema()["$defs"] as Record<string, Json>;

/** One line per component: what it is for. A spec fails if a built-in is missing here. */
export const COMPONENT_SUMMARIES: Readonly<Record<string, string>> = {
  array: "A repeatable list of rows, each built from the same template fields.",
  autocomplete: "A text input with a list of suggested options.",
  button: "A button: submit, reset, or a click that runs triggers.",
  captcha: "A captcha challenge.",
  checkbox: "A single checkbox holding a boolean.",
  "checkbox-group": "A set of checkboxes, one per option, holding an object of booleans.",
  caption: "A line of explanatory text.",
  "date-range": "A start and end date.",
  datepicker: "A date input.",
  details: "A collapsible section that holds child fields.",
  dialog: "A dialog that holds child fields.",
  divider: "A horizontal rule.",
  "error-summary": "A list of the form's current errors.",
  fieldset: "A labelled group of child fields.",
  file: "A file picker.",
  "form-actions": "A row for the form's buttons.",
  "form-grid": "A grid layout for child fields.",
  "form-image": "An image.",
  "form-row": "A row of child fields side by side.",
  group: "An object-valued group: its children submit as a nested object.",
  iframe: "An embedded page.",
  input: "A text input; `type` picks text, email, password, tel, url and so on.",
  link: "A link.",
  list: "A list of text items, or a summary of label and value rows with a subtitle and total.",
  money: "An amount with a currency.",
  number: "A number input with min, max and step.",
  otp: "A one-time-code input.",
  output: "A read-only computed value (see `calculation`).",
  phone: "A phone number with a country picker.",
  radio: "A set of radio buttons, one per option.",
  rating: "A star rating.",
  select: "A dropdown of options.",
  spacer: "Empty vertical space.",
  textarea: "A multi-line text input.",
  title: "A heading; `level` is 1 to 6.",
  toggle: "An on/off switch holding a boolean.",
  "value-control": "A custom value control.",
  wrapper: "A plain container for child fields.",
};

export interface FieldInfo {
  component: string;
  summary: string;
  /** Whether `get_field_schema` has a strict definition for it. */
  hasSchema: boolean;
}

/** Every built-in component, with a one-line summary. */
export function listFields(): FieldInfo[] {
  return [...BUILT_IN_COMPONENTS].sort().map((component) => ({
    component,
    summary: COMPONENT_SUMMARIES[component] ?? "",
    hasSchema: `element:${component}` in defs(),
  }));
}

/** Names of the `$defs` an object points at, followed transitively. */
function collectRefs(node: unknown, found: Set<string>): void {
  if (Array.isArray(node)) return node.forEach((n) => collectRefs(n, found));
  if (typeof node !== "object" || node === null) return;
  for (const [key, value] of Object.entries(node)) {
    const match = key === "$ref" && typeof value === "string" ? /^#\/\$defs\/(.+)$/.exec(value) : null;
    if (match?.[1] && !found.has(match[1])) {
      found.add(match[1]);
      collectRefs(defs()[match[1]], found);
    }
  }
  for (const value of Object.values(node)) collectRefs(value, found);
}

/**
 * The strict JSON Schema of one component, with the `$defs` it refers to (options, triggers,
 * conditions), so it can be read or validated against on its own. `undefined` when there is
 * no such component.
 */
export function getFieldSchema(component: string): Json | undefined {
  const own = defs()[`element:${component}`];
  if (!own) return undefined;
  const refs = new Set<string>();
  collectRefs(own, refs);
  const used: Record<string, Json> = {};
  for (const name of [...refs].sort()) used[name] = defs()[name]!;
  return { $schema: strictSchema()["$schema"], ...own, $defs: used };
}

export interface ValidateResult {
  /** No `error` issue. Warnings do not clear it. */
  ok: boolean;
  errors: number;
  warnings: number;
  issues: FormIssue[];
}

const COUNTS = (issues: FormIssue[]) => ({
  errors: issues.filter((i) => i.severity === "error").length,
  warnings: issues.filter((i) => i.severity === "warning").length,
});

/**
 * `validateForm` in the JSON mode a model's output needs (a function in the form is an
 * error). The form is normalized first, as the renderer and the `preforms validate` command
 * do, so a hand-written field with no `id` is not reported as missing one.
 */
export function validate(form: unknown, components: readonly string[] = []): ValidateResult {
  const issues = validateForm(normalizeForm(form), { json: true, components });
  const counts = COUNTS(issues);
  return { ok: counts.errors === 0, ...counts, issues };
}

/** `normalizeForm`, plus the issues left in the result so one call is enough to repair it. */
export function normalize(form: unknown, components: readonly string[] = []) {
  return { form: normalizeForm(form), ...validate(form, components) };
}

/** Normalize, then draw as static HTML. Invalid forms still render, with their issues beside. */
export function preview(form: unknown, components: readonly string[] = []) {
  const { form: normalized, ...result } = normalize(form, components);
  return { html: renderPreview(normalized), ...result };
}

/** The field and trigger cheatsheet that ships in `@preforms/ts`. */
export function cheatsheet(): string {
  return readFileSync(require.resolve("@preforms/ts/CHEATSHEET.md"), "utf-8");
}
