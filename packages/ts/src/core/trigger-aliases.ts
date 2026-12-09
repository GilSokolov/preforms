/**
 * Trigger actions and form events that were renamed from snake_case to camelCase, to match
 * every other key and value in a form's JSON. A form stored with the old strings keeps working:
 * the trigger engine, `@FormEvent` and `validateForm` all accept both.
 *
 * Each map goes from the old string to the current one.
 *
 * @example
 * ```ts
 * import { ACTION_ALIASES } from "@preforms/ts";
 *
 * ACTION_ALIASES["validate_async"]; // "validateAsync"
 * ```
 */
export const ACTION_ALIASES: Readonly<Record<string, string>> = {
  validate_async: "validateAsync",
  open_dialog: "openDialog",
  close_dialog: "closeDialog",
};

/**
 * @example
 * ```ts
 * import { EVENT_ALIASES } from "@preforms/ts";
 *
 * EVENT_ALIASES["become_dirty"]; // "becomeDirty"
 * ```
 */
export const EVENT_ALIASES: Readonly<Record<string, string>> = {
  become_dirty: "becomeDirty",
  become_pristine: "becomePristine",
  open_dialog: "openDialog",
  close_dialog: "closeDialog",
};

/**
 * The current name for a trigger action, whether it is an old string or already current.
 *
 * @example
 * ```ts
 * import { canonicalAction } from "@preforms/ts";
 *
 * canonicalAction("open_dialog"); // "openDialog"
 * ```
 */
export const canonicalAction = (action: string): string => ACTION_ALIASES[action] ?? action;

/**
 * The current name for a form event, whether it is an old string or already current.
 *
 * @example
 * ```ts
 * import { canonicalEvent } from "@preforms/ts";
 *
 * canonicalEvent("become_dirty"); // "becomeDirty"
 * ```
 */
export const canonicalEvent = (event: string): string => EVENT_ALIASES[event] ?? event;
