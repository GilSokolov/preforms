import { canonicalComponent } from "../core/component-aliases";
import { toTitleCase } from "../utils/to-title-case";

/**
 * Fills in what the class constructors fill in, for a form written as plain JSON.
 *
 * A form that went through `JSON.stringify` already has every default. A form a person or a
 * model wrote by hand does not: with no `id` a trigger cannot reach the field, with no
 * `label` the field has no caption, and `options: ["red"]` renders as `value="undefined"`.
 * {@link normalizeForm} adds those so the JSON renders and behaves like the class-built form.
 */

type Node = Record<string, unknown>;

const isNode = (v: unknown): v is Node => typeof v === "object" && v !== null && !Array.isArray(v);
/** A literal or parsed-JSON object. A class instance is not: it already has its defaults. */
const isPlain = (v: unknown): v is Node => {
  if (!isNode(v)) return false;
  const proto = Object.getPrototypeOf(v);
  return proto === Object.prototype || proto === null;
};
const isText = (v: unknown): v is string => typeof v === "string" && v.length > 0;

const GROUP = new Set(["group"]);
const ARRAY = new Set(["array", "checkbox-group"]);
const WRAPPER = new Set(["wrapper", "fieldset", "form-row", "form-grid", "form-actions", "details", "dialog"]);
const DECORATIVE = new Set(["title", "caption", "divider", "spacer", "list", "link", "form-image", "error-summary"]);

/** The `kind` a component string implies, or `undefined` when it is a custom component. */
function kindOf(component: string, node: Node): string | undefined {
  if (GROUP.has(component)) return "group";
  if (ARRAY.has(component)) return "array";
  if (component === "button") return "button";
  if (WRAPPER.has(component)) return "wrapper";
  if (DECORATIVE.has(component)) return "decorative";
  return isText(node["key"]) ? "field" : undefined;
}

/** `"red"` becomes `{ value: "red", label: "Red" }`; groups are normalised member by member. */
function normalizeOption(option: unknown): unknown {
  if (typeof option === "string" || typeof option === "number") {
    return { value: option, label: toTitleCase(String(option)) };
  }
  if (!isNode(option)) return option;
  if (Array.isArray(option["options"]) && !("value" in option)) {
    return { ...option, options: option["options"].map(normalizeOption) };
  }
  if ("value" in option && typeof option["label"] !== "string") {
    return { ...option, label: toTitleCase(String(option["value"])) };
  }
  return option;
}

/** The autocomplete token the browser needs, where the input type makes it unambiguous. */
const AUTOCOMPLETE_BY_TYPE: Record<string, string> = { email: "email", tel: "tel" };

/**
 * Returns a copy of the form with the defaults filled in. Nothing is modified in place, and
 * a form that is already normalised comes back equal, so it is safe to run on every input.
 *
 * Accepts the field list, or an object with `fields` (a `FormSchema` as JSON). For each field:
 *
 * - `component` is brought to its current name (`form-title` becomes `title`)
 * - `kind` is set from the component, and `className` defaults to the component name
 * - `id` is set from `key`, or to `<component>-<n>` for a field with neither
 * - `name` is set from `key`, and `label` from `key` in Title Case
 * - `autocomplete` is set for `email` and `tel` inputs
 * - `options` entries that are strings or numbers become `{ value, label }`, in groups too
 * - a `checkbox-group` that has `options` and no `fields` gets one checkbox per option
 *
 * Triggers, patterns and anything else are passed through untouched, and so is a field built
 * from a class (`new TextField(...)`): it has its defaults already, and copying it would
 * drop its prototype. Class and JSON fields can sit in the same list.
 *
 * @example
 * normalizeForm([{ component: "select", key: "color", options: ["red", "blue"] }]);
 * // [{ component: "select", kind: "field", key: "color", id: "color", name: "color",
 * //    label: "Color", options: [{ value: "red", label: "Red" }, ...] }]
 */
export function normalizeForm<T>(form: T): T {
  let anonymous = 0;

  const field = (item: unknown): unknown => {
    if (!isPlain(item)) return item;
    const out: Node = { ...item };

    const raw = out["component"];
    const component = isText(raw) ? canonicalComponent(raw) : undefined;
    if (component !== undefined) out["component"] = component;

    if (component !== undefined && !isText(out["className"])) out["className"] = component;

    if (component !== undefined && !isText(out["kind"])) {
      const kind = kindOf(component, out);
      if (kind) out["kind"] = kind;
    }

    const key = isText(out["key"]) ? out["key"] : undefined;
    if (!isText(out["id"])) {
      if (key) out["id"] = key;
      else if (component) out["id"] = `${component}-${++anonymous}`;
    }
    if (key) {
      if (!isText(out["name"])) out["name"] = key;
      if (typeof out["label"] !== "string") out["label"] = toTitleCase(key);
    }

    if (component === "input" && !isText(out["autocomplete"]) && typeof out["type"] === "string") {
      const token = AUTOCOMPLETE_BY_TYPE[out["type"]];
      if (token) out["autocomplete"] = token;
    }

    // A multiple autocomplete's value is always an array, so it submits `[]` when empty.
    if (component === "autocomplete" && out["multiple"] === true && out["value"] === undefined) {
      out["value"] = [];
    }

    // A `list` holds plain strings, not options: leave them as written.
    if (Array.isArray(out["options"]) && component !== "list") {
      const options = out["options"].map(normalizeOption);
      if (component === "checkbox-group" && !Array.isArray(out["fields"])) {
        out["fields"] = options
          .filter(isNode)
          .filter((o) => "value" in o)
          .map((o) => ({ component: "checkbox", type: "checkbox", key: String(o["value"]), value: o["value"] }));
        delete out["options"];
      } else {
        out["options"] = options;
      }
    }

    if (Array.isArray(out["fields"])) out["fields"] = out["fields"].map(field);
    return out;
  };

  if (Array.isArray(form)) return form.map(field) as T;
  if (isNode(form) && Array.isArray(form["fields"])) {
    return { ...form, fields: form["fields"].map(field) } as T;
  }
  return form;
}
