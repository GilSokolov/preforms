import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";

import { Toggle } from "@preforms/ts";
import { FocusedDirective } from "@preforms/angular/core";
import { PreformsElement } from "@preforms/angular/core";
import { BaseFieldComponent } from "@preforms/angular/core";
import { CHOICE_STYLES, TOGGLE_STYLES } from "./native-styles";

/**
 * An on/off switch: a checkbox with the `switch` role, holding a boolean.
 *
 * @example
 * ```ts
 * import { provideNativeForms } from "@preforms/angular/native";
 * import { Toggle } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "toggle".
 * const providers = [provideNativeForms()];
 * const fields = [new Toggle({ key: "notify", label: "Notify me" })];
 * ```
 */
@PreformsElement({ component: "toggle" })
@Component({
  selector: "preforms-toggle",
  styles: [CHOICE_STYLES, TOGGLE_STYLES],
  template: `
    <label [class]="['preforms-choice', 'preforms-toggle', field.className]">
      <input
        type="checkbox"
        role="switch"
        class="preforms-toggle-input"
        [formControl]="control"
        [preformsFocused]="field"
        [attr.aria-readonly]="isReadonly || null"
        [attr.aria-invalid]="error ? 'true' : null"
        [attr.aria-describedby]="describedBy"
      />
      <span class="preforms-toggle-label">{{ field.label }}</span>
      <span class="preforms-toggle-description">{{ field.description }}</span>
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
export class ToggleComponent extends BaseFieldComponent<FormControl, Toggle> {}
