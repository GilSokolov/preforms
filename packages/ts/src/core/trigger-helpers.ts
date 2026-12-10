import {
  FetchTrigger,
  OneOrMany,
  TriggerAction,
  TriggerEvent,
  UpdateTrigger,
} from "./interfaces/triggers";

/**
 * A trigger that fills a select's, radio's or autocomplete's `options` from a URL. It returns
 * a plain object, so spread it to add `debounce`, `condition` or any other setting.
 *
 * It runs on `init`, or on `change` when `source` names another field. `from` is the path of
 * the list inside the response; leave it out when the response is the list.
 *
 * @example
 * ```ts
 * import { fetchOptions } from "@preforms/ts";
 * import { Select } from "@preforms/ts/fields";
 *
 * new Select({
 *   key: "city",
 *   options: [],
 *   triggers: [
 *     fetchOptions("/api/cities/$value", { source: "country", value: "id", label: "name" }),
 *   ],
 * });
 * ```
 */
export function fetchOptions(
  url: string,
  options: {
    value: string;
    label: string;
    from?: string;
    source?: OneOrMany<string>;
    on?: OneOrMany<TriggerEvent>;
  },
): FetchTrigger {
  const { value, label, from, source, on } = options;

  return {
    on: on ?? (source ? "change" : "init"),
    ...(source && { source }),
    do: TriggerAction.FETCH,
    fetchUrl: url,
    mode: "patch",
    projection: { target: "options", select: { value, label }, ...(from && { source: from }) },
  };
}

/**
 * A trigger that hides its field while an expression over the form's values passes, and shows
 * it otherwise. It is checked when a `source` field fires `on`, so name every field the
 * expression reads.
 *
 * @example
 * ```ts
 * import { hideWhen } from "@preforms/ts";
 * import { TextField } from "@preforms/ts/fields";
 *
 * new TextField({ key: "state", triggers: [hideWhen("country !== 'US'", "country")] });
 * ```
 */
export function hideWhen(
  when: string,
  source: OneOrMany<string>,
  on: OneOrMany<TriggerEvent> = "change",
): UpdateTrigger {
  return {
    on,
    source,
    do: TriggerAction.UPDATE,
    condition: { when },
    state: { hidden: true },
    else: { hidden: false },
  };
}
