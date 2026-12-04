import { Component, inject, OnInit } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";

import { FieldEventData, FieldEventType, OutputField } from "@preforms/ts";
import { PreformsElement, FieldEvent } from "@preforms/angular/core";
import { BaseFieldComponent } from "@preforms/angular/core";
import { FormService } from "@preforms/angular/core";
import { evaluateExpression } from "@preforms/angular/core";

function matchesFieldPattern(pattern: string, id: string): boolean {
  // exact match
  if (pattern === id) return true;

  // wildcard array support: price[*]
  if (pattern.includes("[*]")) {
    const base = pattern.replace("[*]", "");

    return id.startsWith(base + "[");
  }

  return false;
}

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
export class OutputComponent
  extends BaseFieldComponent<FormControl, OutputField>
  implements OnInit
{
  output: unknown = null;

  private readonly formService = inject(FormService);

  ngOnInit() {
    this.calculate();
  }

  @FieldEvent({ type: FieldEventType.INPUT, field: "*" })
  onInput(e: FieldEventData): void {
    // ignore if not related to this output

    const shouldReact = this.field.for.some((pattern) =>
      matchesFieldPattern(pattern, e.id),
    );

    if (!shouldReact) return;

    this.calculate();
  }

  private calculate() {
    if (this.field.disabled) return;
    const formValue = this.formService.values();

    if (!this.field.calculation) return;

    try {
      const calculation = this.field.calculation;
      // A string may come from a server: interpreted, never compiled. A function is the
      // app's own code, so it simply runs.
      const result =
        typeof calculation === "function"
          ? calculation(formValue)
          : evaluateExpression(calculation, formValue);

      // update control and reactive output
      this.control.setValue(result, { emitEvent: false });

      if (this.output !== result) {
        this.emit("change");
      }

      this.output = result;
    } catch (err) {
      console.error("Error evaluating output calculation", err);
      this.output = null;
    }
  }
}
