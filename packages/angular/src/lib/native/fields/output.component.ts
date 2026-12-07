import { Component } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { PreformsElement, OutputFieldBase } from "@preforms/angular/core";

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
