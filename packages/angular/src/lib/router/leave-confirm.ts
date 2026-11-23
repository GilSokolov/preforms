import { InjectionToken } from "@angular/core";
import type { Observable } from "rxjs";

/** Asks whether to leave a form with unsaved changes; the answer may arrive later. */
export type LeaveConfirm = () => boolean | Observable<boolean> | Promise<boolean>;

/**
 * What `canDeactivatePreforms` asks when the form is dirty. Defaults to
 * `window.confirm`; provide your own to show a dialog instead.
 */
export const PREFORMS_LEAVE_CONFIRM = new InjectionToken<LeaveConfirm>(
  "PREFORMS_LEAVE_CONFIRM",
  {
    providedIn: "root",
    factory: () => () => window.confirm("Discard your changes?"),
  },
);
