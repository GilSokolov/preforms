import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";

import { flattenOptions, InputField } from "@preforms/ts";
import { FocusedDirective } from "@preforms/angular/core";
import { DynamicFormElement } from "@preforms/angular/core";
import { AriaAttributesDirective } from "@preforms/angular/core";
import { BaseFieldComponent } from "@preforms/angular/core";
import { FORM_FIELD_IMPORTS } from "./form-field.component";
import { CONTROL_STYLES } from "./native-styles";

@DynamicFormElement({ component: "input" })
@Component({
  selector: "preforms-input",
  styles: CONTROL_STYLES,
  template: `
    <preforms-form-field [field]="field" [control]="control" [error]="error">
      <input
        [pfFocused]="field"
        [id]="field.id"
        [type]="field.type || 'text'"
        [name]="field.name"
        [pfAria]="field.aria"
        [attr.list]="listName"
        [formControl]="control"
        class="preforms-input"
        [attr.multiple]="field.multiple ? '' : null"
        [readOnly]="!!field.readonly"
        [attr.spellcheck]="field.spellcheck"
        [attr.placeholder]="field.placeholder"
        [attr.autocomplete]="field.autocomplete"
      />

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
export class InputFieldComponent extends BaseFieldComponent<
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
