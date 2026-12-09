import { IframeComponent } from "./iframe.component";

export * from "./iframe.component";

/**
 * @example
 * ```ts
 * import { EXTERNAL_FORM_ELEMENTS } from "@preforms/angular/core";
 *
 * // Components that embed outside content (an iframe). Not in preformsProviders(): add it on purpose.
 * const providers = [EXTERNAL_FORM_ELEMENTS];
 * ```
 */
export const EXTERNAL_FORM_ELEMENTS = [IframeComponent];
