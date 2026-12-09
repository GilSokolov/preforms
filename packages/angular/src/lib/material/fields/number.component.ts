import { Component, inject, Input } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";

import { InputField } from "@preforms/ts";

import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";

import {
  PreformsElement,
  ControlIconsComponent,
  AriaAttributesDirective,
  FormService,
  FocusedDirective } from "@preforms/angular/core";
import { IconSlotComponent } from "@preforms/angular/core";
import { DESCRIPTION_STYLES } from "./description-styles";

/**
 * @example
 * ```ts
 * import { provideMaterialForms } from "@preforms/angular/material";
 * import { NumberField } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "number".
 * const providers = [provideMaterialForms()];
 * const fields = [new NumberField({ key: "age", label: "Age" })];
 * ```
 */
@PreformsElement({ component: "number" })
@Component({
  selector: "preforms-mat-number",
  styles: DESCRIPTION_STYLES,
  template: `
    @if (field.description) {
      <small class="preforms-field-description" preformsIconSlot="description" [field]="field" [id]="descriptionId">{{ field.description }}</small>
    }
    <mat-form-field [class]="['preforms-form-field', field.className]">
      @if (field.label) {
        <mat-label [attr.for]="field.key" preformsIconSlot="label" [field]="field">{{ field.label }}</mat-label>
      }

      <preforms-control-icons matPrefix side="left" [field]="field" [control]="control" />

      <input
        matInput
        [aria-describedby]="field.description ? descriptionId : null"
        [preformsFocused]="field"
        type="number"
        [id]="field.id"
        [preformsAria]="field.aria"
        [formControl]="control"
        [readonly]="isReadonly"
        [attr.aria-busy]="busy || null"
        [attr.step]="field.step"
        [attr.placeholder]="field.placeholder"
        [attr.autocomplete]="field.autocomplete"
      />

      <preforms-control-icons matSuffix side="right" [field]="field" [control]="control" />

      @if (field.hint) {
        <mat-hint preformsIconSlot="hint" [field]="field">{{ field.hint }}</mat-hint>
      }
      @if (error) {
        <mat-error>{{ error }}</mat-error>
      }
    </mat-form-field>
  `,
  imports: [IconSlotComponent, 
    MatInputModule,
    ControlIconsComponent,
    MatFormFieldModule,
    AriaAttributesDirective,
    ReactiveFormsModule, FocusedDirective],
})
export class MatNumberComponent {
  @Input() field!: InputField;
  @Input() control!: FormControl;
  @Input() error?: string;

  private readonly forms = inject(FormService, { optional: true });

  /** True while a `FETCH` or `load` that fills this field is in flight. */
  get descriptionId() {
    return `${this.field.id}-description`;
  }

  get busy(): boolean {
    return this.forms?.isBusy(this.field.id) ?? false;
  }

  /** True when the form is `readonly` or this field is. */
  get isReadonly(): boolean {
    return !!(this.forms?.readOnly() || this.field?.readonly);
  }

  get listName() {
    return `${this.field.id}-list`;
  }


}
