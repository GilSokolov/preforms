import { InjectionToken } from "@angular/core";
import { FormElement } from "@preforms/ts";
import { Observable } from "rxjs";

export type PreformsFetcher = (
  url: string,
  params?: Record<string, any>,
) => Observable<Partial<FormElement> | Partial<FormElement>[]>;

export const PREFORMS_FETCHER = new InjectionToken<PreformsFetcher>(
  "PREFORMS_FETCHER",
);
