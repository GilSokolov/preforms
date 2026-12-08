import { BUILT_IN_COMPONENTS } from "@preforms/ts";
import { FetchPolicyOptions, isFetchAllowed } from "./fetch-policy";

/**
 * The policy an untrusted form gets when the app set none: no host, and no relative URL
 * either, so the app has to allow what an untrusted form may reach.
 */
export const UNTRUSTED_FETCH_POLICY: FetchPolicyOptions = { allowedHosts: [], allowRelative: false };

/** The setting that holds the URL a field loads, by component. */
const URL_SETTING: Readonly<Record<string, string>> = {
  "form-image": "src",
  link: "href",
  iframe: "src",
};

const BUILT_IN = new Set(BUILT_IN_COMPONENTS);

type Item = Record<string, unknown> & { component?: string; fields?: unknown };

/**
 * Drops what an untrusted form must not render, and says why for each (`report`): a field
 * whose `component` is not built in (a custom or lazy component runs the app's own code),
 * and an `iframe`, `form-image` or `link` whose URL the fetch `policy` does not allow.
 * Returns new containers; the given fields are not changed.
 */
export function restrictUntrusted<T>(
  fields: readonly T[],
  policy: FetchPolicyOptions,
  report: (message: string) => void,
): T[] {
  const out: T[] = [];
  for (const field of fields) {
    const item = field as unknown as Item;
    const component = typeof item?.component === "string" ? item.component : undefined;
    const label = String(item?.["key"] ?? item?.["id"] ?? component ?? "?");

    if (component !== undefined && !BUILT_IN.has(component)) {
      report(`Preforms removed "${label}" from an untrusted form: "${component}" is not a built-in component.`);
      continue;
    }
    const setting = component ? URL_SETTING[component] : undefined;
    const url = setting ? item[setting] : undefined;
    if (setting && typeof url === "string" && url !== "" && !isFetchAllowed(url, policy)) {
      report(`Preforms removed "${label}" from an untrusted form: its ${setting} "${url}" is not in the fetch policy's allowedHosts.`);
      continue;
    }
    if (Array.isArray(item?.fields)) {
      const inner = restrictUntrusted(item.fields, policy, report);
      const copy = Object.assign(Object.create(Object.getPrototypeOf(item)), item, { fields: inner });
      out.push(copy as T);
    } else {
      out.push(field);
    }
  }
  return out;
}

/** What an untrusted form may cost to render. */
export const UNTRUSTED_LIMITS = { maxFields: 500, maxDepth: 12, maxRows: 100 } as const;

function measure(fields: readonly unknown[], depth: number, acc: { count: number; depth: number }): void {
  acc.depth = Math.max(acc.depth, depth);
  for (const field of fields) {
    acc.count++;
    const inner = (field as Item | null)?.fields;
    if (Array.isArray(inner)) measure(inner, depth + 1, acc);
  }
}

/** Caps an array field's rows at `maxRows`, on a copy. */
function capRows<T>(fields: readonly T[], maxRows: number): T[] {
  return fields.map((field) => {
    const item = field as unknown as Item;
    const inner = Array.isArray(item?.fields) ? capRows(item.fields, maxRows) : undefined;
    const isArray = item?.component === "array";
    const max = typeof item?.["maxItems"] === "number" ? (item["maxItems"] as number) : Infinity;
    if (!inner && !(isArray && max > maxRows)) return field;
    const copy = Object.assign(Object.create(Object.getPrototypeOf(item)), item);
    if (inner) copy.fields = inner;
    if (isArray && max > maxRows) copy.maxItems = maxRows;
    return copy as T;
  });
}

/**
 * Bounds the render cost of an untrusted form. A form with more than `maxFields` fields or
 * nested deeper than `maxDepth` is rejected (an empty list is returned and `report` says
 * why); an `array` field may not hold more than `maxRows` rows. Returns new containers.
 */
export function limitUntrusted<T>(
  fields: readonly T[],
  report: (message: string) => void,
  limits: { maxFields: number; maxDepth: number; maxRows: number } = UNTRUSTED_LIMITS,
): T[] {
  const acc = { count: 0, depth: 0 };
  measure(fields, 1, acc);
  if (acc.count > limits.maxFields) {
    report(`Preforms rejected an untrusted form: it has ${acc.count} fields and the limit is ${limits.maxFields}.`);
    return [];
  }
  if (acc.depth > limits.maxDepth) {
    report(`Preforms rejected an untrusted form: it is nested ${acc.depth} levels deep and the limit is ${limits.maxDepth}.`);
    return [];
  }
  return capRows(fields, limits.maxRows);
}
