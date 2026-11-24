import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { DynamicFormElement, BaseFieldComponent, FocusedDirective } from "@preforms/angular/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatCheckboxModule } from "@angular/material/checkbox";

@DynamicFormElement({ component: "checkbox" })
@Component({
  selector: "preforms-mat-checkbox",
  template: `
    <mat-checkbox [formControl]="control" [pfFocused]="field" [aria-describedby]="describedBy">{{ field.label }}</mat-checkbox>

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
export class CheckboxFieldComponent extends BaseFieldComponent<FormControl> {}
