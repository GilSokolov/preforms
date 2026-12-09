import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { FocusedDirective, IconSlotComponent } from "@preforms/angular/core";
import { PreformsElement } from "@preforms/angular/core";
import { BaseFieldComponent } from "@preforms/angular/core";
import { flattenOptions, Radio } from "@preforms/ts";
import { CHOICE_STYLES } from "./native-styles";

/**
 * @example
 * ```ts
 * import { provideNativeForms } from "@preforms/angular/native";
 * import { Radio } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "radio".
 * const providers = [provideNativeForms()];
 * const fields = [new Radio("size", ["S", "M", "L"])];
 * ```
 */
@PreformsElement({ component: "radio" })
@Component({
  selector: "preforms-radio",
  styles: CHOICE_STYLES,
  template: `
    <fieldset class="preforms-radio-group preforms-choice-group" [attr.aria-busy]="busy || null">
    <legend class="preforms-radio-field-header" preformsIconSlot="label" [field]="field">
      {{ field.label }}
    </legend>
    @for (option of flatOptions; track $index) {
      <label [class]="['preforms-choice', field.className]">
        <input
          type="radio"
          [preformsFocused]="$first ? field : null"
          [id]="$index === 0 ? field.id : field.id + '-' + $index"
          [name]="field.key"
          [value]="option.value"
          [formControl]="control"
          [attr.aria-invalid]="error ? 'true' : null"
          [attr.aria-describedby]="describedBy"
        />
        <span class="preforms-radio-label">{{ option.label }}</span>
        <span class="preforms-radio-description">{{ option.description }}</span>
      </label>
    }

    @if (field.hint) {
      <small class="preforms-field-hint" [id]="hintId">
        {{ field.hint }}
      </small>
    }

    <span class="preforms-field-live" aria-live="polite">
      @if (error) {
        <small class="preforms-field-error" [id]="errorId">
          {{ error }}
        </small>
      } @else if (checking) {
        <small class="preforms-field-checking">{{ checkingText }}</small>
      }
    </span>
    </fieldset>
  `,
  imports: [ReactiveFormsModule, FocusedDirective, IconSlotComponent],
})
export class RadioComponent extends BaseFieldComponent<
  FormControl,
  Radio
> {
  get flatOptions() {
    return flattenOptions(this.field.options);
  }
}
