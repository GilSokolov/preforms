import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";

import { flattenOptions, InputField } from "@preforms/ts";
import { FocusedDirective } from "@preforms/angular/core";
import { PreformsElement } from "@preforms/angular/core";
import { AriaAttributesDirective } from "@preforms/angular/core";
import { BaseFieldComponent } from "@preforms/angular/core";
import { FORM_FIELD_IMPORTS } from "./form-field.component";
import { CONTROL_STYLES } from "./native-styles";

/**
 * @example
 * ```ts
 * import { provideNativeForms } from "@preforms/angular/native";
 * import { TextField } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "input".
 * const providers = [provideNativeForms()];
 * const fields = [new TextField({ key: "name", label: "Name" })];
 * ```
 */
@PreformsElement({ component: "input" })
@Component({
  selector: "preforms-input",
  styles: CONTROL_STYLES,
  template: `
    <preforms-form-field [field]="field" [control]="control" [error]="error">
      @if (field.type === "range") {
        <!-- A static type, so Angular picks the range accessor: the value is a number. -->
        <input
          type="range"
          [preformsFocused]="field"
          [id]="field.id"
          [name]="field.name"
          [preformsAria]="field.aria"
          [formControl]="control"
          class="preforms-input"
          [attr.min]="field.min"
          [attr.max]="field.max"
          [attr.step]="field.step"
        />
        <output class="preforms-range-value" [attr.for]="field.id">{{ control.value }}</output>
      } @else {
      <input
        [preformsFocused]="field"
        [id]="field.id"
        [type]="field.type || 'text'"
        [name]="field.name"
        [preformsAria]="field.aria"
        [attr.list]="listName"
        [formControl]="control"
        class="preforms-input"
        [attr.multiple]="field.multiple ? '' : null"
        [readOnly]="isReadonly"
        [attr.spellcheck]="field.spellcheck"
        [attr.placeholder]="field.placeholder"
        [attr.autocomplete]="field.autocomplete"
      />
      }

      @if (field.options) {
        <datalist class="preforms-datalist" [id]="listName">
          @for (item of flatOptions; track $index) {
            <option class="preforms-datalist-option" [value]="item.value">
              {{ item.label }}
            </option>
          }
        </datalist>
      }
    </preforms-form-field>
  `,
  imports: [...FORM_FIELD_IMPORTS, ReactiveFormsModule, AriaAttributesDirective, FocusedDirective],
})
export class InputComponent extends BaseFieldComponent<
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
