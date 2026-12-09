import {
  afterNextRender,
  Component,
  DestroyRef,
  HostBinding,
  HostListener,
  inject,
  Input,
} from "@angular/core";
import { AbstractControl } from "@angular/forms";
import {
  FieldEventData,
  FormElement,
  FormField,
  FieldEventType,
} from "@preforms/ts";
import { PreformsEventService } from "../../services";
import { FormService } from "../../services/form.service";
import { PREFORMS_VALIDATION_MESSAGES } from "../../tokens/validation-messages.token";
import { describeErrors } from "../../utils/validation-helpers";

/** True for a native checkbox or radio. */
function isChoiceControl(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLInputElement &&
    (target.type === "checkbox" || target.type === "radio")
  );
}

/**
 * @example
 * ```ts
 * import { Component } from "@angular/core";
 * import { FormControl, ReactiveFormsModule } from "@angular/forms";
 * import { BaseFieldComponent, PreformsElement } from "@preforms/angular/core";
 *
 * @PreformsElement({ component: "color" })
 * @Component({
 *   selector: "app-color-field",
 *   imports: [ReactiveFormsModule],
 *   template: `
 *     <label [for]="field.id">{{ field.label }}</label>
 *     <input type="color" [id]="field.id" [formControl]="control" [attr.aria-invalid]="error ? true : null" />
 *     @if (error) {
 *       <small [id]="errorId">{{ error }}</small>
 *     }
 *   `,
 * })
 * export class ColorFieldComponent extends BaseFieldComponent<FormControl<string>> {}
 * ```
 */
@Component({
  selector: "preforms-base-field",
  template: ``,
})
export class BaseFieldComponent<
  T extends AbstractControl,
  F extends FormElement = FormField<any>,
> {
  @Input() field!: F;
  @Input() control!: T;

  private readonly formState = inject(FormService, { optional: true });
  private readonly messages = inject(PREFORMS_VALIDATION_MESSAGES, { optional: true });

  get error(): string {
    return describeErrors(
      this.field,
      this.control,
      this.formState?.errorTiming(),
      this.formState?.submitted(),
      this.messages,
    );
  }

  /** True while a `FETCH` or `load` that fills this field is in flight. */
  get busy(): boolean {
    return this.formState?.isBusy(this.field.id) ?? false;
  }

  /** True while a `validateAsync` started by a change to this field is in flight. */
  get checking(): boolean {
    return this.formState?.isValidating(this.field.id) ?? false;
  }

  /** What the live region says while `checking`. */
  readonly checkingText = "Checking…";

  /** True when this field cannot be edited: the form is `readonly`, or the field is. */
  get isReadonly(): boolean {
    return !!(this.formState?.readOnly() || (this.field as FormField<any>)?.readonly);
  }

  get descriptionId() {
    return `${this.field.id}-description`;
  }

  get hintId() {
    return `${this.field.id}-hint`;
  }

  get errorId() {
    return `${this.field.id}-error`;
  }

  /**
   * Ids of the description, hint and error lines that are showing, for `aria-describedby` on a
   * control that has no form-field wrapper to do it (`null` when neither shows).
   */
  get describedBy(): string | null {
    const ids = [
      (this.field as FormField<any>).description ? this.descriptionId : undefined,
      (this.field as FormField<any>).hint ? this.hintId : undefined,
      this.error ? this.errorId : undefined,
    ].filter(Boolean);
    return ids.length ? ids.join(" ") : null;
  }

  readonly __eventService = inject(PreformsEventService);

  private destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      this.afterFirstRender();
    });
  }

  afterFirstRender() {
    this.__eventService.bindDecoratedHandlers(this, this.destroyRef);

    if (this.field) {
      setTimeout(() => {
        this.emit(FieldEventType.INIT);
      });
    }
  }

  @HostBinding("attr.data-readonly")
  get dataReadonly(): "" | null {
    return this.isReadonly ? "" : null;
  }

  /** A select would open on press and change on keys; checkboxes and radios on arrows. */
  @HostListener("mousedown", ["$event"])
  protected blockReadonlyPress(event: Event) {
    if (this.isReadonly && event.target instanceof HTMLSelectElement) event.preventDefault();
  }

  @HostListener("keydown", ["$event"])
  protected blockReadonlyKey(event: KeyboardEvent) {
    if (!this.isReadonly || event.key === "Tab" || event.key === "Escape") return;
    if (event.ctrlKey || event.metaKey) return; // copy, select all
    if (event.target instanceof HTMLSelectElement || isChoiceControl(event.target)) {
      event.preventDefault();
    }
  }

  @HostBinding("attr.data-field-id")
  get dataFieldId(): string | null {
    return this.field.id;
  }

  // One listener per event name: Angular keys host listeners by event, so a second
  // `@HostListener("click")` would replace this one.
  @HostListener("click", ["$event"])
  protected handleClick(event: Event) {
    const target = event.target;
    // Native checkboxes and radios have no `readonly`: cancel the click that toggles them.
    if (this.isReadonly && isChoiceControl(target)) event.preventDefault();
    if (target instanceof HTMLButtonElement)
      this.emit(FieldEventType.CLICK, target);
  }

  @HostListener("input", ["$event.target"])
  protected handleInput(target: EventTarget | null) {
    if (!(target instanceof HTMLElement)) return;
    this.emit(FieldEventType.INPUT, target);
  }

  @HostListener("focusout", ["$event.target"])
  protected handleBlur(target: EventTarget | null) {
    if (target instanceof HTMLButtonElement) return;
    if (target instanceof HTMLElement)
      this.emit(FieldEventType.BLUR, target);
  }

  @HostListener("focusin", ["$event.target"])
  protected handleFocus(target: EventTarget | null) {
    if (target instanceof HTMLButtonElement) return;
    if (target instanceof HTMLElement)
      this.emit(FieldEventType.FOCUS, target);
  }

  @HostListener("change", ["$event.target"])
  protected handleChange(target: EventTarget | null) {
    if (target instanceof HTMLElement) {
      this.emit(FieldEventType.CHANGE, target);
      if (target instanceof HTMLInputElement && target.type === "checkbox") {
        const type = target.checked
          ? FieldEventType.CHECK
          : FieldEventType.UNCHECK;
        this.emit(type, target);
      }

      if (target instanceof HTMLSelectElement && target.selectedIndex >= 0)
        this.emit(FieldEventType.SELECT, target);
    }
  }

  emit(
    type: FieldEventType | `${FieldEventType}`,
    target?: HTMLElement,
  ) {
    if (target) {
      const el = target.closest<HTMLElement>("[data-field-id]");
      if (!el || el.dataset["fieldId"] !== this.field.id) return;
    }

    // Build base payload
    const payload: FieldEventData = {
      type,
      name: this.field.name || "",
      id: this.field.id,
      value: this.control.value,
    };

    // Handle file inputs separately
    if (
      target instanceof HTMLInputElement &&
      target.files?.length &&
      type === "change"
    ) {
      payload.value = target.files;
    }

    this.__eventService.emitFieldEvent(payload);
  }
}
