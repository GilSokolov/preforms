import type { Provider } from "@angular/core";
import { AutocompleteFieldComponent } from "./autocomplete-field.component";
import { FieldButtonComponent } from "./button-field.component";
import { CheckboxFieldComponent } from "./checkbox-field.component";
import { DateRangeFieldComponent } from "./date-range-field.component";
import { DatepickerFieldComponent } from "./datepicker-field.component";
import { DetailsFieldComponent } from "./details-field.component";
import { DialogFieldComponent } from "./dialog.field.component";
import { ErrorSummaryFieldComponent } from "./error-summary-field.component";
import { MatFieldIconComponent } from "./field-icon.component";
import { FileFieldComponent } from "./file-field.component";
import { MatInputFieldComponent } from "./input-field.component";
import { SelectFieldComponent } from "./select-field.component";
import { TextareaFieldComponent } from "./textarea-field.component";
import { ToggleFieldComponent } from "./toggle-field.component";

export const MATERIAL_FORM_ELEMENTS = [
  DialogFieldComponent,
  FieldButtonComponent,
  ToggleFieldComponent,
  SelectFieldComponent,
  DetailsFieldComponent,
  MatFieldIconComponent,
  TextareaFieldComponent,
  CheckboxFieldComponent,
  MatInputFieldComponent,
  DateRangeFieldComponent,
  DatepickerFieldComponent,
  AutocompleteFieldComponent,
  ErrorSummaryFieldComponent,
  FileFieldComponent,
];

/**
 * Registers the Angular Material field components. Add it where the form is used, or once in the
 * application providers; it is the one-line form of listing `MATERIAL_FORM_ELEMENTS` by hand.
 *
 * @example
 * @Component({
 *   imports: [Preforms],
 *   providers: [provideMaterialForms()],
 *   template: `<preforms [fields]="fields" />`,
 * })
 * export class LoginComponent {}
 */
export function provideMaterialForms(): Provider[] {
  return [MATERIAL_FORM_ELEMENTS];
}


export * from "./autocomplete-field.component";
export * from "./button-field.component";
export * from "./checkbox-field.component";
export * from "./checkbox-group-field.component";
export * from "./datepicker-field.component";
export * from "./date-range-field.component";
export * from "./default-field.component";
export * from "./details-field.component";
export * from "./dialog.field.component";
export * from "./error-summary-field.component";
export * from "./field-icon.component";
export * from "./fieldset.field.component";
export * from "./file-field.component";
export * from "./input-field.component";
export * from "./number-field.component";
export * from "./radio-field.component";
export * from "./select-field.component";
export * from "./textarea-field.component";
export * from "./toggle-field.component";
