import { FieldArray, FieldGroup, FormElement } from "../core";
import { Checkbox, InputField, NumberField, Select } from "../fields";

/** The parts of a JSON Schema this reads. Anything else in a schema is ignored. */
export interface JsonSchemaNode {
  type?: string | string[];
  title?: string;
  description?: string;
  default?: unknown;
  readOnly?: boolean;
  writeOnly?: boolean;
  enum?: unknown[];
  const?: unknown;
  format?: string;
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  minimum?: number;
  maximum?: number;
  multipleOf?: number;
  minItems?: number;
  maxItems?: number;
  required?: string[];
  properties?: Record<string, JsonSchemaNode>;
  items?: JsonSchemaNode;
  oneOf?: JsonSchemaNode[];
  [keyword: string]: unknown;
}

export interface FromJsonSchemaOptions {
  /**
   * Settings to add to, or replace on, a generated field, keyed by the property's dotted
   * path (`email`, `address.city`; an array's item properties sit directly under the
   * array's path, as `lines.qty`). Use it for what a schema cannot say, such as a
   * cross-field `validate` trigger, a label, a hint or a placeholder.
   */
  fields?: Record<string, Record<string, unknown>>;
}

export interface FromJsonSchemaResult {
  /** One element per property of the root object, in the schema's order. */
  fields: FormElement[];
  /** What was skipped or ignored, each with the JSON pointer of the schema node. */
  warnings: string[];
}

/** Keywords this does not support: the property is skipped, not guessed at. */
const UNSUPPORTED = ["$ref", "allOf", "anyOf", "not", "if", "then", "else", "patternProperties"];
/** Keywords that are understood but have no field setting here: noted, and the field is kept. */
const IGNORED_LIMITS = ["exclusiveMinimum", "exclusiveMaximum", "uniqueItems", "minProperties", "maxProperties"];

const INPUT_TYPES: Record<string, string> = {
  email: "email",
  uri: "url",
  url: "url",
  date: "date",
  "date-time": "datetime-local",
  time: "time",
  password: "password",
};

type Options = { value: unknown; label?: string }[];

/** The values of an `enum`, or of a `oneOf` made only of `const`s (their `title`s are the labels). */
function choices(node: JsonSchemaNode): Options | undefined {
  if (Array.isArray(node.enum)) return node.enum.map((value) => ({ value }));
  if (node.oneOf?.length && node.oneOf.every((o) => "const" in o)) {
    return node.oneOf.map((o) => ({ value: o.const, label: o.title }));
  }
  return undefined;
}

function toOptions(list: Options) {
  return list.map((o) => (o.label ? { value: o.value, label: o.label } : o.value)) as never;
}

/**
 * Builds form fields from a basic JSON Schema, so a backend that already describes its
 * payload with one can get a form from the same source.
 *
 * Supported: `string` (with `format`, `minLength`, `maxLength`, `pattern`), `number` and
 * `integer` (`minimum`, `maximum`, `multipleOf`), `boolean`, `enum` and `oneOf` of
 * `const`, arrays of enum values (a multiple select), nested objects (groups), arrays of
 * objects (field arrays), `required`, `title`, `description`, `default` and `readOnly`.
 * Anything else, such as `$ref`, `allOf` and `anyOf`, is skipped and reported in
 * `warnings`.
 *
 * @example
 * const schema = {
 *   type: "object",
 *   required: ["email"],
 *   properties: { email: { type: "string", format: "email" } },
 * };
 * const { fields, warnings } = fromJsonSchema(schema);
 */
export function fromJsonSchema(
  schema: JsonSchemaNode,
  options: FromJsonSchemaOptions = {},
): FromJsonSchemaResult {
  const warnings: string[] = [];
  const ctx: Ctx = { warnings, overrides: options.fields ?? {}, used: new Set() };
  const fields = fromObject(schema, "#", "", ctx);
  if (!fields) warnings.push("#: the root must be an object with properties; no fields were made.");
  for (const key of Object.keys(ctx.overrides)) {
    if (!ctx.used.has(key)) warnings.push(`options.fields["${key}"] matched no generated field.`);
  }
  return { fields: fields ?? [], warnings };
}

