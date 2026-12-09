import { Type } from "@angular/core";
import { PreformsRegistry } from "../registry";
import { PreformsElementConfig } from "../models/field-config.model";

/**
 * @example
 * ```ts
 * import { Component } from "@angular/core";
 * import { FormControl, ReactiveFormsModule } from "@angular/forms";
 * import { BaseFieldComponent, PreformsElement } from "@preforms/angular/core";
 *
 * // Any field whose `component` is "color" is drawn by this class.
 * @PreformsElement({ component: "color" })
 * @Component({
 *   selector: "app-color-field",
 *   imports: [ReactiveFormsModule],
 *   template: `<input type="color" [formControl]="control" />`,
 * })
 * export class ColorFieldComponent extends BaseFieldComponent<FormControl<string>> {}
 * ```
 */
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
