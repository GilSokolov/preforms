import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { DynamicFormElement, BaseFieldComponent, FocusedDirective } from "@preforms/angular/core";
import { MatRadioModule } from "@angular/material/radio";
import { flattenOptions, RadioField } from "@preforms/ts";

@DynamicFormElement({ component: "radio" })
@Component({
  selector: "preforms-mat-radio",
  template: `
    <mat-radio-group [formControl]="control">
      @for (option of flatOptions; track $index) {
        <mat-radio-button [value]="option.value" [pfFocused]="$first ? field : null">
          {{ option.label }}
        </mat-radio-button>
      }
    </mat-radio-group>
  `,
  imports: [ReactiveFormsModule, MatRadioModule, FocusedDirective],
})
export class RadioFieldComponent extends BaseFieldComponent<
  FormControl,
  RadioField
> {
  get flatOptions() {
    return flattenOptions(this.field.options);
  }
}
