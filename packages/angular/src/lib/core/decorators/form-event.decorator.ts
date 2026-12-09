import { baseEvents } from "./base-events";
import { canonicalEvent, FormEventData, FormEventType } from "@preforms/ts";

/**
 * @example
 * ```ts
 * import { Component } from "@angular/core";
 * import { Preforms, PreformsEventService, FormEvent } from "@preforms/angular/core";
 *
 * @Component({
 *   selector: "app-signup",
 *   imports: [Preforms],
 *   providers: [PreformsEventService],
 *   template: `<preforms [fields]="fields" />`,
 * })
 * export class Signup {
 *   fields = [];
 *
 *   @FormEvent("submit")
 *   onSubmit(data: unknown) {
 *     console.log("submitted", data);
 *   }
 * }
 * ```
 */
export function FormEvent(
  type: FormEventType | `${FormEventType}`,
): MethodDecorator {
  return baseEvents<FormEventData>([`form:${canonicalEvent(type)}`] as const);
}
