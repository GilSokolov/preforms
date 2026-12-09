import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";

import { Checkbox } from "@preforms/ts";
import { FocusedDirective } from "@preforms/angular/core";
import { PreformsElement } from "@preforms/angular/core";
import { BaseFieldComponent } from "@preforms/angular/core";
import { CHOICE_STYLES } from "./native-styles";

/**
 * @example
 * ```ts
 * import { provideNativeForms } from "@preforms/angular/native";
 * import { Checkbox } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "checkbox".
 * const providers = [provideNativeForms()];
 * const fields = [new Checkbox({ key: "agree", label: "I agree" })];
 * ```
 */
@PreformsElement({ component: "checkbox" })
@Component({
  selector: "preforms-checkbox",
  styles: CHOICE_STYLES,
  template: `
    <label [class]="['preforms-choice', field.className]">
      <input
        type="checkbox"
        [formControl]="control"
        [preformsFocused]="field"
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
      } @else if (checking) {
        <small class="preforms-field-checking">{{ checkingText }}</small>
      }
    </span>
  `,
  imports: [ReactiveFormsModule, FocusedDirective],
})
export class CheckboxComponent extends BaseFieldComponent<
  FormControl,
  Checkbox<boolean>
> {}
