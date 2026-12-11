import { Provider } from "@angular/core";
import { FieldActionHandler, PREFORMS_FIELD_ACTIONS } from "../tokens/field-icon-action.token";

/**
 * Registers the handlers that an icon's `action` runs by name.
 *
 * Pass a function to use services: it runs in an injection context, so `inject()` works.
 * Calling it twice replaces the first set; merge the records yourself to combine them.
 *
 * @example
 * providers: [providePreformsFieldActions({ clear: ({ control }) => control.reset() })]
 */
export function providePreformsFieldActions(
  actions: Record<string, FieldActionHandler> | (() => Record<string, FieldActionHandler>),
): Provider {
  return typeof actions === "function"
    ? { provide: PREFORMS_FIELD_ACTIONS, useFactory: actions }
    : { provide: PREFORMS_FIELD_ACTIONS, useValue: actions };
}
