import { InjectionToken } from "@angular/core";
import { FieldActionContext } from "../services";

export type FieldActionHandler = (ctx: FieldActionContext) => void;

/**
 * @example
 * ```ts
 * import { PREFORMS_FIELD_ACTIONS } from "@preforms/angular/core";
 *
 * // An icon whose `action` is "clear" runs this when clicked.
 * const provider = {
 *   provide: PREFORMS_FIELD_ACTIONS,
 *   useValue: { clear: ({ control }: { control: { reset(): void } }) => control.reset() },
 * };
 * ```
 */
export const PREFORMS_FIELD_ACTIONS = new InjectionToken<
  Record<string, FieldActionHandler>
>("PREFORMS_FIELD_ACTIONS", {
  providedIn: "root",
  factory: () => ({}),
});
