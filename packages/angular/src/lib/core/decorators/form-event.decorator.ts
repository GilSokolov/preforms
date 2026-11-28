import { baseEvents } from "./base-events";
import { canonicalEvent, FormEventData, FormEventType } from "@preforms/ts";

export function FormEvent(
  type: FormEventType | `${FormEventType}`,
): MethodDecorator {
  return baseEvents<FormEventData>([`form:${canonicalEvent(type)}`] as const);
}
