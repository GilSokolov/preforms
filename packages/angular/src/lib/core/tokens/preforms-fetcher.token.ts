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
 * import { PREFORMS_FETCHER, PreformsFetcher } from "@preforms/angular/core";
 * import { of } from "rxjs";
 *
 * // Replaces how FETCH and validateAsync triggers get their data.
 * const fetcher: PreformsFetcher = (url) => of({ options: [{ value: url, label: url }] });
 * const provider = { provide: PREFORMS_FETCHER, useValue: fetcher };
 * ```
 */
export const PREFORMS_FETCHER = new InjectionToken<PreformsFetcher>(
  "PREFORMS_FETCHER",
);
