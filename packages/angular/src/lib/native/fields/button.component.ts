import { Component, inject } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { PreformsElement, FocusedDirective } from "@preforms/angular/core";
import {
  BaseFieldComponent,
  ControlIconsComponent,
  FormService,
} from "@preforms/angular/core";
import { FieldButton } from "@preforms/ts";

/**
 * @example
 * ```ts
 * import { provideNativeForms } from "@preforms/angular/native";
 * import { Submit } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "button".
 * const providers = [provideNativeForms()];
 * const fields = [new Submit("Save")];
 * ```
 */
@PreformsElement({ component: "button" })
@Component({
  selector: "preforms-button",
  styles: `
    .preforms-button {
      padding: var(--preforms-control-pad, 0.5rem)
        calc(var(--preforms-control-pad, 0.5rem) * 2);
      border: 1px solid var(--preforms-accent, AccentColor);
      border-radius: var(--preforms-radius, 0.5rem);
      background: var(--preforms-accent, AccentColor);
      color: var(--preforms-on-accent, AccentColorText);
      font: inherit;
      cursor: pointer;
    }

    .preforms-button:focus-visible {
      outline: 2px solid var(--preforms-accent, AccentColor);
      outline-offset: 2px;
    }

    .preforms-button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `,
  template: `
    <button
      [preformsFocused]="field"
      [type]="field.type"
      [value]="field.value"
      [attr.name]="field.name"
      [disabled]="
        field.disabled || (field.type === 'submit' && forms?.submitBlocked())
      "
      [attr.command]="field.command"
      [attr.commandfor]="field.commandfor"
      [attr.formaction]="field.formaction"
      [attr.formmethod]="field.formmethod"
      [class]="['preforms-button', field.className]"
      [style]="field.style"
    >
      <preforms-control-icons side="left" [field]="field" [control]="control" />
      {{ field.label }}
      <preforms-control-icons
        side="right"
        [field]="field"
        [control]="control"
      />
    </button>
  `,
  imports: [ReactiveFormsModule, ControlIconsComponent, FocusedDirective],
})
export class ButtonComponent extends BaseFieldComponent<
  FormControl,
  FieldButton
> {
  protected readonly forms = inject(FormService, { optional: true });
}
