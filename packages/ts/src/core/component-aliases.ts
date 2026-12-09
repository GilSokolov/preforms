/**
 * Component names that were renamed. Forms stored or served as JSON before the rename
 * still carry the old string, so the renderer and `validateForm` accept both.
 *
 * The map goes from the old name to the current one.
 *
 * @example
 * ```ts
 * import { COMPONENT_ALIASES } from "@preforms/ts";
 *
 * COMPONENT_ALIASES["form-title"]; // "title"
 * ```
 */
export const COMPONENT_ALIASES: Readonly<Record<string, string>> = {
  "form-description": "caption",
  "form-divider": "divider",
  "form-spacer": "spacer",
  "form-title": "title",
  "form-list": "list",
  "form-link": "link",
};

/**
 * The current name for a component string, whether it is an old name or already current.
 *
 * @example
 * ```ts
 * import { canonicalComponent } from "@preforms/ts";
 *
 * canonicalComponent("form-title"); // "title"
 * canonicalComponent("input"); // "input"
 * ```
 */
export const canonicalComponent = (component: string): string =>
  COMPONENT_ALIASES[component] ?? component;
