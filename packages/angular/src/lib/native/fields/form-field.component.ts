import { Component, Directive, inject, Input, isDevMode, OnInit } from "@angular/core";
import { AbstractControl } from "@angular/forms";

import { FormField } from "@preforms/ts";

import { ControlIconsComponent, FormService, IconSlotComponent } from "@preforms/angular/core";
import { FORM_FIELD_STYLES } from "./native-styles";

/** Announced in the field's live region while a `validateAsync` check is in flight. */
const DEFAULT_CHECKING_MESSAGE = "Checking…";

/**
 * @example
 * ```ts
 * import { Component, Input } from "@angular/core";
 * import { AbstractControl } from "@angular/forms";
 * import { FormField } from "@preforms/ts";
 * import { FORM_FIELD_IMPORTS } from "@preforms/angular/native";
 *
 * // A custom native field wraps its control in the same label, hint and live region.
 * @Component({
 *   selector: "app-color-field",
 *   imports: [FORM_FIELD_IMPORTS],
 *   template: `
 *     <preforms-form-field [field]="field" [control]="control">
 *       <input type="color" [id]="field.id" [value]="control.value" />
 *     </preforms-form-field>
 *   `,
 * })
 * export class ColorFieldComponent {
 *   @Input() field!: FormField<string>;
 *   @Input() control!: AbstractControl;
 * }
 * ```
 */
@Component({
  selector: "preforms-form-field",
  styles: FORM_FIELD_STYLES,
  template: `
    <div [class]="['preforms-form-field', field.className]">
      @if (field.label) {
        <label class="preforms-form-field-label" [for]="field.id" preformsIconSlot="label" [field]="field">{{ field.label }}</label>
      }

      @if (field.description) {
        <small class="preforms-field-description" [id]="descriptionId" preformsIconSlot="description" [field]="field">{{ field.description }}</small>
      }

      <div class="preforms-form-field-row" [class.preforms-form-field-row-icons]="hasControlIcons">
        <preforms-control-icons side="left" [field]="field" [control]="control" />

        <ng-content></ng-content>

        <preforms-control-icons side="right" [field]="field" [control]="control" />
      </div>

      @if (field.hint) {
        <small class="preforms-field-hint" [id]="hintId" preformsIconSlot="hint" [field]="field">{{ field.hint }}</small>
      }

      <!-- The live region is always in the DOM: screen readers announce changes
           inside an existing region, but often skip one inserted with its text. -->
      <span class="preforms-field-live" aria-live="polite">
        @if (error) {
          <small class="preforms-field-error" [id]="errorId">
            {{ error }}
          </small>
        } @else if (checking) {
          <small class="preforms-field-checking">{{ checkingText }}</small>
        }
      </span>
    </div>
  `,
  imports: [ControlIconsComponent, IconSlotComponent],
})
export class FormFieldComponent {
  @Input() field!: FormField<any>;
  @Input() control!: AbstractControl;
  @Input() error?: string;

  private readonly forms = inject(FormService, { optional: true });

  /** True while a `FETCH` or `load` that fills this field is in flight. */
  get busy(): boolean {
    return this.forms?.isBusy(this.field.id) ?? false;
  }

  /** True while a `validateAsync` started by a change to this field is in flight. */
  get checking(): boolean {
    return this.forms?.isValidating(this.field.id) ?? false;
  }

  /** Icons beside the control need a flex row, or a full-width control pushes them above and below it. */
  get hasControlIcons(): boolean {
    return !!this.field.icons?.some((icon) => !icon.slot || icon.slot === "control");
  }

  readonly checkingText = DEFAULT_CHECKING_MESSAGE;

  get descriptionId() {
    return `${this.field.id}-description`;
  }

  get hintId() {
    return `${this.field.id}-hint`;
  }

  get errorId() {
    return `${this.field.id}-error`;
  }


}

/** Field ids already warned about, so a re-render does not repeat the message. */
const warnedUnnamed = new Set<string>();