interface Ctx {
  warnings: string[];
  overrides: Record<string, Record<string, unknown>>;
  used: Set<string>;
}

function fromObject(
  node: JsonSchemaNode,
  path: string,
  dotted: string,
  ctx: Ctx,
): FormElement[] | undefined {
  if (!node.properties || (node.type !== undefined && node.type !== "object")) return undefined;
  const required = new Set(node.required ?? []);
  const out: FormElement[] = [];
  for (const [key, child] of Object.entries(node.properties)) {
    const el = fromProperty(key, child, required.has(key), `${path}/properties/${key}`, dotted, ctx);
    if (el) out.push(el);
  }
  return out;
}

function fromProperty(
  key: string,
  node: JsonSchemaNode,
  required: boolean,
  path: string,
  parent: string,
  ctx: Ctx,
): FormElement | undefined {
  const { warnings } = ctx;
  const dotted = parent ? `${parent}.${key}` : key;
  const extra = ctx.overrides[dotted] ?? {};
  const skip = (why: string) => {
    warnings.push(`${path}: ${why}; the property was skipped.`);
    return undefined;
  };

  const used = <T>(el: T): T => {
    ctx.used.add(dotted);
    return el;
  };

  const unsupported = UNSUPPORTED.find((k) => k in node);
  if (unsupported) return skip(`"${unsupported}" is not supported`);
  for (const k of IGNORED_LIMITS) if (k in node) warnings.push(`${path}: "${k}" is ignored.`);

  const base = {
    key,
    ...(node.title !== undefined && { label: node.title }),
    ...(node.description !== undefined && { description: node.description }),
    ...(node.default !== undefined && { value: node.default as never }),
    ...(required && { required: true }),
    ...(node.readOnly && { readonly: true }),
  };

  const list = choices(node);
  if (list) return used(new Select({ ...base, options: toOptions(list), ...extra } as never));

  const types = (Array.isArray(node.type) ? node.type : [node.type]).filter((t) => t !== "null");
  if (types.length !== 1 || !types[0]) {
    return skip(types.length > 1 ? `the types ${types.join(", ")} cannot be one field` : "it has no usable type");
  }

  switch (types[0]) {
    case "string": {
      const input = {
        ...base,
        type: node.writeOnly ? "password" : (INPUT_TYPES[node.format ?? ""] ?? "text"),
        ...(node.minLength !== undefined && { minLength: node.minLength }),
        ...(node.maxLength !== undefined && { maxLength: node.maxLength }),
        ...(node.pattern !== undefined && { pattern: [[node.pattern, "Does not match the required format"]] }),
      };
      return used(new InputField({ ...input, ...extra } as never));
    }
    case "number":
    case "integer":
      return used(new NumberField({
        ...base,
        ...(node.minimum !== undefined && { min: node.minimum }),
        ...(node.maximum !== undefined && { max: node.maximum }),
        ...(node.multipleOf !== undefined
          ? { step: node.multipleOf }
          : types[0] === "integer" && { step: 1 }),
        ...extra,
      } as never));
    case "boolean":
      return used(new Checkbox({ ...base, ...extra } as never));
    case "object": {
      const fields = fromObject(node, path, dotted, ctx);
      if (!fields) return skip("an object needs properties");
      return used(new FieldGroup({ ...base, fields, ...extra } as never));
    }
    case "array": {
      const items = node.items;
      if (!items) return skip("an array needs items");
      const itemChoices = choices(items);
      if (itemChoices) {
        return used(new Select({ ...base, multiple: true, options: toOptions(itemChoices), ...extra } as never));
      }
      const fields = fromObject(items, `${path}/items`, dotted, ctx);
      if (!fields) return skip("only arrays of objects or of enum values are supported");
      return used(new FieldArray({
        ...base,
        fields,
        ...(node.minItems !== undefined && { minItems: node.minItems }),
        ...(node.maxItems !== undefined && { maxItems: node.maxItems }),
        ...extra,
      } as never));
    }
    default:
      return skip(`the type "${types[0]}" has no field`);
  }
}
