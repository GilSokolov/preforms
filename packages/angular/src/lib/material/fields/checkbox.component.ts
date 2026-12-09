import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { PreformsElement, BaseFieldComponent, FocusedDirective } from "@preforms/angular/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { DESCRIPTION_STYLES } from "./description-styles";

/**
 * @example
 * ```ts
 * import { provideMaterialForms } from "@preforms/angular/material";
 * import { Checkbox } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "checkbox".
 * const providers = [provideMaterialForms()];
 * const fields = [new Checkbox({ key: "agree", label: "I agree" })];
 * ```
 */
@PreformsElement({ component: "checkbox" })
@Component({
  selector: "preforms-mat-checkbox",
  styles: DESCRIPTION_STYLES,
  template: `
    <mat-checkbox [attr.inert]="isReadonly ? '' : null" [attr.aria-readonly]="isReadonly || null" [formControl]="control" [preformsFocused]="field" [aria-describedby]="describedBy">{{ field.label }}</mat-checkbox>

    @if (field.description) {
      <small class="preforms-field-description" [id]="descriptionId">{{ field.description }}</small>
    }
    @if (field.hint) {
      <mat-hint [id]="hintId">{{ field.hint }}</mat-hint>
    }
    <span class="preforms-field-live" aria-live="polite">
      @if (error) {
        <mat-error [id]="errorId">{{ error }}</mat-error>
      }
    </span>
  `,
  imports: [ReactiveFormsModule, MatFormFieldModule, MatCheckboxModule, FocusedDirective],
})
export class MatCheckboxComponent extends BaseFieldComponent<FormControl> {}
