/**
 * Component names that were renamed. Forms stored or served as JSON before the rename
 * still carry the old string, so the renderer and `validateForm` accept both.
 *
 * The map goes from the old name to the current one.
 */
export const COMPONENT_ALIASES: Readonly<Record<string, string>> = {
  "form-description": "caption",
  "form-divider": "divider",
  "form-spacer": "spacer",
  "form-title": "title",
  "form-list": "list",
  "form-link": "link",
};

/** The current name for a component string, whether it is an old name or already current. */
export const canonicalComponent = (component: string): string =>
  COMPONENT_ALIASES[component] ?? component;
