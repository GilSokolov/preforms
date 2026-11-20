import { Component } from "@angular/core";
import { FormArray, FormControl } from "@angular/forms";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { CheckboxGroupField } from "@preforms/ts";
import { DynamicFormElement, BaseFieldComponent, FocusedDirective } from "@preforms/angular/core";

// A fieldset groups the boxes for assistive tech; drop its default frame.
const CHOICE_GROUP_STYLES = `
.preforms-choice-group { border: 0; margin: 0; padding: 0; min-width: 0; }
.preforms-choice-group > legend { padding: 0; }
`;

@DynamicFormElement({ component: "checkbox-group" })
@Component({
  selector: "preforms-mat-checkbox-group",
  template: `
    <fieldset class="preforms-checkbox-group preforms-choice-group" [attr.aria-busy]="busy || null">
      <legend class="preforms-checkbox-group-header">
        {{ field.label }}
      </legend>
      @for (option of field.fields; track $index; let i = $index) {
        <mat-checkbox
          [pfFocused]="$first ? field : null"
          [value]="option.value"
          (change)="update($event.checked, i, option.value)"
        >
          {{ option.label }}
        </mat-checkbox>
      }
    </fieldset>
  `,
  styles: CHOICE_GROUP_STYLES,
  imports: [MatCheckboxModule, FocusedDirective],
})
export class CheckboxGroupFieldComponent extends BaseFieldComponent<
  FormArray,
  CheckboxGroupField
> {
  update(checked: boolean, i: number, value: any) {
    if (checked) {
      this.control.push(new FormControl(value));
    } else {
      this.control.removeAt(i);
    }
  }
}
