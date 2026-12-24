import { Component, DestroyRef, inject, OnInit, signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatChipsModule } from "@angular/material/chips";
import { MatSelectModule } from "@angular/material/select";
import { flattenOptions, FieldEventType, isOptionGroup, Select } from "@preforms/ts";
import { PreformsElement, BaseFieldComponent, FocusedDirective } from "@preforms/angular/core";
import { IconSlotComponent } from "@preforms/angular/core";
import { DESCRIPTION_STYLES } from "./description-styles";

/**
 * @example
 * ```ts
 * import { provideMaterialForms } from "@preforms/angular/material";
 * import { Select } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "select".
 * const providers = [provideMaterialForms()];
 * const fields = [new Select("color", ["Red", "Blue"])];
 * ```
 */
@PreformsElement({ component: "select" })
@Component({
  selector: "preforms-mat-select",
  styles: DESCRIPTION_STYLES,
  template: `
    @if (field.chips && field.multiple && chips.length) {
      <mat-chip-set [attr.aria-label]="field.label">
        @for (chip of chips; track chip.value) {
          <mat-chip class="preforms-chip" [disabled]="control.disabled">
            <span class="preforms-chip-label">{{ chip.label }}</span>
            @if (!isReadonly && control.enabled) {
              <button
                matChipRemove
                type="button"
                class="preforms-chip-remove"
                [attr.aria-label]="'Remove ' + chip.label"
                (click)="remove(chip.value)"
              >
                ×
              </button>
            }
          </mat-chip>
        }
      </mat-chip-set>
    }
    @if (field.description) {
      <small class="preforms-field-description" preformsIconSlot="description" [field]="field" [id]="descriptionId">{{ field.description }}</small>
    }
    <mat-form-field>
      <mat-label preformsIconSlot="label" [field]="field">{{ field.label }}</mat-label>
      <mat-select [attr.inert]="isReadonly ? '' : null" [attr.aria-readonly]="isReadonly || null"
        [aria-describedby]="field.description ? descriptionId : null"
        [preformsFocused]="field"
        [formControl]="control"
        [attr.aria-busy]="busy || null"
        [multiple]="!!field.multiple"
        [compareWith]="sameValue"
        [placeholder]="field.multiple ? '' : (field.placeholder ?? '')"
        (selectionChange)="emit('change')"
      >
        @for (item of field.options; track $index) {
          @if (isOptionGroup(item)) {
            <mat-optgroup [label]="item.label" [disabled]="item.disabled">
              @for (option of item.options; track $index) {
                <mat-option [value]="option.value">{{ option.label }}</mat-option>
              }
            </mat-optgroup>
          } @else {
            <mat-option [value]="item.value">{{ item.label }}</mat-option>
          }
        }
      </mat-select>
      @if (field.hint) {
        <mat-hint preformsIconSlot="hint" [field]="field">{{ field.hint }}</mat-hint>
      }
      @if (error) {
        <mat-error>{{ error }}</mat-error>
      }
    </mat-form-field>
  `,
  imports: [IconSlotComponent, MatChipsModule, MatSelectModule, MatFormFieldModule, ReactiveFormsModule, FocusedDirective],
})
export class MatSelectComponent
  extends BaseFieldComponent<FormControl, Select>
  implements OnInit
{
  isOptionGroup = isOptionGroup;

  /** A single select also matches a value by its text (a served `"2"` for the option `2`). */
  protected readonly sameValue = (option: unknown, value: unknown): boolean =>
    option === value ||
    (!this.field.multiple && option != null && value != null && String(option) === String(value));

  /** Bumped on every value change, so the chips (read from the control) re-render. */
  private readonly changes = signal(0);
  private readonly lifetime = inject(DestroyRef);

  ngOnInit() {
    this.control.valueChanges
      .pipe(takeUntilDestroyed(this.lifetime))
      .subscribe(() => this.changes.update((n) => n + 1));
  }

  /** The chosen values with their labels; a value with no matching option shows as itself. */
  get chips(): { value: unknown; label: string }[] {
    this.changes();
    const chosen: unknown[] = Array.isArray(this.control.value) ? this.control.value : [];
    const labels = new Map(flattenOptions(this.field.options).map((o) => [o.value, o.label]));
    return chosen.map((value) => ({ value, label: String(labels.get(value as never) ?? value) }));
  }

  remove(value: unknown) {
    this.control.setValue(this.chips.filter((c) => c.value !== value).map((c) => c.value));
    this.control.markAsDirty();
    this.emit(FieldEventType.CHANGE);
  }
}
