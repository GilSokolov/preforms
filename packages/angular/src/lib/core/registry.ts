import { ValidatorFn, AsyncValidatorFn } from "@angular/forms";
import { canonicalComponent } from "@preforms/ts";
import { PreformsFieldLoader, PreformsField } from "./models";

export class PreformsRegistry {
  private static registry = new Map<string, PreformsField>();

  static register(
    type: string,
    loader: PreformsFieldLoader,
    options: {
      validators?: ValidatorFn[];
      asyncValidators?: AsyncValidatorFn[];
    } = {},
  ) {
    if (this.registry.has(type)) {
      console.warn(
        `PreformsField '${type}' is already registered. Overwriting.`,
      );
    }

    this.registry.set(type, { type, loader, ...options });
  }

  static resolve(type: string): PreformsField | undefined {
    return this.registry.get(type) ?? this.registry.get(canonicalComponent(type));
  }

  static clear() {
    this.registry.clear();
  }

  static list(): PreformsField[] {
    return Array.from(this.registry.values());
  }
}
