// Builds schema/form.strict.schema.json: the form definition for structured output (a model
// writes a form and the API enforces this schema). Run with `pnpm build:schema`.
//
// It is a subset of what strict modes accept: every object closes with
// `additionalProperties: false`; unions use `anyOf`; there is no `if/then`, no untyped `{}`,
// no numeric or length bounds, and no open maps (`data`, `style`, `meta`, `errors`; `aria` lists
// the usual attributes),
// which a closed object cannot express. Each built-in component is its own definition,
// picked by a `const` on `component`, so a model cannot put `maxLength` on a checkbox.
// Custom components and `external` fields are not in it: the permissive `form.schema.json`
// still describes those.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const str = { type: "string" };
const num = { type: "number" };
const int = { type: "integer" };
const bool = { type: "boolean" };
const strings = { type: "array", items: str };
const anyOf = (...a) => ({ anyOf: a });
const ref = (name) => ({ $ref: `#/$defs/${name}` });
const closed = (properties, required = []) => ({
  type: "object",
  properties,
  ...(required.length ? { required } : {}),
  additionalProperties: false,
});

const OPERATORS = [
  "eq", "neq", "in", "notIn", "gt", "gte", "lt", "lte", "contains",
  "startsWith", "endsWith", "matches", "empty", "notEmpty",
];
// A closed object cannot hold arbitrary attribute names, so `aria` lists the usual ones.
const ARIA = [
  "aria-label", "aria-labelledby", "aria-describedby", "aria-description", "aria-details",
  "aria-errormessage", "aria-live", "aria-atomic", "aria-busy", "aria-hidden", "aria-disabled",
  "aria-required", "aria-invalid", "aria-readonly", "aria-expanded", "aria-haspopup",
  "aria-controls", "aria-owns", "aria-current", "aria-autocomplete", "aria-relevant", "aria-roledescription",
];
const TOGGLES = ["checked", "disabled", "hidden", "multiple", "readonly", "required", "autofocus"];
const EVENTS = ["click", "change", "input", "blur", "focus", "init", "select", "check", "uncheck"];

// Settings every element has.
const BASE = {
  className: str, id: str, key: str, name: str, label: str, placeholder: str,
  description: str, hint: str, patternMessage: str,
  hidden: bool, disabled: bool, required: bool, readonly: bool, autofocus: bool, focused: bool,
  tabIndex: int, form: str, order: num,
  value: ref("value"),
  aria: ref("aria"),
  icons: { type: "array", items: ref("icon") },
  triggers: { type: "array", items: ref("trigger") },
};

// What FormField adds, shared by every control that holds a value.
const FIELD = {
  type: str, autocomplete: str, options: { type: "array", items: ref("option") },
  multiple: bool, min: num, max: num, step: num, minLength: int, maxLength: int,
  pattern: { type: "array", items: ref("pattern") },
  rows: int, cols: int, wrap: { enum: ["hard", "soft"] }, spellcheck: bool,
  autocapitalize: { enum: ["on", "off", "none", "words", "characters"] },
  valueTransform: anyOf(str, strings), size: num, checked: bool,
};

const ARRAY = {
  fields: ref("elements"),
  aggregates: { type: "array", items: ref("aggregate") },
  minItems: int, maxItems: int, defaultRows: int, deferRowsAfter: int, uniqueBy: str, addButton: bool, removeButton: bool,
};

const IMAGE_INPUT = {
  alt: str, src: str, height: num, width: num,
  formaction: str, formenctype: str, formmethod: { enum: ["GET", "POST"] }, formtarget: str,
};

