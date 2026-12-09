import { Component } from "@angular/core";
import { OutputFieldBase, PreformsElement } from "@preforms/angular/core";

/**
 * A read-only calculated value, drawn the same way as the native output.
 *
 * @example
 * ```ts
 * import { provideMaterialForms } from "@preforms/angular/material";
 * import { OutputField, NumberField } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "output".
 * const providers = [provideMaterialForms()];
 * const fields = [new OutputField({ key: "total", label: "Total", for: ["price"], calculation: "price * 2" })];
 * ```
 */
@PreformsElement({ component: "output" })
@Component({
  selector: "preforms-mat-output",
  template: `
    <label [class]="field.className">
      {{ field.label }}
      <output [for]="field.for.join(',')" aria-live="polite">{{ output }}</output>
    </label>
  `,
})
export class MatOutputComponent extends OutputFieldBase {}
