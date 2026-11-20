import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { DynamicFormElement } from "@preforms/angular/core";
import { BaseFieldComponent } from "@preforms/angular/core";
import { flattenOptions, RadioField } from "@preforms/ts";
import { CHOICE_STYLES } from "./native-styles";

@DynamicFormElement({ component: "radio" })
@Component({
  selector: "preforms-radio-field",
  styles: CHOICE_STYLES,
  template: `
    <strong class="preforms-radio-field-header">
      {{ field.label }}
    </strong>
    @for (option of flatOptions; track $index) {
      <label [class]="field.className">
        <input
          type="radio"
          [id]="field.id"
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
      <small class="preforms-field-hint" [id]="field.id + '-hint'">
        {{ field.hint }}
      </small>
    }

    @if (error) {
      <small
        class="preforms-field-error"
        [id]="field.id + '-error'"
        aria-live="polite"
      >
        {{ error }}
      </small>
    }
  `,
  imports: [ReactiveFormsModule],
})
export class RadioFieldComponent extends BaseFieldComponent<
  FormControl,
  RadioField
> {
  get describedBy() {
    const ids = [
      this.field.hint ? `${this.field.id}-hint` : undefined,
      this.error ? `${this.field.id}-error` : undefined,
    ].filter(Boolean);
    return ids.length ? ids.join(" ") : null;
  }

  get flatOptions() {
    return flattenOptions(this.field.options);
  }
}