/** component -> [extra settings, settings that must be present] */
const COMPONENTS = {
  // controls
  input: [{ ...FIELD, ...IMAGE_INPUT }, []],
  number: [FIELD, []],
  textarea: [FIELD, []],
  checkbox: [FIELD, []],
  toggle: [FIELD, []],
  radio: [FIELD, []],
  datepicker: [FIELD, []],
  rating: [FIELD, []],
  select: [{ ...FIELD, chips: bool }, []],
  autocomplete: [{ ...FIELD, maxSuggestions: int, optionsOnly: bool }, []],
  file: [{ ...FIELD, accept: str, maxSize: num, minSize: num, maxFiles: int }, []],
  money: [{ ...FIELD, currency: str, locale: str }, []],
  otp: [{ ...FIELD, length: int, numeric: bool, masked: bool }, []],
  phone: [{ ...FIELD, defaultCountry: str, countries: strings }, []],
  meter: [{ ...FIELD, low: num, high: num, optimum: num }, []],
  output: [{ ...FIELD, for: strings, calculation: str }, ["for", "calculation"]],
  captcha: [
    { provider: str, siteKey: str, theme: { enum: ["light", "dark", "auto"] }, language: str, action: str },
    ["provider", "siteKey"],
  ],
  "value-control": [{ control: str }, ["control"]],
  // arrays, groups, containers
  array: [ARRAY, ["fields"]],
  "checkbox-group": [ARRAY, ["fields"]],
  group: [{ fields: ref("elements") }, ["fields"]],
  "date-range": [{ fields: ref("elements") }, []],
  wrapper: [{ fields: ref("elements") }, ["fields"]],
  fieldset: [{ fields: ref("elements") }, ["fields"]],
  details: [{ fields: ref("elements") }, ["fields"]],
  "form-row": [{ fields: ref("elements"), gap: str, position: { enum: ["start", "end", "space-between"] } }, ["fields"]],
  "form-actions": [{ fields: ref("elements"), gap: str, position: str }, ["fields"]],
  "form-grid": [{ fields: ref("elements"), columns: str, rows: str, gap: str, alignControls: bool }, ["fields"]],
  dialog: [{ fields: ref("elements"), closeBtn: bool, width: str, height: str }, ["fields"]],
  "error-summary": [{ title: str }, []],
  // decorative
  caption: [{}, []],
  divider: [{}, []],
  spacer: [{}, []],
  title: [{ level: { enum: [1, 2, 3, 4, 5, 6] } }, []],
  list: [{ options: { type: "array", items: anyOf(str, ref("listItem"), ref("listGroup")) }, subtitle: str }, []],
  link: [{ href: str, target: { enum: ["_blank", "_self"] }, rel: str }, ["href"]],
  "form-image": [{ src: str, alt: str, width: str, height: str }, ["src"]],
  iframe: [{ src: str, width: str, height: str, title: str }, []],
  // buttons
  button: [
    {
      type: { enum: ["submit", "reset", "button"] }, formaction: str, formmethod: str,
      command: { enum: ["show-modal", "close", "request-close"] }, commandfor: str,
    },
    ["type"],
  ],
};

const triggerBase = {
  on: anyOf({ enum: EVENTS }, str, { type: "array", items: anyOf({ enum: EVENTS }, str) }),
  target: anyOf(str, strings),
  source: anyOf(str, strings),
  condition: ref("condition"),
  id: str, priority: num, debounce: num, once: bool,
};

const triggerVariant = (action, extra, required = []) =>
  closed({ ...triggerBase, do: { const: action }, ...extra }, ["on", "do", ...required]);

const STATE = {
  value: ref("value"), label: str, placeholder: str, description: str, hint: str,
  patternMessage: str, hidden: bool, disabled: bool, required: bool, readonly: bool,
  checked: bool, options: { type: "array", items: ref("option") }, min: num, max: num,
  step: num, minLength: int, maxLength: int,
};

export function buildStrictSchema() {
  const elementDefs = Object.fromEntries(
    Object.entries(COMPONENTS).map(([component, [extra, required]]) => [
      `element:${component}`,
      closed({ component: { const: component }, ...BASE, ...extra }, ["component", ...required]),
    ]),
  );

  return {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    $id: "https://preforms.dev/schema/form.strict.schema.json",
    title: "Preforms form definition (strict)",
    description:
      "A Preforms form for structured output: closed objects, one definition per built-in component, no functions. Custom components and open maps (data, style, meta) are not in it; use form.schema.json for those.",
    ...closed(
      {
        id: str, title: str, action: str,
        method: { enum: ["get", "post", "patch", "delete", "dialog"] },
        target: str, autocomplete: { enum: ["on", "off"] }, novalidate: bool, readonly: bool, disabled: bool, name: str, rel: str,
        enctype: { enum: ["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"] },
        triggers: { type: "array", items: ref("trigger") },
        fields: ref("elements"),
      },
      ["fields"],
    ),
    $defs: {
      elements: { type: "array", items: ref("element") },
      element: { anyOf: Object.keys(COMPONENTS).map((c) => ref(`element:${c}`)) },
      ...elementDefs,
      value: anyOf(
        str, num, bool, { type: "null" }, { type: "array", items: anyOf(str, num) },
        closed({ start: str, end: str }),
      ),
      option: anyOf(
        str,
        num,
        ref("optionObject"),
        closed(
          { label: str, options: { type: "array", items: anyOf(str, num, ref("optionObject")) }, disabled: bool },
          ["label", "options"],
        ),
      ),
      optionObject: closed(
        { value: anyOf(str, num, bool), label: str, description: str, selected: bool },
        ["value", "label"],
      ),
      listItem: closed({ label: str, value: str, icon: str, prominent: bool }, ["label"]),
      // `component`, `kind`, `id` and `className` are what a nested `List` writes to JSON.
      listGroup: closed(
        {
          component: { const: "list" }, kind: { const: "decorative" }, id: str, className: str,
          label: str, options: { type: "array", items: anyOf(str, ref("listItem")) },
        },
        ["options"],
      ),
      aria: closed(Object.fromEntries(ARIA.map((name) => [name, str]))),
      pattern: closed({ rule: str, message: str }, ["rule", "message"]),
      icon: closed(
        {
          side: { enum: ["left", "right"] }, name: str,
          slot: { enum: ["control", "label", "title", "hint", "description"] },
          title: str, expressions: strings, action: str, order: num, visible: str, emit: str,
          command: { enum: ["show-modal", "close", "request-close"] }, commandfor: str,
        },
        ["side", "name"],
      ),
      aggregate: closed(
        {
          action: { enum: ["sum", "count", "avg", "product", "unique"] },
          field: anyOf(str, strings), value: num,
          operator: { enum: ["eq", "gt", "gte", "lt", "lte"] }, message: str,
        },
        ["action", "field"],
      ),
      condition: anyOf(
        str, num, bool,
        closed(
          {
            field: str, operator: { enum: OPERATORS },
            value: anyOf(str, num, bool, { type: "array", items: anyOf(str, num) }),
          },
          ["operator"],
        ),
        closed({ when: str }, ["when"]),
      ),
      trigger: {
        anyOf: [
          triggerVariant("update", { state: closed(STATE), else: closed(STATE) }, ["state"]),
          triggerVariant("toggle", { toggle: { type: "array", items: { enum: TOGGLES } } }, ["toggle"]),
          triggerVariant(
            "validate",
            {
              validation: closed(
                { compareTo: str, operator: { enum: OPERATORS }, message: str, errorKey: str },
                ["compareTo", "operator"],
              ),
            },
            ["validation"],
          ),
          triggerVariant(
            "fetch",
            {
              fetchUrl: str, mode: { enum: ["patch", "replace", "merge", "values"] },
              // `select` is a path (a plain list) or a map of option fields to paths in each item. A closed
              // object cannot hold arbitrary names, so the map lists the option fields.
              projection: closed({
                target: str,
                select: anyOf(str, closed({ value: str, label: str, disabled: str })),
                source: str,
              }, ["target", "select"]),
            },
            ["fetchUrl"],
          ),
          triggerVariant("validateAsync", { fetchUrl: str }, ["fetchUrl"]),
          triggerVariant(
            "load",
            {
              protocol: { enum: ["http", "graphql", "websocket", "storage", "memory"] },
              url: str, key: str, query: str, event: str,
              mode: { enum: ["patch", "replace", "merge", "values"] },
            },
            ["protocol"],
          ),
          triggerVariant("submit", { skipValidation: bool }),
          triggerVariant("reset", {}),
          triggerVariant("openDialog", {}, ["target"]),
          triggerVariant("closeDialog", {}, ["target"]),
          triggerVariant("emit", {}),
        ],
      },
    },
  };
}

