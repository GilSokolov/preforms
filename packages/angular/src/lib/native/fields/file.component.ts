import { Component } from "@angular/core";

import { FileFieldBase } from "@preforms/angular/core";
import { FocusedDirective } from "@preforms/angular/core";
import { PreformsElement } from "@preforms/angular/core";
import { AriaAttributesDirective } from "@preforms/angular/core";
import { FORM_FIELD_IMPORTS } from "./form-field.component";
import { CONTROL_STYLES } from "./native-styles";

/**
 * Native `<input type="file">`. The control holds the chosen `File` (or `File[]` when the field
 * is `multiple`); the chosen names are listed under the input with a Clear button.
 *
 * @example
 * ```ts
 * import { provideNativeForms } from "@preforms/angular/native";
 * import { FileField } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "file".
 * const providers = [provideNativeForms()];
 * const fields = [new FileField({ key: "cv", label: "CV", accept: ".pdf" })];
 * ```
 */
@PreformsElement({ component: "file" })
@Component({
  selector: "preforms-file",
  styles: CONTROL_STYLES,
  template: `
    <preforms-form-field [field]="field" [control]="control" [error]="error">
      <input
        #native
        type="file"
        [preformsFocused]="field"
        [id]="field.id"
        [name]="field.name"
        [preformsAria]="field.aria"
        class="preforms-input"
        [attr.accept]="field.accept || null"
        [attr.multiple]="field.multiple ? '' : null"
        [disabled]="control.disabled || isReadonly"
        (change)="choose(native.files)"
        (blur)="control.markAsTouched()"
      />

      @if (chosen.length) {
        <ul class="preforms-file-list">
          @for (file of chosen; track $index) {
            <li class="preforms-file-name">{{ file.name }}</li>
          }
        </ul>
        @if (!control.disabled && !isReadonly) {
          <button type="button" class="preforms-file-clear" (click)="clear()">Clear</button>
        }
      }
    </preforms-form-field>
  `,
  imports: [...FORM_FIELD_IMPORTS, AriaAttributesDirective, FocusedDirective],
})
export class FileComponent extends FileFieldBase {}
