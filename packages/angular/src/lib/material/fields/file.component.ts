import { Component, DoCheck } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { ErrorStateMatcher } from "@angular/material/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";

import {
  AriaAttributesDirective,
  PreformsElement,
  FileFieldBase,
  FocusedDirective } from "@preforms/angular/core";
import { IconSlotComponent } from "@preforms/angular/core";
import { DESCRIPTION_STYLES } from "./description-styles";

/**
 * Material file field: a read-only input that shows the chosen names, with a Browse button
 * (and a Clear button once something is chosen) driving a hidden native file input. The control
 * holds the chosen `File` (or `File[]` when the field is `multiple`).
 *
 * @example
 * ```ts
 * import { provideMaterialForms } from "@preforms/angular/material";
 * import { FileField } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "file".
 * const providers = [provideMaterialForms()];
 * const fields = [new FileField({ key: "cv", label: "CV", accept: ".pdf" })];
 * ```
 */
@PreformsElement({ component: "file" })
@Component({
  selector: "preforms-mat-file",
  styles: DESCRIPTION_STYLES,
  template: `
    @if (field.description) {
      <small class="preforms-field-description" preformsIconSlot="description" [field]="field" [id]="descriptionId">{{ field.description }}</small>
    }
    <mat-form-field [class]="['preforms-form-field', field.className]">
      @if (field.label) {
        <mat-label preformsIconSlot="label" [field]="field">{{ field.label }}</mat-label>
      }

      <input
        matInput
        [aria-describedby]="field.description ? descriptionId : null"
        readonly
        [preformsFocused]="field"
        [id]="field.id + '-display'"
        [preformsAria]="field.aria"
        [formControl]="display"
        [errorStateMatcher]="matcher"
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
        <mat-hint [id]="hintId" preformsIconSlot="hint" [field]="field">{{ field.hint }}</mat-hint>
      }
      @if (error) {
        <mat-error [id]="errorId">{{ error }}</mat-error>
      }
    </mat-form-field>
  `,
  imports: [IconSlotComponent, MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    AriaAttributesDirective,
    FocusedDirective,
  ],
})
export class MatFileComponent extends FileFieldBase implements DoCheck {
  /**
   * What the read-only input is bound to: the chosen names, and the control's disabled state.
   * `matInput` only tracks an error state when it has a control, and the real control holds
   * `File` objects that a text input cannot show.
   */
  readonly display = new FormControl("", { nonNullable: true });

  /**
   * The display input has no control of its own, so the form field would never enter its error
   * state. This follows the field's own error, which respects the form's error timing.
   */
  readonly matcher: ErrorStateMatcher = { isErrorState: () => !!this.error };

  ngDoCheck() {
    const names = this.names;
    if (this.display.value !== names) this.display.setValue(names, { emitEvent: false });
    if (this.control.disabled !== this.display.disabled) {
      if (this.control.disabled) this.display.disable({ emitEvent: false });
      else this.display.enable({ emitEvent: false });
    }
  }

  /** The chosen file names, comma separated, for the read-only display input. */
  get names(): string {
    return this.chosen.map((f) => f.name).join(", ");
  }
}
