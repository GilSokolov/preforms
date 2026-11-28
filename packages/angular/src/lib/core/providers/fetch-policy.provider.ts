import { Provider } from "@angular/core";
import { PREFORMS_FETCH_POLICY } from "../tokens/fetch-policy.token";
import { FetchPolicyOptions } from "../utils/fetch-policy";

/**
 * Limits which hosts form `FETCH`, `VALIDATE_ASYNC` and network `LOAD` triggers can
 * reach. A blocked request is not sent and is reported with `console.error`.
 *
 * Without this provider there is no limit. Add it whenever a form definition can come
 * from a server, a user or a model.
 *
 * @example
 * providePreformsFetchPolicy({ allowedHosts: ["api.example.com", "*.cdn.example.com"] })
 */
export function providePreformsFetchPolicy(options: FetchPolicyOptions): Provider {
  return { provide: PREFORMS_FETCH_POLICY, useValue: options };
}
