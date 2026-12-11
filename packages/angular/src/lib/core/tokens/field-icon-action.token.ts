import { InjectionToken } from "@angular/core";
import { FieldActionContext } from "../services";

export type FieldActionHandler = (ctx: FieldActionContext) => void;

/**
 * @example
 * ```ts
 * import { providePreformsFieldActions } from "@preforms/angular/core";
 *
 * // An icon whose `action` is "clear" runs this when clicked.
 * const providers = [providePreformsFieldActions({ clear: ({ control }) => control.reset() })];
 * ```
 */
export const PREFORMS_FIELD_ACTIONS = new InjectionToken<
  Record<string, FieldActionHandler>
>("PREFORMS_FIELD_ACTIONS", {
  providedIn: "root",
  factory: () => ({}),
});
