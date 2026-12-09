import type { Provider } from "@angular/core";
import { PREFORMS_ICON_VIEW } from "@preforms/angular/core";
import { MatAutocompleteComponent } from "./autocomplete.component";
import { MatButtonComponent } from "./button.component";
import { MatCheckboxGroupComponent } from "./checkbox-group.component";
import { MatCheckboxComponent } from "./checkbox.component";
import { MatDateRangeComponent } from "./date-range.component";
import { MatDatepickerComponent } from "./datepicker.component";
import { MatDetailsComponent } from "./details.component";
import { MatDialogComponent } from "./dialog.component";
import { MatErrorSummaryComponent } from "./error-summary.component";
import { MatIconViewComponent } from "./icon-view.component";
import { MatFieldsetComponent } from "./fieldset.component";
import { MatFileComponent } from "./file.component";
import { MatInputComponent } from "./input.component";
import { MatNumberComponent } from "./number.component";
import { MatRadioComponent } from "./radio.component";
import { MatMoneyComponent } from "./money.component";
import { MatOtpComponent } from "./otp.component";
import { MatOutputComponent } from "./output.component";
import { MatPhoneComponent } from "./phone.component";
import { MatRatingComponent } from "./rating.component";
import { MatSelectComponent } from "./select.component";
import { MatTextareaComponent } from "./textarea.component";
import { MatToggleComponent } from "./toggle.component";

/**
 * @example
 * ```ts
 * import { Component } from "@angular/core";
 * import { Preforms } from "@preforms/angular/core";
 * import { MATERIAL_FORM_ELEMENTS } from "@preforms/angular/material";
 *
 * @Component({
 *   imports: [Preforms],
 *   providers: [MATERIAL_FORM_ELEMENTS],
 *   template: `<preforms [fields]="fields" />`,
 * })
 * export class ContactForm {
 *   fields = [];
 * }
 * ```
 */
export const MATERIAL_FORM_ELEMENTS = [
  MatDialogComponent,
  MatButtonComponent,
  MatToggleComponent,
  MatSelectComponent,
  MatDetailsComponent,
  MatTextareaComponent,
  MatCheckboxComponent,
  MatInputComponent,
  MatDateRangeComponent,
  MatDatepickerComponent,
  MatAutocompleteComponent,
  MatErrorSummaryComponent,
  MatFileComponent,
  MatCheckboxGroupComponent,
  MatFieldsetComponent,
  MatNumberComponent,
  MatRadioComponent,
  MatMoneyComponent,
  MatOtpComponent,
  MatOutputComponent,
  MatPhoneComponent,
  MatRatingComponent,
];

/**
 * Registers the Angular Material field components. Add it where the form is used, or once in the
 * application providers; it is the one-line form of listing `MATERIAL_FORM_ELEMENTS` by hand.
 *
 * @example
 * ```ts
 * import { Component } from "@angular/core";
 * import { Preforms } from "@preforms/angular/core";
 * import { provideMaterialForms } from "@preforms/angular/material";
 *
 * @Component({
 *   imports: [Preforms],
 *   providers: [provideMaterialForms()],
 *   template: `<preforms [fields]="fields" />`,
 * })
 * export class LoginComponent {}
 * ```
 */
export function provideMaterialForms(): Provider[] {
  return [MATERIAL_FORM_ELEMENTS, { provide: PREFORMS_ICON_VIEW, useValue: MatIconViewComponent }];
}


export * from "./autocomplete.component";
export * from "./button.component";
export * from "./checkbox.component";
export * from "./checkbox-group.component";
export * from "./datepicker.component";
export * from "./date-range.component";
export * from "./details.component";
export * from "./dialog.component";
export * from "./error-summary.component";
export * from "./icon-view.component";
export * from "./fieldset.component";
export * from "./file.component";
export * from "./input.component";
export * from "./number.component";
export * from "./money.component";
export * from "./otp.component";
export * from "./output.component";
export * from "./phone.component";
export * from "./radio.component";
export * from "./rating.component";
export * from "./select.component";
export * from "./textarea.component";
export * from "./toggle.component";
