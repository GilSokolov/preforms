import { InjectionToken } from "@angular/core";

/**
 * Turns trigger tracing on for every form in the app: each trigger that matches an event
 * is logged with `console.debug`, with what became of it. A form's own `debug` input
 * overrides this. Off by default.
 */
export const PREFORMS_DEBUG = new InjectionToken<boolean>("PREFORMS_DEBUG");
