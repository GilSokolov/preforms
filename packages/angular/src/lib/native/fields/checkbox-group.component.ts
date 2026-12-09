import { Component, OnInit } from "@angular/core";
import { FormArray, FormControl } from "@angular/forms";

import { CheckboxGroup } from "@preforms/ts";
import { PreformsElement, FocusedDirective, IconSlotComponent } from "@preforms/angular/core";
import { BaseFieldComponent } from "@preforms/angular/core";
import { CHOICE_STYLES } from "./native-styles";

/**
 * @example
 * ```ts
 * import { provideNativeForms } from "@preforms/angular/native";
 * import { CheckboxGroup } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "checkbox-group".
 * const providers = [provideNativeForms()];
 * const fields = [new CheckboxGroup("toppings", ["Cheese", "Ham"])];
 * ```
 */
@PreformsElement({ component: "checkbox-group" })
@Component({
  selector: "preforms-checkbox-group",
  styles: CHOICE_STYLES,
  template: `
    <fieldset class="preforms-checkbox-group preforms-choice-group" [attr.aria-busy]="busy || null">
      <legend class="preforms-checkbox-group-header" preformsIconSlot="label" [field]="field">
        {{ field.label }}
      </legend>
      @for (option of field.fields; track $index; let i = $index) {
        <label [class]="['preforms-choice', field.className]">
          <input
            type="checkbox"
            [preformsFocused]="$first ? field : null"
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
        } @else if (checking) {
          <small class="preforms-field-checking">{{ checkingText }}</small>
        }
      </span>
    </fieldset>
  `,
  imports: [FocusedDirective, IconSlotComponent],
})
export class CheckboxGroupComponent
  extends BaseFieldComponent<FormArray, CheckboxGroup<string>>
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
