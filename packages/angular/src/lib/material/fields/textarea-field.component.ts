import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";

import { DynamicFormElement, BaseFieldComponent, FocusedDirective } from "@preforms/angular/core";

import { TextareaField } from "@preforms/ts";

@DynamicFormElement({ component: "textarea" })
@Component({
  selector: "preforms-textarea",
  template: `
    <mat-form-field>
      <mat-label [attr.for]="field.key">{{ field.label }}</mat-label>
      <textarea
        matInput
        [pfFocused]="field"
        [id]="field.key"
        [attr.rows]="field.rows"
        [formControl]="control"
        [attr.aria-busy]="busy || null"
        [attr.placeholder]="field.placeholder"
      ></textarea>
      @if (field.hint) {
        <mat-hint>{{ field.hint }}</mat-hint>
      }
      @if (error) {
        <mat-error>{{ error }} </mat-error>
      }
    </mat-form-field>
  `,
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, FocusedDirective],
})
export class TextareaFieldComponent extends BaseFieldComponent<
  FormControl,
  TextareaField
> {}
