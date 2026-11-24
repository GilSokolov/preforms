import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { DynamicFormElement, BaseFieldComponent, FocusedDirective } from "@preforms/angular/core";
import { MatRadioModule } from "@angular/material/radio";
import { MatFormFieldModule } from "@angular/material/form-field";
import { flattenOptions, RadioField } from "@preforms/ts";

@DynamicFormElement({ component: "radio" })
@Component({
  selector: "preforms-mat-radio",
  template: `
    <mat-radio-group
      [formControl]="control"
      [attr.aria-invalid]="error ? 'true' : null"
      [attr.aria-describedby]="describedBy"
    >
      @for (option of flatOptions; track $index) {
        <mat-radio-button
          [value]="option.value"
          [pfFocused]="$first ? field : null"
          [aria-describedby]="describedBy"
        >
          {{ option.label }}
        </mat-radio-button>
      }
    </mat-radio-group>
    @if (field.hint) {
      <mat-hint [id]="hintId">{{ field.hint }}</mat-hint>
    }
    <span class="preforms-field-live" aria-live="polite">
      @if (error) {
        <mat-error [id]="errorId">{{ error }}</mat-error>
      }
    </span>
  `,
  imports: [ReactiveFormsModule, MatRadioModule, MatFormFieldModule, FocusedDirective],
})
export class RadioFieldComponent extends BaseFieldComponent<
  FormControl,
  RadioField
> {
  get flatOptions() {
    return flattenOptions(this.field.options);
  }
}
