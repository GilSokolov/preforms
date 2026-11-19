import { inject, Provider } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { FormElement } from "@preforms/ts";
import { DYNAMIC_FORM_FETCHER, DynamicFormFetcher } from "../tokens/dynamic-form-fetcher.token";

/**
 * A ready-made `DYNAMIC_FORM_FETCHER` that uses Angular's `HttpClient`, so your
 * interceptors (auth, base URL, errors), testing backend and SSR transfer cache all
 * apply to form requests. Requires `provideHttpClient()`.
 *
 * @example
 * providers: [provideHttpClient(), provideHttpFetcher()]
 */
export function provideHttpFetcher(): Provider {
  return {
    provide: DYNAMIC_FORM_FETCHER,
    useFactory: (): DynamicFormFetcher => {
      const http = inject(HttpClient);
      return (url) => http.get<Partial<FormElement> | Partial<FormElement>[]>(url);
    },
  };
}
