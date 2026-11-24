import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";

import { CheckboxField } from "@preforms/ts";
import { FocusedDirective } from "@preforms/angular/core";
import { DynamicFormElement } from "@preforms/angular/core";
import { BaseFieldComponent } from "@preforms/angular/core";
import { CHOICE_STYLES } from "./native-styles";

@DynamicFormElement({ component: "checkbox" })
@Component({
  selector: "preforms-checkbox",
  styles: CHOICE_STYLES,
  template: `
    <label [class]="field.className">
      <input
        type="checkbox"
        [formControl]="control"
        [pfFocused]="field"
        [attr.aria-readonly]="isReadonly || null"
        [attr.aria-invalid]="error ? 'true' : null"
        [attr.aria-describedby]="describedBy"
      />
      <span class="preforms-checkbox-label">{{ field.label }}</span>
      <span class="preforms-checkbox-description">{{ field.description }}</span>
    </label>
    @if (field.hint) {
      <small class="preforms-field-hint" [id]="hintId">{{ field.hint }}</small>
    }
    <span class="preforms-field-live" aria-live="polite">
      @if (error) {
        <small class="preforms-field-error" [id]="errorId">{{ error }}</small>
      }
    </span>
  `,
  imports: [ReactiveFormsModule, FocusedDirective],
})
export class CheckboxComponent extends BaseFieldComponent<
  FormControl,
  CheckboxField<boolean>
> {}
