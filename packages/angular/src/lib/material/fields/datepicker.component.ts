import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { PreformsElement, BaseFieldComponent, FocusedDirective } from "@preforms/angular/core";
import { DateField } from "@preforms/ts";
import { IconSlotComponent } from "@preforms/angular/core";
import { DESCRIPTION_STYLES } from "./description-styles";

/**
 * @example
 * ```ts
 * import { provideMaterialForms } from "@preforms/angular/material";
 * import { DateField } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "datepicker".
 * const providers = [provideMaterialForms()];
 * const fields = [new DateField({ key: "birthday", label: "Birthday" })];
 * ```
 */
@PreformsElement({ component: "datepicker" })
@Component({
  selector: "preforms-mat-datepicker",
  styles: DESCRIPTION_STYLES,
  template: `
    @if (field.description) {
      <small class="preforms-field-description" preformsIconSlot="description" [field]="field" [id]="descriptionId">{{ field.description }}</small>
    }
    <mat-form-field>
      <mat-label [attr.for]="field.key" preformsIconSlot="label" [field]="field">{{ field.label }}</mat-label>
      <input
        matInput
        [aria-describedby]="field.description ? descriptionId : null"
        [preformsFocused]="field"
        [type]="field.type"
        [formControl]="control"
        [matDatepicker]="picker"
        [readonly]="isReadonly"
        [attr.placeholder]="field.placeholder"
      />
      <mat-datepicker-toggle
        matIconSuffix
        [for]="picker"
        [disabled]="isReadonly"
      ></mat-datepicker-toggle>

      <mat-datepicker #picker></mat-datepicker>
      @if (field.hint) {
        <mat-hint preformsIconSlot="hint" [field]="field">{{ field.hint }}</mat-hint>
      }
      @if (error) {
        <mat-error>{{ error }}</mat-error>
      }
    </mat-form-field>
  `,
  imports: [IconSlotComponent, MatInputModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatDatepickerModule, FocusedDirective],
})
export class MatDatepickerComponent extends BaseFieldComponent<
  FormControl,
  DateField
> {}
