import { Component } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatFormFieldModule } from "@angular/material/form-field";
import { PreformsElement, BaseFieldComponent, FocusedDirective } from "@preforms/angular/core";
import { DateField, DateRange } from "@preforms/ts";
import { MatInputModule } from "@angular/material/input";
import { DESCRIPTION_STYLES } from "./description-styles";

/**
 * @example
 * ```ts
 * import { provideMaterialForms } from "@preforms/angular/material";
 * import { DateRange } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "date-range".
 * const providers = [provideMaterialForms()];
 * const fields = [new DateRange({ key: "stay", label: "Stay" })];
 * ```
 */
@PreformsElement({ component: "date-range" })
@Component({
  selector: "preforms-mat-date-range",
  styles: DESCRIPTION_STYLES,
  template: `
    @if (field.description) {
      <small class="preforms-field-description" [id]="descriptionId">{{ field.description }}</small>
    }
    <mat-form-field>
      <mat-label [attr.for]="fields[0].id">{{ field.label }}</mat-label>

      <mat-date-range-input
        [attr.aria-describedby]="field.description ? descriptionId : null"
        [id]="field.key"
        [formGroup]="control"
        [rangePicker]="picker"
      >
        <input
          [preformsFocused]="field"
          matStartDate
          [id]="fields[0].id"
          [name]="fields[0].name"
          [formControlName]="fields[0].key"
          [readonly]="isReadonly"
          [attr.placeholder]="fields[0].placeholder"
        />

        <input
          matEndDate
          [id]="fields[1].id"
          [name]="fields[1].name"
          [formControlName]="fields[1].key"
          [readonly]="isReadonly"
          [attr.placeholder]="fields[1].placeholder"
        />
      </mat-date-range-input>

      <mat-datepicker-toggle matIconSuffix [for]="picker" [disabled]="isReadonly" />
      <mat-date-range-picker [touchUi]="isMobile" #picker />

      @if (field.hint) {
        <mat-hint>{{ field.hint }}</mat-hint>
      }
      @if (error) {
        <mat-error>{{ error }}</mat-error>
      }
    </mat-form-field>
  `,
  imports: [ReactiveFormsModule,
    MatFormFieldModule,
    MatDatepickerModule,
    MatInputModule, FocusedDirective],
})
export class MatDateRangeComponent extends BaseFieldComponent<
  FormGroup,
  DateRange
> {
  get isMobile() {
    return typeof window !== "undefined" && window.innerWidth < 641;
  }

  get fields() {
    return this.field.fields as [DateField, DateField];
  }
}