const nameOf = (key) => key.replace(/(^|[:-])(\w)/g, (_, __, c) => c.toUpperCase()) + "Json";

/** The TypeScript type a schema in this subset describes. */
function typeOf(node, indent = "") {
  if (node.$ref) return nameOf(node.$ref.replace("#/$defs/", ""));
  if ("const" in node) return JSON.stringify(node.const);
  if (node.enum) return node.enum.map((v) => JSON.stringify(v)).join(" | ");
  if (node.anyOf) return node.anyOf.map((n) => typeOf(n, indent)).join(" | ");
  switch (node.type) {
    case "string": return "string";
    case "number":
    case "integer": return "number";
    case "boolean": return "boolean";
    case "null": return "null";
    case "array": return `Array<${typeOf(node.items, indent)}>`;
    case "object": {
      const required = new Set(node.required ?? []);
      const inner = indent + "  ";
      const lines = Object.entries(node.properties ?? {}).map(([k, v]) => {
        const key = /^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k);
        return `${inner}${key}${required.has(k) ? "" : "?"}: ${typeOf(v, inner)};`;
      });
      return lines.length ? `{\n${lines.join("\n")}\n${indent}}` : "Record<string, never>";
    }
    default:
      throw new Error(`typeOf: unsupported schema ${JSON.stringify(node)}`);
  }
}

/** The source of `src/json-schema/form-json-schema.ts`: the constant and the types, from one schema. */
export function buildStrictModule(schema = buildStrictSchema()) {
  const { $defs, $schema, $id, title, description, ...root } = schema;
  void [$schema, $id, title, description];
  const defs = Object.entries($defs).map(([key, node]) => `type ${nameOf(key)} = ${typeOf(node)};`);
  return [
    "// Generated by scripts/build-strict-schema.mjs (`pnpm build:schema`). Do not edit.",
    "",
    "/** The strict form schema, for a structured-output call. Same content as `form.strict.schema.json`. */",
    `export const FORM_JSON_SCHEMA: Record<string, unknown> = ${JSON.stringify(schema, null, 2)};`,
    "",
    "/** A form as the strict schema describes it: what a model returns. Run it through `normalizeForm` before rendering. */",
    `export type Form = ${typeOf(root)};`,
    "",
    "/** One element of a {@link Form}. */",
    "export type FormElementJson = ElementJson;",
    "",
    "/** One trigger of a {@link Form}. */",
    "export type FormTriggerJson = TriggerJson;",
    "",
    ...defs,
    "",
  ].join("\n");
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const out = fileURLToPath(new URL("../schema/form.strict.schema.json", import.meta.url));
  writeFileSync(out, JSON.stringify(buildStrictSchema(), null, 2) + "\n");
  const mod = fileURLToPath(new URL("../src/json-schema/form-json-schema.ts", import.meta.url));
  mkdirSync(dirname(mod), { recursive: true });
  writeFileSync(mod, buildStrictModule());
  console.log("wrote", out, "and", mod);
}
