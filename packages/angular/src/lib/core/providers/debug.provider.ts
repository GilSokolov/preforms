import { Provider } from "@angular/core";
import { PREFORMS_DEBUG } from "../tokens/debug.token";

/**
 * Logs what each trigger did with `console.debug`, for every form in the app. A form's own
 * `debug` input overrides this.
 *
 * @example
 * providers: [providePreformsDebug()]
 */
export function providePreformsDebug(enabled = true): Provider {
  return { provide: PREFORMS_DEBUG, useValue: enabled };
}
