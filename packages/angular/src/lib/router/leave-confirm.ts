import { inject, InjectionToken, Injector, Provider, runInInjectionContext } from "@angular/core";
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

/**
 * Replaces the `window.confirm` that `canDeactivatePreforms` asks with. `confirm` runs in an
 * injection context, so it can `inject()` a dialog service.
 *
 * @example
 * providers: [providePreformsLeaveConfirm(() => inject(MatDialog).open(DiscardDialog).afterClosed())]
 */
export function providePreformsLeaveConfirm(confirm: LeaveConfirm): Provider {
  return {
    provide: PREFORMS_LEAVE_CONFIRM,
    useFactory: (): LeaveConfirm => {
      const injector = inject(Injector);
      return () => runInInjectionContext(injector, confirm);
    },
  };
}
