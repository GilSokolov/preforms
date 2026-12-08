import { inject, Provider } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { FormElement } from "@preforms/ts";
import { PREFORMS_FETCHER, PreformsFetcher } from "../tokens/preforms-fetcher.token";

/**
 * A ready-made `PREFORMS_FETCHER` that uses Angular's `HttpClient`, so your
 * interceptors (auth, base URL, errors), testing backend and SSR transfer cache all
 * apply to form requests. Requires `provideHttpClient()`.
 *
 * @example
 * import { provideHttpClient } from "@angular/common/http";
 *
 * const providers = [provideHttpClient(), providePreformsHttpFetcher()];
 */
export function providePreformsHttpFetcher(): Provider {
  return {
    provide: PREFORMS_FETCHER,
    useFactory: (): PreformsFetcher => {
      const http = inject(HttpClient);
      return (url) => http.get<Partial<FormElement> | Partial<FormElement>[]>(url);
    },
  };
}
