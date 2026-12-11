import { InjectionToken } from "@angular/core";
import { FormElement } from "@preforms/ts";
import { Observable } from "rxjs";

export type PreformsFetcher = (
  url: string,
  params?: Record<string, any>,
) => Observable<Partial<FormElement> | Partial<FormElement>[]>;

/**
 * @example
 * ```ts
 * import { providePreformsFetcher } from "@preforms/angular/core";
 * import { of } from "rxjs";
 *
 * // Replaces how FETCH and validateAsync triggers get their data.
 * const providers = [providePreformsFetcher((url) => of({ options: [{ value: url, label: url }] }))];
 * ```
 */
export const PREFORMS_FETCHER = new InjectionToken<PreformsFetcher>(
  "PREFORMS_FETCHER",
);
