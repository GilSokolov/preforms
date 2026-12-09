import type { FormElement } from "../core";

/**
 * @example
 * ```ts
 * import { resolveFieldId, TextField } from "@preforms/ts";
 *
 * resolveFieldId(new TextField({ key: "email", id: "email" })); // "email"
 * ```
 */
export function resolveFieldId({ component, id }: FormElement): string {
  if (id) return id;

  // Final guaranteed-unique fallback
  return `${component}-${crypto.randomUUID()}`;
}
