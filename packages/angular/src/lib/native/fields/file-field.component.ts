import { Component, DestroyRef, inject, OnInit, ViewChild } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { FormControl } from "@angular/forms";

import { FileField, FileFieldValue } from "@preforms/ts";
import { FocusedDirective } from "@preforms/angular/core";
import { DynamicFormElement } from "@preforms/angular/core";
import { AriaAttributesDirective } from "@preforms/angular/core";
import { BaseFieldComponent } from "@preforms/angular/core";
import { FORM_FIELD_IMPORTS } from "./form-field.component";
import { CONTROL_STYLES } from "./native-styles";

/**
 * Native `<input type="file">`. The control holds the chosen `File` (or `File[]` when the field
 * is `multiple`), not the fake path a bound file input would give. A file input cannot be given
 * a value, so a value set from outside (a reset, `[value]`) clears the native input and the
 * chosen names are listed under it.
 */
@DynamicFormElement({ component: "file" })
@Component({
  selector: "preforms-file",
  styles: CONTROL_STYLES,
  template: `
    <preforms-form-field [field]="field" [control]="control" [error]="error">
      <input
        #native
        type="file"
        [pfFocused]="field"
        [id]="field.id"
        [name]="field.name"
        [pfAria]="field.aria"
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
export class FileFieldComponent
  extends BaseFieldComponent<FormControl<FileFieldValue>, FileField>
  implements OnInit
{
  @ViewChild("native") private native?: { nativeElement: HTMLInputElement };
  private readonly lifetime = inject(DestroyRef);

  ngOnInit() {
    // Empty from outside (reset, a patch): the native input still shows the old name.
    this.control.valueChanges.pipe(takeUntilDestroyed(this.lifetime)).subscribe(() => {
      if (!this.chosen.length && this.native) this.native.nativeElement.value = "";
    });
  }

  get chosen(): File[] {
    const value = this.control.value;
    return Array.isArray(value) ? value : value ? [value] : [];
  }

  choose(files: FileList | null) {
    const list = Array.from(files ?? []);
    this.control.setValue(this.field.multiple ? list : (list[0] ?? null));
    this.control.markAsDirty();
    this.control.markAsTouched();
  }

  clear() {
    this.control.setValue(this.field.multiple ? [] : null);
    this.control.markAsDirty();
  }
}
