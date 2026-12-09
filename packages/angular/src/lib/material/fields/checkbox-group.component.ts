import { Component } from "@angular/core";
import { FormArray, FormControl } from "@angular/forms";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatFormFieldModule } from "@angular/material/form-field";
import { CheckboxGroup } from "@preforms/ts";
import { PreformsElement, BaseFieldComponent, FocusedDirective, IconSlotComponent } from "@preforms/angular/core";
import { DESCRIPTION_STYLES } from "./description-styles";

// A fieldset groups the boxes for assistive tech; drop its default frame.
const CHOICE_GROUP_STYLES = `
.preforms-choice-group { border: 0; margin: 0; padding: 0; min-width: 0; }
.preforms-choice-group > legend { padding: 0; }
`;

/**
 * @example
 * ```ts
 * import { provideMaterialForms } from "@preforms/angular/material";
 * import { CheckboxGroup } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "checkbox-group".
 * const providers = [provideMaterialForms()];
 * const fields = [new CheckboxGroup("toppings", ["Cheese", "Ham"])];
 * ```
 */
@PreformsElement({ component: "checkbox-group" })
@Component({
  selector: "preforms-mat-checkbox-group",
  template: `
    <fieldset class="preforms-checkbox-group preforms-choice-group" [attr.aria-busy]="busy || null">
      <legend class="preforms-checkbox-group-header" preformsIconSlot="label" [field]="field">
        {{ field.label }}
      </legend>
      @if (field.description) {
        <small class="preforms-field-description" [id]="descriptionId">{{ field.description }}</small>
      }
      @for (option of field.fields; track $index; let i = $index) {
        <mat-checkbox [attr.inert]="isReadonly ? '' : null" [attr.aria-readonly]="isReadonly || null"
          [preformsFocused]="$first ? field : null"
          [value]="option.value"
          [aria-describedby]="describedBy"
          (change)="update($event.checked, i, option.value)"
        >
          {{ option.label }}
        </mat-checkbox>
      }
      @if (field.hint) {
        <mat-hint [id]="hintId">{{ field.hint }}</mat-hint>
      }
      <span class="preforms-field-live" aria-live="polite">
        @if (error) {
          <mat-error [id]="errorId">{{ error }}</mat-error>
        }
      </span>
    </fieldset>
  `,
  styles: [CHOICE_GROUP_STYLES, DESCRIPTION_STYLES],
  imports: [MatCheckboxModule, MatFormFieldModule, FocusedDirective, IconSlotComponent],
})
export class MatCheckboxGroupComponent extends BaseFieldComponent<
  FormArray,
  CheckboxGroup
> {
  update(checked: boolean, i: number, value: any) {
    if (checked) {
      this.control.push(new FormControl(value));
    } else {
      this.control.removeAt(i);
    }
  }
}
