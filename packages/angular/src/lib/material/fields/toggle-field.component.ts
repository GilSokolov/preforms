import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatSlideToggleModule } from "@angular/material/slide-toggle";
import { InputField } from "@preforms/ts";

import { DynamicFormElement, BaseFieldComponent, FocusedDirective } from "@preforms/angular/core";

@DynamicFormElement({ component: "toggle" })
@Component({
  selector: "preforms-mat-toggle",
  template: `
    <mat-slide-toggle
      [pfFocused]="field"
      [id]="field.id"
      [formControl]="control"
      [aria-describedby]="describedBy"
      (change)="emit('change')"
      >{{ field.label }}</mat-slide-toggle
    >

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
export class ToggleFieldComponent extends BaseFieldComponent<
  FormControl,
  InputField
> {}
