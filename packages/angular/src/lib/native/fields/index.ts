import type { Provider } from "@angular/core";
import { AutocompleteComponent } from "./autocomplete.component";
import { ButtonComponent } from "./button.component";
import { CheckboxGroupComponent } from "./checkbox-group.component";
import { CaptionComponent, PREFORMS_ICON_VIEW } from "@preforms/angular/core";
import { DateRangeComponent } from "./date-range.component";
import { DetailsComponent } from "./details.component";
import { DialogComponent } from "./dialog.component";
import { ErrorSummaryComponent } from "./error-summary.component";
import { FieldsetComponent } from "./fieldset.component";
import { FileComponent } from "./file.component";
import { InputComponent } from "./input.component";
import { MoneyComponent } from "./money.component";
import { OtpComponent } from "./otp.component";
import { PhoneComponent } from "./phone.component";
import { RadioComponent } from "./radio.component";
import { RatingComponent } from "./rating.component";
import { SelectComponent } from "./select.component";
import { TextareaComponent } from "./textarea.component";
import { ToggleComponent } from "./toggle.component";

import { IconViewComponent } from "./icon-view.component";
import { CheckboxComponent } from "./checkbox.component";
import { NumberComponent } from "./number.component";
import { OutputComponent } from "./output.component";

/**
 * @example
 * ```ts
 * import { Component } from "@angular/core";
 * import { Preforms } from "@preforms/angular/core";
 * import { NATIVE_FORM_ELEMENTS } from "@preforms/angular/native";
 *
 * @Component({
 *   imports: [Preforms],
 *   providers: [NATIVE_FORM_ELEMENTS],
 *   template: `<preforms [fields]="fields" />`,
 * })
 * export class ContactForm {
 *   fields = [];
 * }
 * ```
 */
export const NATIVE_FORM_ELEMENTS = [
  CheckboxComponent,
  ToggleComponent,
  AutocompleteComponent,
  InputComponent,
  RadioComponent,
  OutputComponent,
  DialogComponent,
  ButtonComponent,
  SelectComponent,
  NumberComponent,
  DetailsComponent,
  DateRangeComponent,
  TextareaComponent,
  FieldsetComponent,
  FileComponent,
  MoneyComponent,
  OtpComponent,
  PhoneComponent,
  RatingComponent,
  CaptionComponent,
  CheckboxGroupComponent,
  ErrorSummaryComponent,
];

/**
 * Registers the native HTML field components. Add it where the form is used, or once in the
 * application providers; it is the one-line form of listing `NATIVE_FORM_ELEMENTS` by hand.
 *
 * @example
 * ```ts
 * import { Component } from "@angular/core";
 * import { Preforms } from "@preforms/angular/core";
 * import { provideNativeForms } from "@preforms/angular/native";
 *
 * @Component({
 *   imports: [Preforms],
 *   providers: [provideNativeForms()],
 *   template: `<preforms [fields]="fields" />`,
 * })
 * export class LoginComponent {}
 * ```
 */
export function provideNativeForms(): Provider[] {
  return [NATIVE_FORM_ELEMENTS, { provide: PREFORMS_ICON_VIEW, useValue: IconViewComponent }];
}


export * from "./autocomplete.component";
export * from "./button.component";
export * from "./checkbox.component";
export * from "./checkbox-group.component";
export * from "./date-range.component";
export * from "./details.component";
export * from "./dialog.component";
export * from "./error-summary.component";
export * from "./icon-view.component";
export * from "./fieldset.component";
export * from "./file.component";
export * from "./form-field.component";
export * from "./input.component";
export * from "./money.component";
export * from "./number.component";
export * from "./otp.component";
export * from "./output.component";
export * from "./phone.component";
export * from "./radio.component";
export * from "./rating.component";
export * from "./select.component";
export * from "./textarea.component";
export * from "./toggle.component";
