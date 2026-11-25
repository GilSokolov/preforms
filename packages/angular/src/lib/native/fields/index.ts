import type { Provider } from "@angular/core";
import { AutocompleteFieldComponent } from "./autocomplete-field.component";
import { FieldButtonComponent } from "./button-field.component";
import { CheckboxGroupFieldComponent } from "./checkbox-group-field.component";
import { FormCaptionComponent } from "@preforms/angular/core";
import { DateRangeFieldComponent } from "./date-range-field.component";
import { DetailsFieldComponent } from "./details.field.component";
import { DialogFieldComponent } from "./dialog.field.component";
import { ErrorSummaryFieldComponent } from "./error-summary-field.component";
import { FieldsetFieldComponent } from "./fieldset.field.component";
import { FileFieldComponent } from "./file-field.component";
import { InputFieldComponent } from "./input-field.component";
import { MoneyFieldComponent } from "./money-field.component";
import { OtpFieldComponent } from "./otp-field.component";
import { PhoneFieldComponent } from "./phone-field.component";
import { RadioFieldComponent } from "./radio-field.component";
import { RatingFieldComponent } from "./rating-field.component";
import { SelectFieldComponent } from "./select.field.component";
import { TextareaFieldComponent } from "./textarea.field.component";

import { FieldIconEmojiComponent } from "./field-icon-emoji.component";
import { CheckboxFieldComponent } from "./checkbox-field.component";
import { NumberInputComponent } from "./number-field.component";
import { OutputFieldComponent } from "./output-field.component";

export const NATIVE_FORM_ELEMENTS = [
  CheckboxFieldComponent,
  AutocompleteFieldComponent,
  InputFieldComponent,
  RadioFieldComponent,
  OutputFieldComponent,
  DialogFieldComponent,
  FieldButtonComponent,
  SelectFieldComponent,
  NumberInputComponent,
  DetailsFieldComponent,
  DateRangeFieldComponent,
  TextareaFieldComponent,
  FieldsetFieldComponent,
  FileFieldComponent,
  MoneyFieldComponent,
  OtpFieldComponent,
  PhoneFieldComponent,
  RatingFieldComponent,
  FieldIconEmojiComponent,
  FormCaptionComponent,
  CheckboxGroupFieldComponent,
  ErrorSummaryFieldComponent,
];

/**
 * Registers the native HTML field components. Add it where the form is used, or once in the
 * application providers; it is the one-line form of listing `NATIVE_FORM_ELEMENTS` by hand.
 *
 * @example
 * @Component({
 *   imports: [Preforms],
 *   providers: [provideNativeForms()],
 *   template: `<preforms [fields]="fields" />`,
 * })
 * export class LoginComponent {}
 */
export function provideNativeForms(): Provider[] {
  return [NATIVE_FORM_ELEMENTS];
}


export * from "./autocomplete-field.component";
export * from "./button-field.component";
export * from "./checkbox-field.component";
export * from "./checkbox-group-field.component";
export * from "./date-range-field.component";
export * from "./details.field.component";
export * from "./dialog.field.component";
export * from "./error-summary-field.component";
export * from "./field-icon-emoji.component";
export * from "./fieldset.field.component";
export * from "./file-field.component";
export * from "./form-field.component";
export * from "./input-field.component";
export * from "./money-field.component";
export * from "./number-field.component";
export * from "./otp-field.component";
export * from "./output-field.component";
export * from "./phone-field.component";
export * from "./radio-field.component";
export * from "./rating-field.component";
export * from "./select.field.component";
export * from "./textarea.field.component";
