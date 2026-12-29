import { Component } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { MatChipsModule } from "@angular/material/chips";
import { ErrorStateMatcher, MatPseudoCheckboxModule } from "@angular/material/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatAutocompleteModule } from "@angular/material/autocomplete";
import {
  PreformsElement,
  AutocompleteFieldBase,
  MULTI_AUTOCOMPLETE_STYLES,
  FocusedDirective,
  } from "@preforms/angular/core";

import { flattenOptions } from "@preforms/ts";
import { IconSlotComponent } from "@preforms/angular/core";
import { DESCRIPTION_STYLES } from "./description-styles";

const MATERIAL_MULTI_STYLES = `
.preforms-multi mat-form-field {
  width: 100%;
}
/* The chips take the row; the padding keeps their touch targets from adding scrollbars. */
.preforms-multi-selection > .preforms-multi-chips {
  flex: 1;
  min-width: 0;
  overflow-x: hidden;
  padding-block: 0.5rem;
}
.preforms-multi-popup {
  top: var(--mat-form-field-container-height, 56px); /* under the box, not the hint line */
  background: var(--preforms-listbox-bg, var(--mat-sys-surface-container, Canvas));
  color: var(--preforms-listbox-color, var(--mat-sys-on-surface, CanvasText));
}
`;

/**
 * @example
 * ```ts
 * import { provideMaterialForms } from "@preforms/angular/material";
 * import { Autocomplete } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "autocomplete".
 * const providers = [provideMaterialForms()];
 * const fields = [new Autocomplete("country", ["Germany", "France"], { label: "Country" })];
 * ```
 */
@PreformsElement({ component: "autocomplete" })
@Component({
  selector: "preforms-mat-autocomplete",
  styles: [DESCRIPTION_STYLES, MULTI_AUTOCOMPLETE_STYLES, MATERIAL_MULTI_STYLES],
  template: `
    @if (field.multiple) {
      <div class="preforms-multi">
        @if (selected.length) {
          <div class="preforms-multi-selection">
            <mat-chip-set class="preforms-multi-chips" [attr.aria-label]="'Selected ' + field.label">
              @for (chip of selected; track chip.value) {
                <mat-chip class="preforms-chip" [disabled]="control.disabled">
                  <span class="preforms-chip-label">{{ chip.label }}</span>
                  @if (!locked) {
                    <button
                      matChipRemove
                      type="button"
                      class="preforms-chip-remove"
                      [attr.aria-label]="'Remove ' + chip.label"
                      (click)="remove(chip.value); box.focus()"
                    >
                      ×
                    </button>
                  }
                </mat-chip>
              }
            </mat-chip-set>
            @if (!locked) {
              <button type="button" class="preforms-multi-clear" (click)="clear(); box.focus()">Clear all</button>
            }
          </div>
        }
        @if (field.description) {
          <small class="preforms-field-description" preformsIconSlot="description" [field]="field" [id]="descriptionId">{{ field.description }}</small>
        }
        <div class="preforms-multi">
          <mat-form-field>
            <mat-label preformsIconSlot="label" [field]="field">{{ field.label }}</mat-label>
            <input
              #box
              matInput
              type="text"
              role="combobox"
              autocomplete="off"
              aria-autocomplete="list"
              [aria-describedby]="field.description ? descriptionId : ''"
              [preformsFocused]="field"
              [id]="field.id"
              [formControl]="search"
              [errorStateMatcher]="errorMatcher"
              [readonly]="isReadonly"
              [attr.aria-required]="field.required || null"
              [attr.aria-expanded]="expanded"
              [attr.aria-controls]="listId"
              [attr.aria-activedescendant]="activeId"
              (click)="open()"
              (input)="type($event)"
              (change)="$event.stopPropagation()"
              (keydown)="key($event)"
              (blur)="leave()"
            />
            <mat-hint preformsIconSlot="hint" [field]="field">{{ field.hint }}</mat-hint>
            <mat-error>{{ error }}</mat-error>
          </mat-form-field>
          <div class="preforms-multi-popup" [hidden]="!expanded" (mousedown)="$event.preventDefault()">
            <ul
              class="preforms-multi-list"
              role="listbox"
              aria-multiselectable="true"
              [id]="listId"
              [attr.aria-label]="field.label"
            >
              @for (option of filtered; track option.value) {
                <li
                  role="option"
                  class="preforms-multi-option"
                  [class.preforms-multi-active]="$index === activeIndex"
                  [id]="optionId($index)"
                  [attr.aria-selected]="isChosen(option.value)"
                  [attr.aria-disabled]="option.disabled || null"
                  (click)="toggle(option)"
                >
                  <mat-pseudo-checkbox
                    aria-hidden="true"
                    [state]="isChosen(option.value) ? 'checked' : 'unchecked'"
                    [disabled]="option.disabled"
                  />
                  {{ option.label }}
                </li>
              }
            </ul>
            @if (!filtered.length) {
              <div class="preforms-multi-empty">No matches</div>
            }
          </div>
        </div>
      </div>
    } @else {
    @if (field.description) {
      <small class="preforms-field-description" preformsIconSlot="description" [field]="field" [id]="descriptionId">{{ field.description }}</small>
    }
    <mat-form-field>
      <mat-label preformsIconSlot="label" [field]="field">{{ field.label }}</mat-label>
      <input
        matInput
        [aria-describedby]="field.description ? descriptionId : null"
        [preformsFocused]="field"
        [id]="field.id"
        [formControl]="control"
        [type]="field.type"
        [matAutocomplete]="auto"
        [matAutocompleteDisabled]="isReadonly"
        [readonly]="isReadonly"
      />
      <mat-autocomplete #auto="matAutocomplete" [displayWith]="displayLabel">
        @for (option of flatOptions; track $index) {
          <mat-option [value]="option.value">
            {{ option.label }}
          </mat-option>
        }
      </mat-autocomplete>
      <mat-hint preformsIconSlot="hint" [field]="field">{{ field.hint }}</mat-hint>
      <mat-error>{{ error }}</mat-error>
    </mat-form-field>
    }
  `,
  imports: [IconSlotComponent, 
    MatChipsModule,
    MatPseudoCheckboxModule,
    ReactiveFormsModule,
    MatAutocompleteModule,
    MatFormFieldModule,
    MatInputModule,
    FocusedDirective,
  ],
})
export class MatAutocompleteComponent extends AutocompleteFieldBase {
  /** The search box has its own control, so the field's error is what makes it invalid. */
  readonly errorMatcher: ErrorStateMatcher = { isErrorState: () => !!this.error };

  get flatOptions() {
    return flattenOptions(this.field.options);
  }

  /** The box shows an option's label; the control keeps its value. Text with no option shows as is. */
  readonly displayLabel = (value: unknown): string => {
    const option = this.flatOptions.find((o) => o.value === value);
    return option ? option.label : value == null ? "" : String(value);
  };
}
