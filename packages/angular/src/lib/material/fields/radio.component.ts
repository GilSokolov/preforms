import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { PreformsElement, BaseFieldComponent, FocusedDirective } from "@preforms/angular/core";
import { MatRadioModule } from "@angular/material/radio";
import { MatFormFieldModule } from "@angular/material/form-field";
import { flattenOptions, Radio } from "@preforms/ts";
import { DESCRIPTION_STYLES } from "./description-styles";

/**
 * @example
 * ```ts
 * import { provideMaterialForms } from "@preforms/angular/material";
 * import { Radio } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "radio".
 * const providers = [provideMaterialForms()];
 * const fields = [new Radio("size", ["S", "M", "L"])];
 * ```
 */
@PreformsElement({ component: "radio" })
@Component({
  selector: "preforms-mat-radio",
  styles: DESCRIPTION_STYLES,
  template: `
    @if (field.description) {
      <small class="preforms-field-description" [id]="descriptionId">{{ field.description }}</small>
    }
    <mat-radio-group [attr.inert]="isReadonly ? '' : null" [attr.aria-readonly]="isReadonly || null"
      [formControl]="control"
      [attr.aria-invalid]="error ? 'true' : null"
      [attr.aria-describedby]="describedBy"
    >
      @for (option of flatOptions; track $index) {
        <mat-radio-button
          [value]="option.value"
          [preformsFocused]="$first ? field : null"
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
export class MatRadioComponent extends BaseFieldComponent<
  FormControl,
  Radio
> {
  get flatOptions() {
    return flattenOptions(this.field.options);
  }
}
