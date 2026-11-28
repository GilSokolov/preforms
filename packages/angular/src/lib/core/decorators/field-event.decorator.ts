import { baseEvents } from "./base-events";
import { FieldEventData } from "@preforms/ts";
import { FieldEventType } from "@preforms/ts";

// Define options for the decorator
export interface FieldEventOptions {
  type: FieldEventType | "*"; // Event type (e.g., 'change', 'click', or '*' for all)
  field: string; // Field key in the form (e.g., 'username')
}

// Decorator to bind methods to form field events
export function FieldEvent(options: FieldEventOptions) {
  const key = `form-field:event:keys`;
  const eventNames = Array.isArray(options.field)
    ? options.field
    : [options.field];
  const eventKeys = eventNames.map((field) => `field:${field}.${options.type}`);
  return baseEvents<FieldEventData>(eventKeys);
}
