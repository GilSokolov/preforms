import { Component, DestroyRef, inject, OnInit, signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { FocusedDirective } from "@preforms/angular/core";
import { PreformsElement } from "@preforms/angular/core";
import { BaseFieldComponent } from "@preforms/angular/core";
import { flattenOptions, FieldEventType, isOptionGroup, Select } from "@preforms/ts";
import { FORM_FIELD_IMPORTS } from "./form-field.component";
import { CONTROL_STYLES } from "./native-styles";

/**
 * Angular picks a select's ControlValueAccessor from the template statically:
 * `select[multiple][formControl]` matches SelectMultipleControlValueAccessor,
 * which reads and writes arrays. A `[multiple]` binding counts as that
 * attribute being present, so a binding would hand every single select the
 * multiple accessor and turn its value into a one-element array. Hence the two
 * branches below: one carries a static `multiple`, the other carries none.
 *
 * @example
 * ```ts
 * import { provideNativeForms } from "@preforms/angular/native";
 * import { Select } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "select".
 * const providers = [provideNativeForms()];
 * const fields = [new Select("color", ["Red", "Blue"])];
 * ```
 */
@PreformsElement({ component: "select" })
@Component({
  selector: "preforms-select",
  styles: [
    CONTROL_STYLES,
    `
      .preforms-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 0.25rem;
        margin: 0 0 0.25rem;
        padding: 0;
        list-style: none;
      }
      .preforms-chip {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        padding-inline: 0.5rem;
        border-radius: 1rem;
        background: var(--preforms-chip-bg, #e8eaf0);
        color: var(--preforms-chip-color, #1a1a1a);
      }
      .preforms-chip-remove {
        border: 0;
        background: none;
        cursor: pointer;
        font: inherit;
        color: inherit;
      }
    `,
  ],
  template: `
    <preforms-form-field [field]="field" [control]="control" [error]="error">
      @if (field.chips && field.multiple && chips.length) {
        <ul class="preforms-chips">
          @for (chip of chips; track chip.value) {
            <li class="preforms-chip">
              <span class="preforms-chip-label">{{ chip.label }}</span>
              @if (!isReadonly && control.enabled) {
                <button
                  type="button"
                  class="preforms-chip-remove"
                  [attr.aria-label]="'Remove ' + chip.label"
                  (click)="remove(chip.value)"
                >
                  ×
                </button>
              }
            </li>
          }
        </ul>
      }
      @if (field.multiple) {
        <select
          [preformsFocused]="field"
          multiple
          [id]="field.id"
          [attr.name]="field.name"
          [attr.size]="field.size"
          [formControl]="control"
          class="preforms-select-field"
          [autofocus]="field.autofocus"
          [attr.autocomplete]="field.autocomplete"
          [attr.aria-readonly]="isReadonly || null"
        >
          @for (item of field.options; track $index) {
            @if (isOptionGroup(item)) {
              <optgroup [label]="item.label" [disabled]="item.disabled">
                @for (option of item.options; track $index) {
                  <option [ngValue]="option.value">{{ option.label }}</option>
                }
              </optgroup>
            } @else {
              <option [ngValue]="item.value">{{ item.label }}</option>
            }
          }
        </select>
      } @else {
        <select
          [preformsFocused]="field"
          [id]="field.id"
          [attr.name]="field.name"
          [attr.size]="field.size"
          preformsOwnValue
          [disabled]="control.disabled"
          class="preforms-select-field"
          [autofocus]="field.autofocus"
          [attr.autocomplete]="field.autocomplete"
          [attr.aria-readonly]="isReadonly || null"
          (change)="pick($event)"
          (blur)="control.markAsTouched()"
        >
          @for (item of field.options; track $index) {
            @if (isOptionGroup(item)) {
              <optgroup [label]="item.label" [disabled]="item.disabled">
                @for (option of item.options; track $index) {
                  <option [value]="option.value" [selected]="option.value === chosen">{{ option.label }}</option>
                }
              </optgroup>
            } @else {
              <option [value]="item.value" [selected]="item.value === chosen">{{ item.label }}</option>
            }
          }
        </select>
      }
    </preforms-form-field>
  `,
  imports: [ReactiveFormsModule, ...FORM_FIELD_IMPORTS, FocusedDirective],
})
export class SelectComponent
  extends BaseFieldComponent<FormControl, Select>
  implements OnInit
{
  /** Bumped on every value change, so the chips (read from the control) re-render. */
  private readonly changes = signal(0);
  private readonly lifetime = inject(DestroyRef);

  ngOnInit() {
    this.control.valueChanges
      .pipe(takeUntilDestroyed(this.lifetime))
      .subscribe(() => this.changes.update((n) => n + 1));
  }

  isOptionGroup = isOptionGroup;

  /**
   * The option the single select shows: the one equal to the control's value, else the
   * one whose text matches it (a served `"2"` for a numeric option `2`).
   */
  get chosen(): unknown {
    const options = flattenOptions(this.field.options);
    const value = this.control.value;
    const exact = options.find((o) => o.value === value);
    if (exact) return exact.value;
    return options.find((o) => value != null && String(o.value) === String(value))?.value;
  }

  /**
   * The single select writes the control itself instead of through a
   * ControlValueAccessor: the browser hands an option's value back as a string, so the
   * accessor would turn the number `2` into `'2'`. The DOM value stays plain
   * (`value="2"`), unlike `ngValue`, which rewrites it to `0: 2`.
   */
  protected pick(event: Event) {
    const select = event.target as HTMLSelectElement;
    const index = Array.from(select.querySelectorAll("option")).indexOf(select.selectedOptions[0]);
    const picked = flattenOptions(this.field.options)[index];
    this.control.setValue(picked ? picked.value : select.value);
    this.control.markAsDirty();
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
