import { Type } from "@angular/core";
import { PreformsRegistry } from "../registry";
import { PreformsElementConfig } from "../models/field-config.model";

export function PreformsElement({
  component,
  asyncValidators,
  validators,
}: PreformsElementConfig) {
  return function (target: Type<any>) {
    PreformsRegistry.register(component, () => Promise.resolve(target), {
      asyncValidators,
      validators,
    });
  };
}