/**
 * Keeps `aria-invalid` and `aria-describedby` on a control in step with the
 * `<preforms-form-field>` wrapping it: description and hint are always linked,
 * the error only while it is shown. A control's element injector parent is the
 * wrapper in the field's own template, so the directive finds it by injection
 * even though the control is projected. Outside a wrapper it does nothing.
 *
 * A form author's `aria` config wins: their `aria-invalid` is used as given, and
 * their `aria-describedby` ids stay in front of ours.
 *
 * @example
 * ```ts
 * import { Component, Input } from "@angular/core";
 * import { FormControl, ReactiveFormsModule } from "@angular/forms";
 * import { FormField } from "@preforms/ts";
 * import { FORM_FIELD_IMPORTS } from "@preforms/angular/native";
 *
 * // On a control with [formControl] inside <preforms-form-field>, the directive sets
 * // aria-invalid, aria-describedby and aria-busy.
 * @Component({
 *   selector: "app-text-field",
 *   imports: [ReactiveFormsModule, FORM_FIELD_IMPORTS],
 *   template: `
 *     <preforms-form-field [field]="field" [control]="control">
 *       <input [formControl]="control" [id]="field.id" />
 *     </preforms-form-field>
 *   `,
 * })
 * export class TextFieldComponent {
 *   @Input() field!: FormField<string>;
 *   @Input() control!: FormControl;
 * }
 * ```
 */
@Directive({
  // Attaches to the native controls that carry a `formControl` (or, for a select that
  // writes its own control, `preformsOwnValue`), so it cannot be prefixed.
  selector: "input[formControl], select[formControl], select[preformsOwnValue], textarea[formControl]",
  host: {
    "[attr.aria-invalid]": "invalid",
    "[attr.aria-describedby]": "describedBy",
    "[attr.aria-busy]": "busy",
  },
})
export class FieldAriaDirective implements OnInit {
  private wrapper = inject(FormFieldComponent, { optional: true });

  /** Dev builds warn once per field that renders an input with no accessible name. */
  ngOnInit(): void {
    const field = this.wrapper?.field;
    if (!field || !isDevMode() || field.hidden || warnedUnnamed.has(field.id)) return;
    const aria = field.aria ?? {};
    if (field.label || field.placeholder || aria["aria-label"] || aria["aria-labelledby"]) return;
    warnedUnnamed.add(field.id);
    console.warn(
      `[preforms] Field "${field.name || field.key || field.id}" has no accessible name: ` +
        `it renders an input with no label, placeholder or aria-label. ` +
        `Set \`label\`, or \`aria: { "aria-label": "..." }\`.`,
    );
  }

  get invalid(): string | null {
    const aria = this.wrapper?.field.aria;
    if (aria && "aria-invalid" in aria) return aria["aria-invalid"] || null;
    return this.wrapper?.error ? "true" : null;
  }

  get busy(): "true" | null {
    return this.wrapper?.busy ? "true" : null;
  }

  get describedBy(): string | null {
    const wrapper = this.wrapper;
    if (!wrapper) return null;
    const ids = [
      wrapper.field.aria?.["aria-describedby"],
      wrapper.field.description ? wrapper.descriptionId : undefined,
      wrapper.field.hint ? wrapper.hintId : undefined,
      wrapper.error ? wrapper.errorId : undefined,
    ].filter(Boolean);
    return ids.length ? ids.join(" ") : null;
  }
}

/**
 * What a native field template imports to use the wrapper with its ARIA wiring.
 *
 * @example
 * ```ts
 * import { Component } from "@angular/core";
 * import { FORM_FIELD_IMPORTS } from "@preforms/angular/native";
 *
 * @Component({
 *   selector: "app-wrapped",
 *   imports: [FORM_FIELD_IMPORTS],
 *   template: `<preforms-form-field [field]="field" [control]="control">...</preforms-form-field>`,
 * })
 * export class WrappedComponent {
 *   field: any;
 *   control: any;
 * }
 * ```
 */
export const FORM_FIELD_IMPORTS = [FormFieldComponent, FieldAriaDirective] as const;
