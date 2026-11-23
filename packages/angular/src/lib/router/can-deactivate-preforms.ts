import { inject } from "@angular/core";
import type { CanDeactivateFn } from "@angular/router";
import type { Preforms } from "@preforms/angular/core";
import { PREFORMS_LEAVE_CONFIRM } from "./leave-confirm";

/** A routed component that holds a `<preforms>` form the guard can ask about. */
export interface HasPreforms {
  preforms: Preforms;
}

/**
 * Route guard for a form with unsaved changes: a clean form leaves without a
 * prompt, a dirty one asks `PREFORMS_LEAVE_CONFIRM` (`window.confirm` by default).
 * Add it to a route's `canDeactivate`; the component must expose its `Preforms` as `preforms` (see `HasPreforms`).
 */
export const canDeactivatePreforms: CanDeactivateFn<HasPreforms> = (component) =>
  component.preforms.dirty ? inject(PREFORMS_LEAVE_CONFIRM)() : true;
