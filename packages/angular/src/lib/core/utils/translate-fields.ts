import type { FormElement } from "@preforms/ts";

/** What a translation function is told about the text it is asked for. */
export interface FormTranslationContext {
  /** The form's `schema.id`, when it has one. */
  scope?: string;
  /** The field the text belongs to. */
  field: FormElement;
  /** The property: `label`, `placeholder`, `hint`, `patternMessage`, `description`, `title`, `value` or `option`. */
  prop: string;
}

/**
 * Looks up one text. `key` is `<field key>.<property>` (`email.label`, `country.option.de`),
 * `fallback` is the text in the definition. Return `undefined` or `null` to keep the fallback.
 */
export type FormTranslate = (
  key: string,
  fallback: string,
  context: FormTranslationContext,
) => string | null | undefined;

type Bag = Record<string, unknown>;

const TEXT_PROPS = ["label", "placeholder", "description", "hint", "patternMessage", "title", "subtitle"] as const;

/** Each translated copy remembers the object it came from, so a language change can redo it. */
const sources = new WeakMap<object, object>();

function copy<T extends object>(obj: T): T {
  const clone = Object.assign(Object.create(Object.getPrototypeOf(obj)), obj) as T;
  sources.set(clone, obj);
  return clone;
}

function text(
  fn: FormTranslate,
  scope: string | undefined,
  field: FormElement,
  prop: string,
  keyPart: string,
  fallback: unknown,
): unknown {
  if (typeof fallback !== "string" || !fallback) return fallback;
  const id = field.key ?? field.id;
  return fn(`${id}.${keyPart}`, fallback, { scope, field, prop }) ?? fallback;
}

/** Sets the translated texts on `target` from `source`'s original texts. */
function apply(
  target: Bag,
  source: Bag,
  fn: FormTranslate,
  scope: string | undefined,
  field: FormElement,
): void {
  for (const prop of TEXT_PROPS) {
    if (prop in source) target[prop] = text(fn, scope, field, prop, prop, source[prop]);
  }
  if (field.kind === "decorative" && "value" in source) {
    target["value"] = text(fn, scope, field, "value", "value", source["value"]);
  }
  const options = source["options"];
  if (field.component === "list" && Array.isArray(options) && Array.isArray(target["options"])) {
    applyList(target["options"], options, fn, scope, field);
  } else if (Array.isArray(options) && Array.isArray(target["options"])) {
    options.forEach((opt, i) => {
      const out = (target["options"] as unknown[])[i];
      if (typeof opt === "string") {
        (target["options"] as unknown[])[i] = text(fn, scope, field, "option", `option.${opt}`, opt);
      } else if (opt && typeof opt === "object" && out && typeof out === "object") {
        const o = opt as Bag;
        const label = text(fn, scope, field, "option", `option.${String(o["value"] ?? o["label"])}`, o["label"]);
        (out as Bag)["label"] = label;
        if (Array.isArray(o["options"]) && Array.isArray((out as Bag)["options"])) {
          (o["options"] as Bag[]).forEach((inner, j) => {
            ((out as Bag)["options"] as Bag[])[j]["label"] = text(
              fn, scope, field, "option", `option.${String(inner["value"] ?? inner["label"])}`, inner["label"],
            );
          });
        }
      }
    });
  }
}

/** A list's rows are known by their label; their values are data and stay as they are. */
function applyList(
  target: unknown[],
  source: unknown[],
  fn: FormTranslate,
  scope: string | undefined,
  field: FormElement,
): void {
  const option = (value: unknown) => text(fn, scope, field, "option", `option.${String(value)}`, value);
  source.forEach((entry, i) => {
    if (!entry || typeof entry !== "object") {
      target[i] = option(entry);
      return;
    }
    const row = entry as Bag;
    const out = target[i] as Bag;
    if (row["label"]) out["label"] = option(row["label"]);
    if (Array.isArray(row["options"])) {
      applyList(out["options"] as unknown[], row["options"], fn, scope, field);
    }
  });
}

function build(
  field: FormElement,
  fn: FormTranslate,
  scope: string | undefined,
): FormElement {
  const clone = copy(field) as unknown as Bag;
  const src = field as unknown as Bag;
  if (Array.isArray(src["options"])) {
    clone["options"] = (src["options"] as unknown[]).map((o) => {
      if (!o || typeof o !== "object") return o;
      const c = copy(o as object) as Bag;
      if (Array.isArray(c["options"])) {
        c["options"] = (c["options"] as unknown[]).map((i) => (i && typeof i === "object" ? copy(i) : i));
      }
      return c;
    });
  }
  if (Array.isArray(src["fields"])) {
    clone["fields"] = (src["fields"] as FormElement[]).map((f) => build(f, fn, scope));
  }
  apply(clone, src, fn, scope, field);
  return clone as unknown as FormElement;
}

/** Copies of `fields` with their texts translated. The originals are not touched. */
export function translateFields(
  fields: FormElement[],
  fn: FormTranslate,
  scope?: string,
): FormElement[] {
  return fields.map((f) => build(f, fn, scope));
}

/** Translates the texts of already translated copies again, in place (a language change). */
export function retranslateFields(
  fields: FormElement[],
  fn: FormTranslate,
  scope?: string,
): void {
  for (const field of fields) {
    const source = sources.get(field);
    if (!source) continue;
    apply(field as unknown as Bag, source as Bag, fn, scope, field);
    const nested = (field as unknown as Bag)["fields"];
    if (Array.isArray(nested)) retranslateFields(nested as FormElement[], fn, scope);
  }
}
