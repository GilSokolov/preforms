import { normalizeForm } from "@preforms/ts";

/**
 * Check a set of values against a form, the way a submit would, so an agent can fill a form
 * and see what is wrong with its own answer. It reads the form's declared rules (required,
 * type, options, min/max, length, pattern, array size) and returns the typed values.
 *
 * It does not run triggers, so a field a trigger shows, hides or requires is judged by its
 * declared state only. Cross-field rules are not checked.
 */

type Node = Record<string, unknown>;
const isNode = (v: unknown): v is Node => typeof v === "object" && v !== null && !Array.isArray(v);

export interface SubmitIssue {
  /** Where in the values: `address.zip`, `items[1].qty`. */
  path: string;
  code:
    | "required"
    | "type"
    | "option"
    | "min"
    | "max"
    | "minLength"
    | "maxLength"
    | "pattern"
    | "minItems"
    | "maxItems"
    | "unknown-field";
  message: string;
}

export interface SubmitResult {
  /** No issue. */
  ok: boolean;
  /** The values with numbers and booleans typed. Unknown keys are left out. */
  values: Record<string, unknown>;
  issues: SubmitIssue[];
}

const NON_VALUE = new Set([
  "button", "caption", "divider", "error-summary", "form-actions", "form-image", "iframe",
  "link", "list", "output", "spacer", "title", "captcha",
]);
const NUMERIC = new Set(["number", "rating", "range"]);
const BOOLEAN = new Set(["checkbox", "toggle"]);
const isEmpty = (v: unknown) =>
  v === undefined || v === null || (typeof v === "string" && v.trim() === "") || (Array.isArray(v) && v.length === 0);

function optionValues(options: unknown): unknown[] {
  if (!Array.isArray(options)) return [];
  return options.flatMap((o) =>
    isNode(o) && Array.isArray(o["options"]) ? optionValues(o["options"]) : isNode(o) && "value" in o ? [o["value"]] : [],
  );
}

function patternsOf(field: Node): { rule: RegExp; message: string }[] {
  const raw = field["pattern"];
  if (raw === undefined) return [];
  const list = Array.isArray(raw) && !(raw.length === 2 && typeof raw[1] === "string" && typeof raw[0] !== "object") ? raw : [raw];
  const out: { rule: RegExp; message: string }[] = [];
  for (const item of list) {
    try {
      const [rule, message] = Array.isArray(item) ? item : [isNode(item) ? item["rule"] : item, isNode(item) ? item["message"] : undefined];
      out.push({ rule: new RegExp(String(rule)), message: typeof message === "string" ? message : "Does not match the required format." });
    } catch {
      /* an invalid pattern is validate_form's finding, not the value's */
    }
  }
  return out;
}

