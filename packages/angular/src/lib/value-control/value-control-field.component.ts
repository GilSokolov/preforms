import {
  ChangeDetectionStrategy,
  DestroyRef,
  Component,
  effect,
  inject,
  inputBinding,
  reflectComponentType,
  signal,
  twoWayBinding,
  untracked,
  ViewContainerRef,
  type Binding,
} from "@angular/core";
import { type AbstractControl } from "@angular/forms";
import { BaseFieldComponent, PreformsElement } from "@preforms/angular/core";
import { ValueControlField } from "@preforms/ts";
import { PREFORMS_VALUE_CONTROLS } from "./provide-value-controls";

/** An error as the Signal Forms contract hands it to a control: a kind and an optional message. */
export interface ValueControlError {
  kind: string;
  message?: string;
}

/**
 * Renders a component that follows the Signal Forms control contract as a field. The
 * control's `value` model is kept equal to the form control's value in both directions,
 * and each optional input the component declares is filled from the control's state.
 */
@PreformsElement({ component: "value-control" })
@Component({
  selector: "preforms-value-control",
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
    }
    .preforms-value-control-error {
      margin: 0.25rem 0 0;
      color: var(--preforms-danger, #dc2626);
    }
  `,
  template: `
    @if (field.label) {
      <span class="preforms-value-control-label">{{ field.label }}</span>
    }
    @if (failure()) {
      <small class="preforms-value-control-error" role="alert">{{ failure() }}</small>
    }
    @if (error) {
      <small class="preforms-value-control-error" [id]="errorId">{{ error }}</small>
    }
  `,
  host: { "(focusout)": "control.markAsTouched()" },
})
export class ValueControlFieldComponent extends BaseFieldComponent<AbstractControl, ValueControlField> {
  private readonly controls = inject(PREFORMS_VALUE_CONTROLS, { optional: true });
  private readonly container = inject(ViewContainerRef);

  protected readonly failure = signal("");

  private readonly value = signal<unknown>(undefined);
  private readonly state = signal({
    disabled: false,
    invalid: false,
    touched: false,
    errors: [] as ValueControlError[],
  });
  private rendered = false;
  private readonly lifetime = inject(DestroyRef);

  constructor() {
    super();
    // The component changed the model: write it to the form control. Skipped when they agree,
    // which is also what stops the echo of a write that came from the form.
    effect(() => {
      const next = this.value();
      untracked(() => {
        if (!this.rendered || Object.is(next, this.control.value)) return;
        this.control.setValue(next);
        this.control.markAsDirty();
      });
    });
    // `field` and `control` are inputs, so they are set after construction: draw once they are.
    effect(() => {
      if (this.rendered || !this.field || !this.control) return;
      this.rendered = true;
      untracked(() => this.draw());
    });
  }

  private draw() {
    const type = this.controls?.[this.field.control];
    if (!type) {
      console.error(`Value control "${this.field.control}" is not registered. Add it with providePreformsValueControls().`);
      this.failure.set(`The control "${this.field.control}" is not available.`);
      return;
    }

    const control = this.control;
    const sync = () => {
      const next = control.value;
      if (!Object.is(next, this.value())) this.value.set(next);
      this.state.set({
        disabled: control.disabled,
        invalid: control.invalid,
        touched: control.touched,
        errors: Object.entries(control.errors ?? {}).map(([kind, detail]) => ({
          kind,
          message: typeof detail === "string" ? detail : undefined,
        })),
      });
    };
    sync();
    // `events` covers value, status, touched and pristine changes.
    const sub = control.events.subscribe(() => sync());
    this.lifetime.onDestroy(() => sub.unsubscribe());

    const declared = new Set(reflectComponentType(type)?.inputs.map((i) => i.propName));
    const bindings: Binding[] = [];
    if (declared.has("value")) bindings.push(twoWayBinding("value", this.value));
    const input = (name: string, read: () => unknown) => {
      if (declared.has(name)) bindings.push(inputBinding(name, read));
    };
    input("disabled", () => this.state().disabled);
    input("readonly", () => this.isReadonly);
    input("invalid", () => this.state().invalid);
    input("touched", () => this.state().touched);
    input("errors", () => this.state().errors);
    input("required", () => !!this.field.required);
    input("name", () => this.field.name);

    // Created from an effect, after the view was checked: draw it with the bindings now.
    this.container.createComponent(type, { bindings }).changeDetectorRef.detectChanges();
  }
}
