import { Type } from "@angular/core";
import { ValidatorFn, AsyncValidatorFn } from "@angular/forms";

export type PreformsFieldLoader = () => Promise<Type<any>>;

/**
 * Represents a lazy-loadable form field.
 * Use `providePreformsLazyFields` to register these with DI.
 */
export interface PreformsField {
  type: string;
  loader: PreformsFieldLoader;
  validators?: ValidatorFn[];
  asyncValidators?: AsyncValidatorFn[];
}

export interface ResolvedPreformsField {
  type: string;
  component: Type<any> | null;
  validators?: ValidatorFn[];
  asyncValidators?: AsyncValidatorFn[];
}
