import { canonicalComponent } from "../core/component-aliases";
import { canonicalAction } from "../core/trigger-aliases";
/**
 * Static checks for a form definition, class-built or parsed from JSON.
 *
 * The renderer fails quietly on several mistakes: a trigger that targets an id no field
 * has does nothing, an unknown `{name}` in a URL is sent as written, and a field with no
 * `id` cannot be reached by a trigger. {@link validateForm} finds them before the form is
 * rendered, with a path, a message and a fix, so a server, a test or a model's repair loop
 * can act on them.
 */

export type FormIssueSeverity = "error" | "warning";

export type FormIssueCode =
  | "unknown-component"
  | "missing-id"
  | "duplicate-id"
  | "duplicate-key"
  | "unknown-trigger-target"
  | "unknown-trigger-source"
  | "unknown-placeholder"
  | "fetch-target-ignored"
  | "empty-options"
  | "unknown-condition-field"
  | "function-value";

export interface FormIssue {
  /** Where the problem is, such as `fields[2].triggers[0].target`. */
  path: string;
  code: FormIssueCode;
  /** An `error` breaks the form; a `warning` is probably wrong but can be intended. */
  severity: FormIssueSeverity;
  message: string;
  /** What to change. */
  fix: string;
}

export interface ValidateFormOptions {
  /**
   * Component names your app registers on top of the built-in ones (custom or lazy
   * fields), so they are not reported as unknown.
   */
  components?: readonly string[];
  /**
   * Check the form as one that must be plain JSON, such as one a server sends or a model
   * writes: a function anywhere in it (a `condition` function, a callback) is an error,
   * since it cannot be stored or sent. Leave it off for a form built in code.
   */
  json?: boolean;
}

/**
 * Component names the shipped renderers (and the captcha and value-control entries) draw.
 *
 * @example
 * ```ts
 * import { BUILT_IN_COMPONENTS } from "@preforms/ts";
 *
 * const known = BUILT_IN_COMPONENTS.includes("input"); // true
 * ```
 */
export const BUILT_IN_COMPONENTS: readonly string[] = [
  "array",
  "autocomplete",
  "button",
  "captcha",
  "checkbox",
  "checkbox-group",
  "date-range",
  "datepicker",
  "details",
  "dialog",
  "error-summary",
  "fieldset",
  "phone",
  "money",
  "rating",
  "otp",
  "file",
  "form-actions",
  "caption",
  "divider",
  "form-grid",
  "form-image",
  "link",
  "list",
  "form-row",
  "spacer",
  "title",
  "group",
  "iframe",
  "input",
  "number",
  "output",
  "radio",
  "select",
  "textarea",
  "toggle",
  "value-control",
  "wrapper",
];

type Node = Record<string, unknown>;

const isNode = (v: unknown): v is Node => typeof v === "object" && v !== null && !Array.isArray(v);
const isText = (v: unknown): v is string => typeof v === "string" && v.length > 0;

/** Components whose children are a template for each row, or an object of their own. */
const ROW_COMPONENTS = new Set(["array", "checkbox-group"]);
const OBJECT_COMPONENTS = new Set(["group"]);
const CHOICE_COMPONENTS = new Set(["select", "radio", "checkbox-group"]);
/** Triggers whose result lands on the field that owns the trigger, whatever `target` says. */
const OWN_FIELD_ACTIONS = new Set(["fetch", "validateAsync", "load"]);

const toList = (v: unknown): string[] =>
  (Array.isArray(v) ? v : [v]).filter((x): x is string => typeof x === "string");

