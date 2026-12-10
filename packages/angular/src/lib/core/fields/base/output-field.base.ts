import { ChangeDetectorRef, Component, inject, OnInit } from "@angular/core";
import { AbstractControl, FormArray, FormControl } from "@angular/forms";
import { FieldEventData, FieldEventType, OutputField } from "@preforms/ts";
import { FieldEvent } from "../../decorators";
import { FormService } from "../../services/form.service";
import { FormStateService } from "../../services/form-state.service";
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

/** True when `control` is `ancestor` or sits somewhere inside it. */
function isWithin(control: AbstractControl, ancestor: AbstractControl): boolean {
  for (let c: AbstractControl | null = control; c; c = c.parent) {
    if (c === ancestor) return true;
  }
  return false;
}

/**
 * @example
 * ```ts
 * import { Component } from "@angular/core";
 * import { OutputFieldBase, PreformsElement } from "@preforms/angular/core";
 *
 * @PreformsElement({ component: "output" })
 * @Component({ selector: "app-output", template: `<output>{{ display }}</output>` })
 * export class MyOutputComponent extends OutputFieldBase {}
 * ```
 */
@Component({ selector: "preforms-output-base", template: `` })
export abstract class OutputFieldBase
  extends BaseFieldComponent<FormControl, OutputField>
  implements OnInit
{
  output: unknown = null;

  private readonly formService = inject(FormService);
  private readonly stateService = inject(FormStateService, { optional: true });
  private readonly changeDetector = inject(ChangeDetectorRef);

  /** True while this output tells others it changed, so a cycle of outputs ends here. */
  private announcing = false;

  ngOnInit() {
    this.calculate();
  }

  override afterFirstRender() {
    super.afterFirstRender();
    // An output this one names may have calculated before this one was listening.
    this.calculate();
  }

  /** An output has no input events: one that depends on another listens for its `change`. */
  @FieldEvent({ type: FieldEventType.CHANGE, field: "*" })
  onOutputChange(e: FieldEventData): void {
    const source = this.stateService?.get(e.id)?.field;
    if (source && "calculation" in source && this.dependsOn(e.id)) this.calculate();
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

    // A path in the value (`order.price`) names a field in a group by where it sits.
    const changed = this.formService.controlOf(id);
    const byPath = changed
      ? this.field.for.some((key) => {
          const target = key.includes(".") ? this.formService.controlAt(key) : undefined;
          return !!target && isWithin(changed, target);
        })
      : false;
    if (byPath) return true;

    const row = this.row();
    const source = row && changed;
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
    if (this.announcing || this.field.disabled) return;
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

      if (Object.is(this.output, result)) return;

      this.output = result;
      this.changeDetector.markForCheck();

      this.announcing = true;
      try {
        this.emit("change");
      } finally {
        this.announcing = false;
      }
    } catch (err) {
      console.error("Error evaluating output calculation", err);
      this.output = null;
    }
  }
}
