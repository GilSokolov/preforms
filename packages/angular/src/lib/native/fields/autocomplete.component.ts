import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";

import { flattenOptions, InputField } from "@preforms/ts";

import { FocusedDirective } from "@preforms/angular/core";
import {
  AriaAttributesDirective,
  BaseFieldComponent,
  PreformsElement,
} from "@preforms/angular/core";

import { FORM_FIELD_IMPORTS } from "./form-field.component";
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
  styles: CONTROL_STYLES,
  template: `
    <preforms-form-field [field]="field" [control]="control" [error]="error">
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
        [attr.multiple]="field.multiple ? '' : null"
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
export class AutocompleteComponent extends BaseFieldComponent<
  FormControl,
  InputField
> {
  get flatOptions() {
    return flattenOptions(this.field.options);
  }

  get listName() {
    return this.field.options ? `${this.field.id}-list` : undefined;
  }
}
