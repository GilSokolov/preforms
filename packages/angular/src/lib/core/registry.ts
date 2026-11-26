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
    // The same loader again is not a conflict: server rendering builds a new application per
    // page, and each one registers its lazy fields into this process-wide map.
    const existing = this.registry.get(type);
    if (existing && existing.loader !== loader) {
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
