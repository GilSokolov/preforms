import { Component } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { PreformsElement, OutputFieldBase } from "@preforms/angular/core";

/**
 * @example
 * ```ts
 * import { provideNativeForms } from "@preforms/angular/native";
 * import { OutputField, NumberField } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "output".
 * const providers = [provideNativeForms()];
 * const fields = [new OutputField({ key: "total", label: "Total", for: ["price"], calculation: "price * 2" })];
 * ```
 */
@PreformsElement({ component: "output" })
@Component({
  selector: "preforms-output",
  template: `
    <label [class]="field.className">
      {{ field.label }}
      <output [for]="field.for.join(',')" aria-live="polite">{{ output }}</output>
    </label>
  `,
  imports: [ReactiveFormsModule],
})
export class OutputComponent extends OutputFieldBase {}
