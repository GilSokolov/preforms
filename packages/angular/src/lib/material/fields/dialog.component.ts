import { CommonModule } from "@angular/common";
import { AfterViewInit, Component, ElementRef, ViewChild } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { MatInputModule } from "@angular/material/input";
import { Dialog } from "@preforms/ts";






import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";


import {
  Preforms,
  untilDestroyed,
  PreformsElement,
  BaseFieldComponent,
  PreformsSubmitEvent,
} from "@preforms/angular/core";

/**
 * @example
 * ```ts
 * import { provideMaterialForms } from "@preforms/angular/material";
 * import { Dialog, TextField } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "dialog".
 * const providers = [provideMaterialForms()];
 * const fields = [new Dialog({ key: "edit", label: "Edit", fields: [new TextField({ key: "note" })] })];
 * ```
 */
@PreformsElement({ component: "dialog" })
@Component({
  selector: "preforms-mat-dialog",
  styles: `
    .preforms-mat-dialog {
      border: none;
      border-radius: 12px;
      max-width: 90vw;
      box-shadow:
        0 11px 15px -7px rgba(0, 0, 0, 0.2),
        0 24px 38px 3px rgba(0, 0, 0, 0.14),
        0 9px 46px 8px rgba(0, 0, 0, 0.12);
      font-family: Roboto, sans-serif;
    }

    .preforms-mat-dialog::backdrop {
      background: rgba(0, 0, 0, 0.32);
    }

    .preforms-dialog-container {
      padding: 24px;
    }

    .preforms-dialog-title {
      margin: 0 0 16px 0;
      font-size: 20px;
      font-weight: 500;
    }

    .preforms-dialog-content {
      margin-bottom: 24px;
      color: rgba(0, 0, 0, 0.87);
    }

    .preforms-dialog-actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
    }
    .preforms-mat-dialog[open] {
      animation: dialogFadeIn 150ms ease-out;
    }

    @media (prefers-reduced-motion: reduce) {
      .preforms-mat-dialog[open] {
        animation: none;
      }
    }

    @media (forced-colors: active) {
      .preforms-mat-dialog {
        border: 1px solid CanvasText;
      }
    }

    @keyframes dialogFadeIn {
      from {
        opacity: 0;
        transform: scale(0.9);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }

    .preforms-dialog-close-btn {
      display: flex;
    }
    .preforms-dialog-close-icon {
      margin-inline-start: auto;
    }
  `,
  template: `
    <dialog
      #dialog
      [id]="field.id"
      [class]="[field.className, 'preforms-mat-dialog']"
      [ngStyle]="{ width: field.width || '500px' }"
    >
      @if (field.closeBtn) {
        <form class="preforms-dialog-close-btn" method="dialog">
          <button matIconButton class="preforms-dialog-close-icon">
            <mat-icon>close</mat-icon>
          </button>
        </form>
      }
      <div class="preforms-dialog-container">
        <preforms [fields]="field.fields" (submitted)="setValue($event)" />
      </div>
    </dialog>
  `,
  imports: [
    ReactiveFormsModule,
    Preforms,
    CommonModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
  ],
})
export class MatDialogComponent
  extends BaseFieldComponent<FormGroup, Dialog>
  implements AfterViewInit
{
  @ViewChild("dialog", { static: true })
  dialogRef!: ElementRef<HTMLDialogElement>;

  untilDestroyed = untilDestroyed();

  ngAfterViewInit() {
    this.control.statusChanges.pipe(this.untilDestroyed()).subscribe(() => {
      const dialog = this.dialogRef.nativeElement;
      this.control.disabled ? dialog.close() : dialog.showModal();
    });
  }

  setValue(data: PreformsSubmitEvent) {
    if (this.dialogRef.nativeElement.returnValue) {
      this.control.patchValue(data.data);
    }

    this.dialogRef.nativeElement.close();
  }
}
