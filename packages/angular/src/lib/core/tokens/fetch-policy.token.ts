import { InjectionToken } from "@angular/core";
import { FetchPolicyOptions } from "../utils/fetch-policy";

/** When provided, forms may only fetch from the hosts it allows. Optional: none means no limit. */
export const PREFORMS_FETCH_POLICY = new InjectionToken<FetchPolicyOptions>("PREFORMS_FETCH_POLICY");
