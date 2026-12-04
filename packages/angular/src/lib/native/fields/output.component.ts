import { Component, inject, OnInit } from "@angular/core";
import { AbstractControl, FormArray, FormControl, ReactiveFormsModule } from "@angular/forms";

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

/** True when `control` is `ancestor` or sits somewhere inside it. */
function isWithin(control: AbstractControl, ancestor: AbstractControl): boolean {
  for (let c: AbstractControl | null = control; c; c = c.parent) {
    if (c === ancestor) return true;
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

    if (this.dependsOn(e.id)) this.calculate();
  }

  /**
   * Whether a change to the field `id` affects this output: an id pattern in `for` matches
   * it, or, inside an array row, a plain key in `for` names that field in the same row.
   */
  private dependsOn(id: string): boolean {
    if (this.field.for.some((pattern) => matchesFieldPattern(pattern, id))) return true;

    const row = this.row();
    const source = row && this.formService.controlOf(id);
    if (!row || !source) return false;

    return this.field.for.some((key) => {
      const sibling = !key.includes("[") ? row.group.get(key) : null;
      return !!sibling && isWithin(source, sibling);
    });
  }

  /** The array row this output sits in, found by walking up to a `FormArray`. */
  private row(): { group: AbstractControl; index: number } | undefined {
    for (let c: AbstractControl | null = this.control; c?.parent; c = c.parent) {
      if (c.parent instanceof FormArray) {
        return { group: c, index: c.parent.controls.indexOf(c) };
      }
    }
    return undefined;
  }

  private calculate() {
    if (this.field.disabled) return;
    const formValue = this.formService.values();
    const row = this.row();
    const rowValue = row?.group.value;

    if (!this.field.calculation) return;

    try {
      const calculation = this.field.calculation;
      // A string may come from a server: interpreted, never compiled. A function is the
      // app's own code, so it simply runs.
      // In a row, a string sees the row's own fields by name, over the form's.
      const result =
        typeof calculation === "function"
          ? calculation(formValue, { row: rowValue, index: row?.index })
          : evaluateExpression(calculation, row ? { ...formValue, ...rowValue } : formValue);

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
