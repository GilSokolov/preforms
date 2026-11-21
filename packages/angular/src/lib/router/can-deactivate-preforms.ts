import type { CanDeactivateFn } from "@angular/router";
import type { Preforms } from "@preforms/angular/core";

/** A routed component that holds a `<preforms>` form the guard can ask about. */
export interface HasPreforms {
  preforms: Preforms;
}

/**
 * Route guard that holds navigation while the routed component's form has
 * unsaved changes. Add it to a route's `canDeactivate`; the component must
 * expose its `Preforms` as `preforms` (see `HasPreforms`).
 */
export const canDeactivatePreforms: CanDeactivateFn<HasPreforms> = (component) =>
  !component.preforms.dirty;
