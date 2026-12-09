import { InjectionToken } from "@angular/core";
import { FetchPolicyOptions } from "../utils/fetch-policy";

/**
 * When provided, forms may only fetch from the hosts it allows. Optional: none means no limit.
 *
 * @example
 * ```ts
 * import { PREFORMS_FETCH_POLICY } from "@preforms/angular/core";
 *
 * // Forms may fetch only from these hosts (and relative URLs).
 * const provider = { provide: PREFORMS_FETCH_POLICY, useValue: { allowedHosts: ["api.example.com", "*.cdn.example.com"] } };
 * ```
 */
export const PREFORMS_FETCH_POLICY = new InjectionToken<FetchPolicyOptions>("PREFORMS_FETCH_POLICY");
