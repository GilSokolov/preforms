import { Component, DestroyRef, inject, OnInit, ViewChild } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { FormControl } from "@angular/forms";
import { FileField, FileFieldValue } from "@preforms/ts";
import { BaseFieldComponent } from "./base-field.component";

/**
 * What the native and Material file fields share. The control holds the chosen `File` (or
 * `File[]` when the field is `multiple`), not the fake path a bound file input would give. A file
 * input cannot be given a value, so a value set from outside (a reset, `[value]`) clears the
 * native input, which the template marks `#native`.
 *
 * @example
 * ```ts
 * import { Component } from "@angular/core";
 * import { FileFieldBase, PreformsElement } from "@preforms/angular/core";
 *
 * @PreformsElement({ component: "file" })
 * @Component({ selector: "app-file", template: `<input type="file" (change)="pick($event)" />` })
 * export class MyFileComponent extends FileFieldBase {}
 * ```
 */
@Component({ selector: "preforms-file-base", template: `` })
export abstract class FileFieldBase
  extends BaseFieldComponent<FormControl<FileFieldValue>, FileField>
  implements OnInit
{
  @ViewChild("native") private native?: { nativeElement: HTMLInputElement };
  private readonly lifetime = inject(DestroyRef);

  ngOnInit() {
    this.control.valueChanges.pipe(takeUntilDestroyed(this.lifetime)).subscribe(() => {
      if (!this.chosen.length && this.native) this.native.nativeElement.value = "";
    });
  }

  /** The chosen files as a list, whether the field is single or `multiple`. */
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
