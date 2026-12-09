import { CommonModule } from "@angular/common";
import { Component, ElementRef, ViewChild } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { Dialog, FormEventData, FormEventType } from "@preforms/ts";
import { PreformsElement, FormEvent } from "@preforms/angular/core";
import { Preforms } from "@preforms/angular/core";
import { BaseFieldComponent } from "@preforms/angular/core";

/**
 * @example
 * ```ts
 * import { provideNativeForms } from "@preforms/angular/native";
 * import { Dialog, TextField } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "dialog".
 * const providers = [provideNativeForms()];
 * const fields = [new Dialog({ key: "edit", label: "Edit", fields: [new TextField({ key: "note" })] })];
 * ```
 */
@PreformsElement({ component: "dialog" })
@Component({
  selector: "preforms-dialog",
  styles: `
    .preforms-dialog {
      border: 0;
      border-radius: var(--preforms-dialog-radius, var(--preforms-radius, 0.5rem));
      padding: 0;
      max-width: var(--preforms-dialog-width, min(90vw, 500px));
      background: var(--preforms-surface, Canvas);
      color: inherit;
      box-shadow: var(--preforms-shadow, 0 8px 24px rgb(0 0 0 / 0.2));
      max-height: 90vh;
      overflow: hidden;
    }

    .preforms-dialog-panel {
      display: flex;
      flex-direction: column;
      height: 100%;
      background: var(--preforms-surface, Canvas);
    }

    .preforms-dialog-header {
      display: flex;
      justify-content: flex-end;
      padding: var(--preforms-control-pad, 0.5rem);
    }

    .preforms-dialog-close-btn {
      width: 2rem;
      height: 2rem;
      border: 0;
      border-radius: var(--preforms-pill-radius, 999px);
      background: transparent;
      cursor: pointer;
      display: grid;
      place-items: center;
      color: inherit;
      font: inherit;
      line-height: 1;
    }

    .preforms-dialog-content {
      padding: var(--preforms-gap, 1rem);
      flex: 1;
      overflow: auto;
    }

    .preforms-dialog::backdrop {
      background: var(--preforms-backdrop, rgb(0 0 0 / 0.45));
    }

    /* Forced colors drop the shadow, which is all that outlines the dialog. */
    @media (forced-colors: active) {
      .preforms-dialog {
        border: 1px solid CanvasText;
      }
    }
  `,
  template: `
    <dialog
      #dialog
      [id]="field.id"
      [class]="['preforms-dialog', field.className]"
      [ngStyle]="{
        width: field.width || '350px',
        height: field.height || '250px',
      }"
    >
      <div class="preforms-dialog-panel">
        @if (field.closeBtn) {
          <div class="preforms-dialog-header">
            <button
              type="button"
              class="preforms-dialog-close-btn"
              aria-label="Close dialog"
              (click)="closeDialog()"
            >
              ✕
            </button>
          </div>
        }

        <div class="preforms-dialog-content">
          <preforms [fields]="field.fields" (submittedData)="submit($event)" />
        </div>
      </div>
    </dialog>
  `,
  imports: [ReactiveFormsModule, Preforms, CommonModule],
  host: { ngSkipHydration: "true" },
})
export class DialogComponent extends BaseFieldComponent<
  FormGroup,
  Dialog
> {
  @ViewChild("dialog") dialog!: ElementRef<HTMLDialogElement>;

  closeDialog(): void {
    this.dialog.nativeElement.close();
  }

  submit(data: { [key: string]: any }): void {
    this.control.patchValue(data);
    this.closeDialog();
  }

  @FormEvent(FormEventType.OPEN_DIALOG)
  private handleOpen(event: FormEventData): void {
    this.handleDialogEvent(event, "open");
  }

  @FormEvent(FormEventType.CLOSE_DIALOG)
  private handleClose(event: FormEventData): void {
    this.handleDialogEvent(event, "close");
  }

  private handleDialogEvent(
    event: FormEventData,
    action: "open" | "close",
  ): void {
    if (!("target" in event) || event.target !== this.field.id) return;

    const dialog = this.dialog.nativeElement;

    if (action === "open" && !dialog.open) {
      dialog.showModal();
    }

    if (action === "close" && dialog.open) {
      dialog.close();
    }
  }
}
