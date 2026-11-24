import { Component, OnInit } from "@angular/core";
import { FormArray, FormControl } from "@angular/forms";

import { CheckboxGroupField } from "@preforms/ts";
import { DynamicFormElement, FocusedDirective } from "@preforms/angular/core";
import { BaseFieldComponent } from "@preforms/angular/core";
import { CHOICE_STYLES } from "./native-styles";

@DynamicFormElement({ component: "checkbox-group" })
@Component({
  selector: "preforms-checkbox-group",
  styles: CHOICE_STYLES,
  template: `
    <fieldset class="preforms-checkbox-group preforms-choice-group" [attr.aria-busy]="busy || null">
      <legend class="preforms-checkbox-group-header">
        {{ field.label }}
      </legend>
      @for (option of field.fields; track $index; let i = $index) {
        <label [class]="field.className">
          <input
            type="checkbox"
            [pfFocused]="$first ? field : null"
            [value]="option.value"
            (change)="update($event.target)"
            [checked]="isSelected(option.value)"
            [attr.aria-invalid]="error ? 'true' : null"
            [attr.aria-describedby]="describedBy"
          />
          <span class="preforms-checkbox-label">{{ option.label }}</span>
          <span class="preforms-checkbox-description">{{
            option.description
          }}</span>
        </label>
      }
      @if (field.hint) {
        <small class="preforms-field-hint" [id]="hintId">{{ field.hint }}</small>
      }
      <span class="preforms-field-live" aria-live="polite">
        @if (error) {
          <small class="preforms-field-error" [id]="errorId">{{ error }}</small>
        }
      </span>
    </fieldset>
  `,
  imports: [FocusedDirective],
})
export class CheckboxGroupFieldComponent
  extends BaseFieldComponent<FormArray, CheckboxGroupField<string>>
  implements OnInit
{
  ngOnInit(): void {
    if (this.field.value) {
      this.field.value.forEach((value) =>
        this.control.push(new FormControl(value)),
      );
    }
  }

  update(checkbox: HTMLInputElement) {
    if (checkbox.checked) {
      this.control.push(new FormControl(checkbox.value));
    } else {
      this.control.removeAt(this.control.value.indexOf(checkbox.value));
    }
  }

  isSelected(value: any) {
    return this.control.value.includes(value);
  }
}
