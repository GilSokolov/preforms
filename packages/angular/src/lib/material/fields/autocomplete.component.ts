import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatAutocompleteModule } from "@angular/material/autocomplete";
import {
  PreformsElement,
  BaseFieldComponent,
  FocusedDirective,
  } from "@preforms/angular/core";

import { flattenOptions, InputField } from "@preforms/ts";
import { IconSlotComponent } from "@preforms/angular/core";
import { DESCRIPTION_STYLES } from "./description-styles";

/**
 * @example
 * ```ts
 * import { provideMaterialForms } from "@preforms/angular/material";
 * import { Autocomplete } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "autocomplete".
 * const providers = [provideMaterialForms()];
 * const fields = [new Autocomplete("country", ["Germany", "France"], { label: "Country" })];
 * ```
 */
@PreformsElement({ component: "autocomplete" })
@Component({
  selector: "preforms-mat-autocomplete",
  styles: DESCRIPTION_STYLES,
  template: `
    @if (field.description) {
      <small class="preforms-field-description" preformsIconSlot="description" [field]="field" [id]="descriptionId">{{ field.description }}</small>
    }
    <mat-form-field>
      <mat-label preformsIconSlot="label" [field]="field">{{ field.label }}</mat-label>
      <input
        matInput
        [aria-describedby]="field.description ? descriptionId : null"
        [preformsFocused]="field"
        [id]="field.id"
        [formControl]="control"
        [type]="field.type"
        [matAutocomplete]="auto"
        [matAutocompleteDisabled]="isReadonly"
        [readonly]="isReadonly"
      />
      <mat-autocomplete #auto="matAutocomplete" [displayWith]="displayLabel">
        @for (option of flatOptions; track $index) {
          <mat-option [value]="option.value">
            {{ option.label }}
          </mat-option>
        }
      </mat-autocomplete>
      <mat-hint preformsIconSlot="hint" [field]="field">{{ field.hint }}</mat-hint>
      <mat-error>{{ error }}</mat-error>
    </mat-form-field>
  `,
  imports: [IconSlotComponent, 
    ReactiveFormsModule,
    MatAutocompleteModule,
    MatFormFieldModule,
    MatInputModule,
    FocusedDirective,
  ],
})
export class MatAutocompleteComponent extends BaseFieldComponent<
  FormControl,
  InputField
> {
  get flatOptions() {
    return flattenOptions(this.field.options);
  }

  /** The box shows an option's label; the control keeps its value. Text with no option shows as is. */
  readonly displayLabel = (value: unknown): string => {
    const option = this.flatOptions.find((o) => o.value === value);
    return option ? option.label : value == null ? "" : String(value);
  };
}