/** `price[$index]` and `items.0.name` both refer to the field whose id starts the path. */
const baseOf = (ref: string) => ref.split(/[[.]/)[0] ?? ref;

interface Scope {
  ids: Map<string, string>;
  keys: Map<string, string>;
  radios: Set<string>;
}

const newScope = (): Scope => ({ ids: new Map(), keys: new Map(), radios: new Set() });

/** Reports every function value in a form, with the path of the first level it sits at. */
function findFunctions(value: unknown, path: string, issues: FormIssue[], seen: WeakSet<object>): void {
  if (typeof value === "function") {
    issues.push({
      path: path || "(form)",
      code: "function-value",
      severity: "error",
      message: "A function cannot be written as JSON, so it is lost when the form is stored or sent.",
      fix: "Use a JSON form of it: a `condition` of `{ field, operator, value }`, or a `calculation` string such as `\"a * b\"`, instead of a function.",
    });
    return;
  }
  if (typeof value !== "object" || value === null || seen.has(value)) return;
  seen.add(value);
  if (Array.isArray(value)) value.forEach((item, i) => findFunctions(item, `${path}[${i}]`, issues, seen));
  else for (const [k, v] of Object.entries(value)) findFunctions(v, path ? `${path}.${k}` : k, issues, seen);
}

/**
 * Checks a form and returns the problems it finds, an empty array when there are none.
 *
 * Accepts the field list or an object with `fields`, as built from classes or parsed from
 * JSON. It reads the definition only; nothing is rendered or fetched.
 *
 * @example
 * const issues = validateForm({ fields: [
 *   { component: "input", key: "email", id: "email",
 *     triggers: [{ on: "change", do: "toggle", target: "nope", toggle: ["hidden"] }] },
 * ] });
 * // [{ path: "fields[0].triggers[0].target", code: "unknown-trigger-target", ... }]
 */
export function validateForm(form: unknown, options: ValidateFormOptions = {}): FormIssue[] {
  const issues: FormIssue[] = [];
  const fields = Array.isArray(form) ? form : isNode(form) ? form["fields"] : undefined;
  if (!Array.isArray(fields)) return issues;

  if (options.json) findFunctions(form, Array.isArray(form) ? "fields" : "", issues, new WeakSet());

  const known = new Set([...BUILT_IN_COMPONENTS, ...(options.components ?? [])]);
  const idsAnywhere = new Set<string>();
  const rootKeys = new Set<string>();
  const nodes: { node: Node; path: string }[] = [];
  const rootScope = newScope();

  const add = (issue: FormIssue) => issues.push(issue);

  // Pass 1: structure. Ids are unique per scope (the form, and each array's row template),
  // keys per value object (the form, each group, each array's row).
  const walk = (list: unknown[], base: string, ids: Scope, keys: Scope) => {
    list.forEach((item, i) => {
      if (!isNode(item)) return;
      const path = `${base}[${i}]`;
      nodes.push({ node: item, path });

      const component = item["component"];
      if (!isText(component)) {
        add({
          path: `${path}.component`,
          code: "unknown-component",
          severity: "error",
          message: "The field has no `component`, so no renderer can draw it.",
          fix: 'Set `component` to a field type such as "input" or "select".',
        });
      } else if (!known.has(canonicalComponent(component))) {
        add({
          path: `${path}.component`,
          code: "unknown-component",
          severity: "error",
          message: `No built-in renderer draws "${component}".`,
          fix: `Use a built-in component, or register "${component}" and pass it in the \`components\` option.`,
        });
      }

      const kind = item["kind"];
      const hasKey = isText(item["key"]);
      const isControl = hasKey && kind !== "button" && kind !== "decorative" && component !== "button";

      if (isText(item["id"])) {
        idsAnywhere.add(item["id"]);
        const first = ids.ids.get(item["id"]);
        if (first !== undefined) {
          add({
            path: `${path}.id`,
            code: "duplicate-id",
            severity: "error",
            message: `The id "${item["id"]}" is already used at ${first}.`,
            fix: "Give each field its own id: triggers, errors and the error summary find fields by id.",
          });
        } else ids.ids.set(item["id"], `${path}.id`);
      } else if (hasKey) {
        add({
          path: `${path}.id`,
          code: "missing-id",
          severity: "error",
          message: `The field "${item["key"]}" has no id. Triggers, setErrors and the error summary look fields up by id.`,
          fix: `Add \`id: "${item["key"]}"\` (class-built fields get one from their key).`,
        });
      }

      if (isControl) {
        const key = item["key"] as string;
        const first = keys.keys.get(key);
        // Radio inputs of one group share a key on purpose, as they share an HTML name.
        const sharesRadioKey = item["type"] === "radio" && keys.radios.has(key);
        if (item["type"] === "radio") keys.radios.add(key);
        if (first !== undefined && !sharesRadioKey) {
          add({
            path: `${path}.key`,
            code: "duplicate-key",
            severity: "error",
            message: `The key "${key}" is already used at ${first}, so one value overwrites the other.`,
            fix: "Give each field a key that is unique where it sits (in the form, a group or an array row).",
          });
        } else if (first === undefined) keys.keys.set(key, `${path}.key`);
        if (keys === rootScope) rootKeys.add(key);
      }

      const children = item["fields"];
      if (Array.isArray(children)) {
        const isRow = typeof component === "string" && ROW_COMPONENTS.has(component);
        const isObject = typeof component === "string" && OBJECT_COMPONENTS.has(component);
        walk(
          children,
          `${path}.fields`,
          isRow ? newScope() : ids,
          isRow || isObject ? newScope() : keys,
        );
      }
    });
  };

  walk(fields, "fields", rootScope, rootScope);

  const resolves = (ref: string) => ref.includes("$value") || idsAnywhere.has(ref) || idsAnywhere.has(baseOf(ref));

  // Pass 2: what each field says about the others.
  for (const { node, path } of nodes) {
    const component = node["component"];
    const triggers = node["triggers"];
    if (Array.isArray(triggers)) {
      triggers.forEach((trigger, k) => {
        if (!isNode(trigger)) return;
        const at = `${path}.triggers[${k}]`;
        const action = trigger["do"];

        for (const source of toList(trigger["source"])) {
          if (!resolves(source)) {
            add({
              path: `${at}.source`,
              code: "unknown-trigger-source",
              severity: "error",
              message: `No field has the id "${source}", so this trigger never fires.`,
              fix: "Set `source` to the id of the field whose events it should hear.",
            });
          }
        }

        if (trigger["target"] !== undefined) {
          if (typeof action === "string" && OWN_FIELD_ACTIONS.has(canonicalAction(action))) {
            add({
              path: `${at}.target`,
              code: "fetch-target-ignored",
              severity: "warning",
              message: `A "${action}" trigger changes the field that owns it and ignores \`target\`.`,
              fix: "Put the trigger on the field that receives the data and use `source` to name the field it listens to.",
            });
          } else {
            for (const target of toList(trigger["target"])) {
              if (!resolves(target)) {
                add({
                  path: `${at}.target`,
                  code: "unknown-trigger-target",
                  severity: "error",
                  message: `No field has the id "${target}", so this trigger changes nothing.`,
                  fix: "Set `target` to the id of an existing field.",
                });
              }
            }
          }
        }

        const condition = trigger["condition"];
        if (isNode(condition) && typeof condition["field"] === "string" && condition["field"]) {
          const field = condition["field"];
          if (!rootKeys.has(baseOf(field))) {
            add({
              path: `${at}.condition.field`,
              code: "unknown-condition-field",
              severity: "error",
              message: `No field has the key "${field}", so the condition tests nothing and the trigger never fires.`,
              fix: "Set `field` to the key of a field in the form (a dotted path such as `address.country` for one inside a group).",
            });
          }
        }

        for (const prop of ["fetchUrl", "url"] as const) {
          const url = trigger[prop];
          if (typeof url !== "string") continue;
          for (const match of url.matchAll(/\{([\w.]+)\}/g)) {
            const root = match[1]!.split(".")[0]!;
            if (!rootKeys.has(root)) {
              add({
                path: `${at}.${prop}`,
                code: "unknown-placeholder",
                severity: "error",
                message: `The placeholder {${match[1]}} matches no field key, so it is sent as written.`,
                fix: "Use the key of a field in the form, or `$value` for the value that changed.",
              });
            }
          }
        }
      });
    }

    if (typeof component === "string" && CHOICE_COMPONENTS.has(component)) {
      const options = node["options"];
      const members = component === "checkbox-group" ? node["fields"] : undefined;
      const empty =
        (!Array.isArray(options) || options.length === 0) && (!Array.isArray(members) || members.length === 0);
      const fills =
        Array.isArray(triggers) &&
        triggers.some((t) => isNode(t) && (t["do"] === "fetch" || t["do"] === "load"));
      if (empty && !fills) {
        add({
          path: `${path}.options`,
          code: "empty-options",
          severity: "warning",
          message: `The ${component} has no options and no fetch or load trigger fills them.`,
          fix: "Add `options`, or a `fetch` trigger on this field whose projection sets `options`.",
        });
      }
      if (Array.isArray(options)) {
        options.forEach((option, o) => {
          if (isNode(option) && Array.isArray(option["options"]) && option["options"].length === 0) {
            add({
              path: `${path}.options[${o}].options`,
              code: "empty-options",
              severity: "warning",
              message: "This option group has no options.",
              fix: "Add options to the group or remove it.",
            });
          }
        });
      }
    }
  }

  return issues;
}
