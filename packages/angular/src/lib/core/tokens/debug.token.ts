import { InjectionToken } from "@angular/core";

/**
 * Turns trigger tracing on for every form in the app: each trigger that matches an event
 * is logged with `console.debug`, with what became of it. A form's own `debug` input
 * overrides this. Off by default.
 *
 * @example
 * ```ts
 * import { providePreformsDebug } from "@preforms/angular/core";
 *
 * // Logs what each trigger did, in the console.
 * const providers = [providePreformsDebug()];
 * ```
 */
export const PREFORMS_DEBUG = new InjectionToken<boolean>("PREFORMS_DEBUG");