export function submit(form: unknown, values: unknown): SubmitResult {
  const normalized = normalizeForm(form);
  const root = isNode(normalized) ? normalized["fields"] : normalized;
  const issues: SubmitIssue[] = [];
  const input = isNode(values) ? values : {};
  if (!isNode(values)) issues.push({ path: "", code: "type", message: "The values must be an object of field key to value." });

  const join = (path: string, key: string) => (path ? `${path}.${key}` : key);
  const add = (path: string, code: SubmitIssue["code"], message: string) => issues.push({ path, code, message });

  /** Typed values for the fields in `fields`, read from `source`; layout fields are looked through. */
  function walk(fields: unknown, source: Node, path: string): Node {
    const out: Node = {};
    const known = new Set<string>();
    const visit = (list: unknown) => {
      if (!Array.isArray(list)) return;
      for (const item of list) {
        if (!isNode(item)) continue;
        const component = String(item["component"] ?? "");
        const key = typeof item["key"] === "string" ? item["key"] : undefined;
        if (NON_VALUE.has(component)) continue;
        if (!key) {
          visit(item["fields"]);
          continue;
        }
        known.add(key);
        if (item["disabled"] === true || item["hidden"] === true) continue;
        const at = join(path, key);
        const raw = source[key];
        if (component === "group" && Array.isArray(item["fields"])) {
          out[key] = walk(item["fields"], isNode(raw) ? raw : {}, at);
        } else if (component === "array") {
          const rows = raw === undefined ? [] : raw;
          if (!Array.isArray(rows)) return add(at, "type", "Expected a list of rows.");
          const min = item["minItems"], max = item["maxItems"];
          if (typeof min === "number" && rows.length < min) add(at, "minItems", `At least ${min} row(s).`);
          if (typeof max === "number" && rows.length > max) add(at, "maxItems", `At most ${max} row(s).`);
          out[key] = rows.map((row, i) => walk(item["fields"], isNode(row) ? row : {}, `${at}[${i}]`));
        } else if (component === "checkbox-group") {
          if (raw !== undefined && !isNode(raw)) return add(at, "type", "Expected an object of option value to true/false.");
          const group = (raw ?? {}) as Node;
          const names = (Array.isArray(item["fields"]) ? item["fields"] : []).flatMap((f) => (isNode(f) && typeof f["key"] === "string" ? [f["key"]] : []));
          const typed: Node = {};
          for (const name of names) typed[name] = group[name] === true || group[name] === "true";
          for (const name of Object.keys(group)) if (!names.includes(name)) add(join(at, name), "option", `"${name}" is not one of: ${names.join(", ")}.`);
          out[key] = typed;
          if (item["required"] === true && !Object.values(typed).some(Boolean)) add(at, "required", "Pick at least one.");
        } else {
          const value = field(item, component, raw, at);
          if (value !== undefined) out[key] = value;
        }
      }
    };
    visit(fields);
    for (const key of Object.keys(source)) if (!known.has(key)) add(join(path, key), "unknown-field", `No field with key "${key}".`);
    return out;
  }

  function field(item: Node, component: string, raw: unknown, at: string): unknown {
    const label = typeof item["label"] === "string" ? item["label"] : at;
    if (isEmpty(raw)) {
      if (item["required"] === true) add(at, "required", `${label} is required.`);
      return BOOLEAN.has(component) && raw === undefined ? false : undefined;
    }
    let value = raw;
    const type = item["type"];
    if (NUMERIC.has(component) || type === "number" || type === "range") {
      value = typeof raw === "number" ? raw : typeof raw === "string" && raw.trim() !== "" ? Number(raw) : NaN;
      if (typeof value !== "number" || Number.isNaN(value)) return add(at, "type", `${label} must be a number.`);
      if (typeof item["min"] === "number" && value < item["min"]) add(at, "min", `${label} must be at least ${item["min"]}.`);
      if (typeof item["max"] === "number" && value > item["max"]) add(at, "max", `${label} must be at most ${item["max"]}.`);
      return value;
    }
    if (BOOLEAN.has(component)) {
      if (raw === true || raw === "true") return true;
      if (raw === false || raw === "false") return false;
      return add(at, "type", `${label} must be true or false.`);
    }
    if (Array.isArray(item["options"])) {
      const allowed = optionValues(item["options"]);
      const pick = (v: unknown) => allowed.find((a) => a === v || String(a) === String(v));
      const picked = item["multiple"] === true || Array.isArray(raw) ? (Array.isArray(raw) ? raw : [raw]) : [raw];
      const typed: unknown[] = [];
      for (const v of picked) {
        const match = pick(v);
        if (match === undefined) add(at, "option", `${label}: "${String(v)}" is not one of: ${allowed.map(String).join(", ")}.`);
        else typed.push(match);
      }
      return item["multiple"] === true || Array.isArray(raw) ? typed : typed[0];
    }
    if (typeof raw === "string") {
      if (typeof item["minLength"] === "number" && raw.length < item["minLength"]) add(at, "minLength", `${label} must be at least ${item["minLength"]} characters.`);
      if (typeof item["maxLength"] === "number" && raw.length > item["maxLength"]) add(at, "maxLength", `${label} must be at most ${item["maxLength"]} characters.`);
      for (const { rule, message } of patternsOf(item)) if (!rule.test(raw)) add(at, "pattern", typeof item["patternMessage"] === "string" ? item["patternMessage"] : message);
    }
    return value;
  }

  const typed = walk(root, input, "");
  return { ok: issues.length === 0, values: typed, issues };
}
