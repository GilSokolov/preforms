import { Component, inject, OnInit } from "@angular/core";
import { FormControl } from "@angular/forms";
import { FieldEventData, FieldEventType, OutputField } from "@preforms/ts";
import { FieldEvent } from "../../decorators";
import { FormService } from "../../services/form.service";
import { evaluateExpression } from "../../utils";
import { BaseFieldComponent } from "./base-field.component";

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

@Component({ selector: "preforms-output-base", template: `` })
export abstract class OutputFieldBase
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
      // the calculation is untrusted: interpreted, never compiled
      const result = evaluateExpression(this.field.calculation, formValue);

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
