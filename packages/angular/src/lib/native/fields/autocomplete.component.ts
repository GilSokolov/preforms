import { Component } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";

import { flattenOptions } from "@preforms/ts";

import { FocusedDirective } from "@preforms/angular/core";
import {
  AriaAttributesDirective,
  AutocompleteFieldBase,
  MULTI_AUTOCOMPLETE_STYLES,
  PreformsElement,
} from "@preforms/angular/core";

import { FORM_FIELD_IMPORTS } from "./form-field.component";
import { CHIP_STYLES } from "./chip-styles";
import { CONTROL_STYLES } from "./native-styles";
import { OptionLabelsDirective } from "./option-labels.directive";

/**
 * @example
 * ```ts
 * import { provideNativeForms } from "@preforms/angular/native";
 * import { Autocomplete } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "autocomplete".
 * const providers = [provideNativeForms()];
 * const fields = [new Autocomplete("country", ["Germany", "France"], { label: "Country" })];
 * ```
 */
@PreformsElement({ component: "autocomplete" })
@Component({
  selector: "preforms-autocomplete",
  styles: [CONTROL_STYLES, CHIP_STYLES, MULTI_AUTOCOMPLETE_STYLES],
  template: `
    <preforms-form-field [field]="field" [control]="control" [error]="error">
      @if (field.multiple) {
        <div class="preforms-multi">
          @if (selected.length) {
            <div class="preforms-multi-selection">
              <ul class="preforms-chips preforms-multi-chips" [attr.aria-label]="'Selected ' + field.label">
                @for (chip of selected; track chip.value) {
                  <li class="preforms-chip">
                    <span class="preforms-chip-label">{{ chip.label }}</span>
                    @if (!locked) {
                      <button
                        type="button"
                        class="preforms-chip-remove"
                        [attr.aria-label]="'Remove ' + chip.label"
                        (click)="remove(chip.value); box.focus()"
                      >
                        ×
                      </button>
                    }
                  </li>
                }
              </ul>
              @if (!locked) {
                <button type="button" class="preforms-multi-clear" (click)="clear(); box.focus()">Clear all</button>
              }
            </div>
          }
          <div class="preforms-multi">
            <input
              #box
              type="text"
              role="combobox"
              autocomplete="off"
              aria-autocomplete="list"
              class="preforms-input"
              [preformsFocused]="field"
              [id]="field.id"
              [preformsAria]="field.aria"
              [formControl]="search"
              [readonly]="isReadonly"
              [attr.placeholder]="field.placeholder"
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
                    <span class="preforms-multi-check" aria-hidden="true">{{ isChosen(option.value) ? "✓" : "" }}</span>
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
      <input
        [preformsFocused]="field"
        [id]="field.id"
        [type]="field.type || 'text'"
        [name]="field.name"
        [preformsAria]="field.aria"
        [attr.list]="listName"
        [formControl]="control"
        [preformsOptionLabels]="flatOptions"
        class="preforms-input"
        [attr.spellcheck]="field.spellcheck"
        [attr.placeholder]="field.placeholder"
        [attr.autocomplete]="field.autocomplete"
      />

      @if (field.options) {
        <datalist class="preforms-datalist" [id]="listName">
          @for (item of flatOptions; track $index) {
            <option class="preforms-datalist-option" [value]="item.label"></option>
          }
        </datalist>
      }
      }
    </preforms-form-field>
  `,
  imports: [
    ...FORM_FIELD_IMPORTS,
    ReactiveFormsModule,
    AriaAttributesDirective,
    FocusedDirective,
    OptionLabelsDirective,
  ],
})
export class AutocompleteComponent extends AutocompleteFieldBase {
  get flatOptions() {
    return flattenOptions(this.field.options);
  }

  get listName() {
    return this.field.options ? `${this.field.id}-list` : undefined;
  }
}
