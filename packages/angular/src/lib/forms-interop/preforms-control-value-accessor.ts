import { DestroyRef, Directive, effect, forwardRef, inject } from "@angular/core";
import {
  type ControlValueAccessor,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
  type ValidationErrors,
  type Validator,
} from "@angular/forms";
import { Preforms } from "@preforms/angular/core";

/**
 * Lets `<preforms>` be a control inside an existing reactive or template-driven form:
 * `<preforms formControlName="address" [fields]="fields" />`. The outer control's value
 * is the whole form's value; it is invalid while the inner form is invalid or pending;
 * `disable()` disables every field; leaving the form marks the outer control touched.
 *
 * `<preforms>` switches to `embedded` mode, so it renders a `div` rather than a nested
 * `<form>`: its submit buttons only show the fields' errors, and the outer form submits.
 */
@Directive({
  // Attaches to the `<preforms>` element, so the selector starts with the element name.
  // eslint-disable-next-line @angular-eslint/directive-selector
  selector: "preforms[formControlName], preforms[formControl], preforms[ngModel]",
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => PreformsControlValueAccessor), multi: true },
    { provide: NG_VALIDATORS, useExisting: forwardRef(() => PreformsControlValueAccessor), multi: true },
  ],
  host: { "(focusout)": "blurred($event)" },
})
export class PreformsControlValueAccessor implements ControlValueAccessor, Validator {
  private readonly host = inject(Preforms);
  private readonly lifetime = inject(DestroyRef);
  private onChange: (value: unknown) => void = () => {};
  private onTouched = () => {};
  private revalidate = () => {};

  constructor() {
    this.host.embedInControl();
    // Forms call registerOnChange again on teardown, so subscribe once here, not there.
    const sub = this.host.valueChange.subscribe((value) => this.onChange(value));
    this.lifetime.onDestroy(() => sub.unsubscribe());
    // The outer control must re-check when the inner form's validity changes without a
    // value change, such as an async check finishing.
    effect(() => {
      this.host.state.valid();
      this.revalidate();
    });
  }

  writeValue(value: unknown): void {
    if (value == null) {
      // The outer control was cleared: go back to the form's own initial values.
      if (this.host.form) this.host.onReset();
      return;
    }
    this.host.writeControlValue(value);
  }

  registerOnChange(fn: (value: unknown) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  registerOnValidatorChange(fn: () => void): void {
    this.revalidate = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.host.setControlDisabled(disabled);
  }

  validate(): ValidationErrors | null {
    const form = this.host.form;
    if (!form || form.valid) return null;
    return { preforms: { pending: form.pending } };
  }

  /** Touched means focus left the whole form, not that it moved between its fields. */
  protected blurred(event: FocusEvent): void {
    const group = event.currentTarget as HTMLElement;
    if (!(event.relatedTarget instanceof Node && group.contains(event.relatedTarget))) {
      this.onTouched();
    }
  }
}
