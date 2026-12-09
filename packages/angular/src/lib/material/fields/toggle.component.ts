import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatSlideToggleModule } from "@angular/material/slide-toggle";
import { InputField } from "@preforms/ts";

import { PreformsElement, BaseFieldComponent, FocusedDirective } from "@preforms/angular/core";
import { DESCRIPTION_STYLES } from "./description-styles";

/**
 * @example
 * ```ts
 * import { provideMaterialForms } from "@preforms/angular/material";
 * import { Toggle } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "toggle".
 * const providers = [provideMaterialForms()];
 * const fields = [new Toggle({ key: "notify", label: "Notify me" })];
 * ```
 */
@PreformsElement({ component: "toggle" })
@Component({
  selector: "preforms-mat-toggle",
  styles: DESCRIPTION_STYLES,
  template: `
    <mat-slide-toggle [attr.inert]="isReadonly ? '' : null" [attr.aria-readonly]="isReadonly || null"
      [preformsFocused]="field"
      [id]="field.id"
      [formControl]="control"
      [aria-describedby]="describedBy"
      (change)="emit('change')"
      >{{ field.label }}</mat-slide-toggle
    >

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

  imports: [ReactiveFormsModule, MatFormFieldModule, MatSlideToggleModule, FocusedDirective],
})
export class MatToggleComponent extends BaseFieldComponent<
  FormControl,
  InputField
> {}
