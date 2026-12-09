import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { InputField } from "@preforms/ts";

import {
  PreformsElement,
  BaseFieldComponent,
  ControlIconsComponent,
  AriaAttributesDirective,
  FocusedDirective } from "@preforms/angular/core";
import { IconSlotComponent } from "@preforms/angular/core";
import { DESCRIPTION_STYLES } from "./description-styles";

/**
 * @example
 * ```ts
 * import { provideMaterialForms } from "@preforms/angular/material";
 * import { TextField } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "input".
 * const providers = [provideMaterialForms()];
 * const fields = [new TextField({ key: "name", label: "Name" })];
 * ```
 */
@PreformsElement({ component: "input" })
@Component({
  selector: "preforms-mat-input",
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
        [id]="field.id"
        [type]="field.type"
        [preformsAria]="field.aria"
        [attr.step]="field.step"
        [formControl]="control"
        [readonly]="isReadonly"
        [attr.aria-busy]="busy || null"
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
export class MatInputComponent extends BaseFieldComponent<
  FormControl,
  InputField
> {

}
