import { InjectionToken } from "@angular/core";
import { PreformsField } from "../models";

export const PREFORMS_LAZY_FIELDS = new InjectionToken<PreformsField[]>(
  "PREFORMS_LAZY_FIELDS",
);
