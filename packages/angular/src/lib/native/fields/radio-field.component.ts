import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { FocusedDirective } from "@preforms/angular/core";
import { DynamicFormElement } from "@preforms/angular/core";
import { BaseFieldComponent } from "@preforms/angular/core";
import { flattenOptions, RadioField } from "@preforms/ts";
import { CHOICE_STYLES } from "./native-styles";

@DynamicFormElement({ component: "radio" })
@Component({
  selector: "preforms-radio-field",
  styles: CHOICE_STYLES,
  template: `
    <fieldset class="preforms-choice-group" [attr.aria-busy]="busy || null">
    <legend class="preforms-radio-field-header">
      {{ field.label }}
    </legend>
    @for (option of flatOptions; track $index) {
      <label [class]="field.className">
        <input
          type="radio"
          [pfFocused]="$first ? field : null"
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
      }
    </span>
    </fieldset>
  `,
  imports: [ReactiveFormsModule, FocusedDirective],
})
export class RadioFieldComponent extends BaseFieldComponent<
  FormControl,
  RadioField
> {
  get flatOptions() {
    return flattenOptions(this.field.options);
  }
}
