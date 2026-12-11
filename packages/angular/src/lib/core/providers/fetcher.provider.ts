import { inject, Injector, Provider, runInInjectionContext } from "@angular/core";
import { Observable } from "rxjs";
import { PREFORMS_FETCHER, PreformsFetcher } from "../tokens/preforms-fetcher.token";

/**
 * Sets how `FETCH`, `VALIDATE_ASYNC` and network `LOAD` triggers get their data. The
 * fetcher runs in an injection context, so `inject()` works inside it. To only use
 * `HttpClient`, call `providePreformsHttpFetcher()` instead.
 *
 * @example
 * import { of } from "rxjs";
 *
 * providers: [providePreformsFetcher((url) => of({ options: [{ value: url, label: url }] }))]
 */
export function providePreformsFetcher(
  // The response may be any JSON: a trigger's `from` says where the data is in it.
  fetcher: (url: string, params?: Record<string, any>) => Observable<unknown>,
): Provider {
  return {
    provide: PREFORMS_FETCHER,
    useFactory: (): PreformsFetcher => {
      const injector = inject(Injector);
      return (url, params) =>
        runInInjectionContext(injector, () => fetcher(url, params)) as ReturnType<PreformsFetcher>;
    },
  };
}
