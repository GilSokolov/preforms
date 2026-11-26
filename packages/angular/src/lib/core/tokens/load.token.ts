import { InjectionToken } from "@angular/core";
import { LoadAdapter } from "../models/load-adapter";

export const PREFORMS_LOAD_ADAPTERS = new InjectionToken<LoadAdapter[]>("PREFORMS_LOAD_ADAPTERS");
