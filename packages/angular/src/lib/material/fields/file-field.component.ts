import { Component } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";

import {
  AriaAttributesDirective,
  DynamicFormElement,
  FileFieldBase,
  FocusedDirective,
} from "@preforms/angular/core";

/**
 * Material file field: a read-only input that shows the chosen names, with a Browse button
 * (and a Clear button once something is chosen) driving a hidden native file input. The control
 * holds the chosen `File` (or `File[]` when the field is `multiple`).
 */
@DynamicFormElement({ component: "file" })
@Component({
  selector: "preforms-mat-file",
  template: `
    <mat-form-field [class]="['preforms-form-field', field.className]">
      @if (field.label) {
        <mat-label>{{ field.label }}</mat-label>
      }

      <input
        matInput
        readonly
        [pfFocused]="field"
        [id]="field.id + '-display'"
        [pfAria]="field.aria"
        [value]="names"
        [disabled]="control.disabled"
        [attr.aria-busy]="busy || null"
        [attr.placeholder]="field.placeholder"
        (click)="native.click()"
        (keydown.enter)="native.click(); $event.preventDefault()"
        (blur)="control.markAsTouched()"
      />

      <input
        #native
        hidden
        type="file"
        tabindex="-1"
        [id]="field.id"
        [name]="field.name"
        [attr.accept]="field.accept || null"
        [attr.multiple]="field.multiple ? '' : null"
        [disabled]="control.disabled || isReadonly"
        (change)="choose(native.files)"
      />

      @if (chosen.length && !control.disabled && !isReadonly) {
        <button matSuffix mat-button type="button" class="preforms-file-clear" (click)="clear()">
          Clear
        </button>
      }
      @if (!control.disabled && !isReadonly) {
        <button matSuffix mat-button type="button" class="preforms-file-browse" (click)="native.click()">
          Browse
        </button>
      }

      @if (field.hint) {
        <mat-hint [id]="hintId">{{ field.hint }}</mat-hint>
      }
      @if (error) {
        <mat-error [id]="errorId">{{ error }}</mat-error>
      }
    </mat-form-field>
  `,
  imports: [
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    AriaAttributesDirective,
    FocusedDirective,
  ],
})
export class FileFieldComponent extends FileFieldBase {
  /** The chosen file names, comma separated, for the read-only display input. */
  get names(): string {
    return this.chosen.map((f) => f.name).join(", ");
  }
}
