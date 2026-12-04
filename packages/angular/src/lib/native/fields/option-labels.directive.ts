import { computed, Directive, forwardRef, Input, signal } from "@angular/core";
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from "@angular/forms";
import { FieldOption } from "@preforms/ts";

// Internal to the native autocomplete: deliberately not re-exported from ./index.ts.

const normalize = (text: string) => text.trim().toLowerCase();

/**
 * Shows an option's label in the box while the form control holds its value, as `displayWith`
 * does for the Material autocomplete. Typed text that names an option (its label, in any case,
 * or its value) becomes that option's value; any other text is kept as typed.
 */
@Directive({
  selector: "input[preformsOptionLabels]",
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => OptionLabelsDirective), multi: true },
  ],
  host: {
    "[value]": "text()",
    "[disabled]": "disabled()",
    "(input)": "onInput($any($event.target).value)",
    "(blur)": "onTouched()",
  },
})
export class OptionLabelsDirective implements ControlValueAccessor {
  private readonly options = signal<FieldOption<unknown>[]>([]);

  @Input("preformsOptionLabels")
  set optionList(options: FieldOption<unknown>[] | null | undefined) {
    this.options.set(options ?? []);
  }

  private readonly value = signal<unknown>(null);
  /** What the user typed; null once the value comes from the form, so the label is shown. */
  private readonly typed = signal<string | null>(null);
  protected readonly disabled = signal(false);

  protected readonly text = computed(() => {
    const typed = this.typed();
    if (typed !== null) return typed;
    const value = this.value();
    const option = this.options().find((o) => o.value === value);
    return option ? option.label : value == null ? "" : String(value);
  });

  private onChange: (value: unknown) => void = () => {};
  protected onTouched: () => void = () => {};

  protected onInput(text: string) {
    const wanted = normalize(text);
    const options = this.options();
    const option =
      options.find((o) => normalize(String(o.label)) === wanted) ??
      options.find((o) => String(o.value) === text.trim());
    const value = option ? option.value : text;
    this.typed.set(text);
    this.value.set(value);
    this.onChange(value);
  }

  writeValue(value: unknown): void {
    this.typed.set(null);
    this.value.set(value);
  }

  registerOnChange(fn: (value: unknown) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.disabled.set(disabled);
  }
}
