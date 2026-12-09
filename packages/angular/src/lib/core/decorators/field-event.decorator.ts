import { baseEvents } from "./base-events";
import { FieldEventData } from "@preforms/ts";
import { FieldEventType } from "@preforms/ts";

// Define options for the decorator
export interface FieldEventOptions {
  type: FieldEventType | "*"; // Event type (e.g., 'change', 'click', or '*' for all)
  field: string; // Field key in the form (e.g., 'username')
}

// Decorator to bind methods to form field events
/**
 * @example
 * ```ts
 * import { Component } from "@angular/core";
 * import { Preforms, PreformsEventService, FieldEvent } from "@preforms/angular/core";
 * import { FieldEventData, FieldEventType } from "@preforms/ts";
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
 *   @FieldEvent({ type: FieldEventType.CHANGE, field: "email" })
 *   onEmailChange(event: FieldEventData) {
 *     console.log(event.value);
 *   }
 * }
 * ```
 */
export function FieldEvent(options: FieldEventOptions) {
  const key = `form-field:event:keys`;
  const eventNames = Array.isArray(options.field)
    ? options.field
    : [options.field];
  const eventKeys = eventNames.map((field) => `field:${field}.${options.type}`);
  return baseEvents<FieldEventData>(eventKeys);
}
