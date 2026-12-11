import { normalizeForm } from "./normalize-form";

type Node = Record<string, unknown>;
const isNode = (v: unknown): v is Node => typeof v === "object" && v !== null && !Array.isArray(v);

export interface ValueIssue {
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
    | "step"
    | "unknown-field";
  message: string;
}

export interface ValueResult {
  /** No error. */
  valid: boolean;
  /** The value with numbers and booleans typed. Unknown keys are left out. */
  value: Record<string, unknown>;
  errors: ValueIssue[];
}

const NON_VALUE = new Set([
  "button", "caption", "divider", "error-summary", "form-actions", "form-image", "iframe",
  "link", "list", "output", "spacer", "title",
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

/** A multiple of `step`, compared in whole numbers so 0.3 is a multiple of 0.1. */
function isMultiple(value: number, step: number): boolean {
  const places = (n: number) => (String(n).split(".")[1] ?? "").length;
  const scale = 10 ** Math.max(places(value), places(step));
  return Math.round(value * scale) % Math.round(step * scale) === 0;
}

function patternsOf(field: Node): { rule: RegExp; message: string }[] {
  const raw = field["pattern"];
  if (raw === undefined) return [];
  const list = Array.isArray(raw) && !(raw.length === 2 && typeof raw[1] === "string" && typeof raw[0] !== "object") ? raw : [raw];
  const out: { rule: RegExp; message: string }[] = [];
  for (const item of list) {
    try {
      const [rule, message] = Array.isArray(item) ? item : [isNode(item) ? item["rule"] : item, isNode(item) ? item["message"] : undefined];
      out.push({ rule: rule instanceof RegExp ? rule : new RegExp(String(rule)), message: typeof message === "string" ? message : "Does not match the required format." });
    } catch {
      /* an invalid pattern is validate_form's finding, not the value's */
    }
  }
  return out;
}

/**
 * Check a submitted value against the form definition that produced it, so a server can
 * trust or reject a payload. Give it the same fields you rendered (class-built, JSON, or a
 * `{ fields }` object) and the value you received.
 *
 * It reads the declared rules: required, type, options, min and max, step, length, pattern,
 * array size and unknown keys, and returns the value typed (numbers and booleans converted,
 * unknown keys dropped) with an error for each problem, each with a path such as
 * `items[1].qty`. Hidden and disabled fields are skipped.
 *
 * A captcha token is only checked to be present: verify it with the provider.
 *
 * It does not run triggers, so a field a trigger shows, hides or requires is judged by its
 * declared state only. Cross-field rules, phone, money, OTP, `accept` and file limits are
 * not checked.
 *
 * @example
 * ```ts
 * import { Email, NumberField, validateValue } from "@preforms/ts";
 *
 * const fields = [new Email({ key: "email", required: true }), new NumberField({ key: "age", min: 18 })];
 * const { valid, value, errors } = validateValue(fields, { email: "a@b.co", age: "30" });
 * // valid: true, value: { email: "a@b.co", age: 30 }
 * ```
 */
export function validateValue(form: unknown, values: unknown): ValueResult {
  const normalized = normalizeForm(form);
  const root = isNode(normalized) ? normalized["fields"] : normalized;
  const issues: ValueIssue[] = [];
  const input = isNode(values) ? values : {};
  if (!isNode(values)) issues.push({ path: "", code: "type", message: "The values must be an object of field key to value." });

  const join = (path: string, key: string) => (path ? `${path}.${key}` : key);
  const add = (path: string, code: ValueIssue["code"], message: string) => issues.push({ path, code, message });

  /** Typed values for the fields in `fields`, read from `source`; layout fields are looked through. */
  function walk(fields: unknown, source: Node, path: string): Node {
    const out: Node = {};
    const known = new Set<string>();
    const visit = (list: unknown) => {
      if (!Array.isArray(list)) return;
      for (const item of list) {
        if (!isNode(item)) continue;
        const component = String(item["component"] ?? "");
        // A captcha's token is a submitted value: like the `Captcha` class, JSON may leave out the key.
        const key = typeof item["key"] === "string" ? item["key"] : component === "captcha" ? "captcha" : undefined;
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
          if (!Array.isArray(rows)) {
            add(at, "type", "Expected a list of rows.");
            continue;
          }
          const min = item["minItems"], max = item["maxItems"];
          if (typeof min === "number" && rows.length < min) add(at, "minItems", `At least ${min} row(s).`);
          if (typeof max === "number" && rows.length > max) add(at, "maxItems", `At most ${max} row(s).`);
          out[key] = rows.map((row, i) => walk(item["fields"], isNode(row) ? row : {}, `${at}[${i}]`));
        } else if (component === "checkbox-group") {
          if (raw !== undefined && !isNode(raw)) {
            add(at, "type", "Expected an object of option value to true/false.");
            continue;
          }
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
      // A captcha is always required, whether or not the definition says so.
      if (item["required"] === true || component === "captcha") add(at, "required", `${label} is required.`);
      return BOOLEAN.has(component) && raw === undefined ? false : undefined;
    }
    let value = raw;
    const type = item["type"];
    if (NUMERIC.has(component) || type === "number" || type === "range") {
      value = typeof raw === "number" ? raw : typeof raw === "string" && raw.trim() !== "" ? Number(raw) : NaN;
      if (typeof value !== "number" || Number.isNaN(value)) return add(at, "type", `${label} must be a number.`);
      if (typeof item["min"] === "number" && value < item["min"]) add(at, "min", `${label} must be at least ${item["min"]}.`);
      if (typeof item["max"] === "number" && value > item["max"]) add(at, "max", `${label} must be at most ${item["max"]}.`);
      const step = item["step"];
      if (typeof step === "number" && step > 0 && !isMultiple(value, step)) add(at, "step", `${label} must be a multiple of ${step}.`);
      return value;
    }
    if (BOOLEAN.has(component)) {
      if (raw === true || raw === "true") return true;
      if (raw === false || raw === "false") return false;
      return add(at, "type", `${label} must be true or false.`);
    }
    if (Array.isArray(item["options"]) && (component !== "autocomplete" || item["optionsOnly"] === true)) {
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
  return { valid: issues.length === 0, value: typed, errors: issues };
}
