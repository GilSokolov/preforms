/**
 * Events that can trigger a field action
 *
 * @example
 * ```ts
 * import { FieldEventType } from "@preforms/ts";
 *
 * const on = FieldEventType.CHANGE;
 * ```
 */
export enum FieldEventType {
  CLICK = "click",
  CHANGE = "change",
  INPUT = "input",
  BLUR = "blur",
  FOCUS = "focus",
  INIT = "init",
  SELECT = "select",
  CHECK = "check",
  UNCHECK = "uncheck",
}

export interface FieldEventData<T = any> {
  /** Event type like 'input', 'change', 'blur', etc. */
  type: FieldEventType | `${FieldEventType}` | `custom:${string}`;

  /** The unique id of the field */
  id: string;

  /** The name or key of the field */
  name: string;

  /** The current value of the field (after the event) */
  value: T;

  /** Optional metadata or custom payload (extensible field for future use) */
  meta?: Record<string, any>;
}
