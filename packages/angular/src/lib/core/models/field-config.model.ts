import { ValidatorFn, AsyncValidatorFn } from "@angular/forms";

export interface PreformsElementConfig {
  component: string;
  validators?: ValidatorFn[];
  asyncValidators?: AsyncValidatorFn[];
}
