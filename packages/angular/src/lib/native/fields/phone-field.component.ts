import { Component, DestroyRef, inject, OnInit, signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { FormControl } from "@angular/forms";
import {
  AriaAttributesDirective,
  BaseFieldComponent,
  DynamicFormElement,
  FocusedDirective,
} from "@preforms/angular/core";
import { composePhone, parsePhone, PHONE_COUNTRIES, PhoneField } from "@preforms/ts";

import { FORM_FIELD_IMPORTS } from "./form-field.component";
import { CONTROL_STYLES } from "./native-styles";

/**
 * A country picker and a number box that the form sees as one E.164 string. The control
 * holds `"+35799123456"`; the picker and the box are this component's own state, kept in
 * step with it both ways.
 */
@DynamicFormElement({ component: "phone" })
@Component({
  selector: "preforms-phone",
  styles: [
    CONTROL_STYLES,
    `
      .preforms-phone {
        display: flex;
        gap: var(--preforms-gap, 1rem);
      }
      .preforms-phone-country {
        flex: 0 1 11rem;
        min-inline-size: 0;
      }
      .preforms-phone-number {
        flex: 1 1 auto;
        min-inline-size: 0;
      }
    `,
  ],
  template: `
    <preforms-form-field [field]="field" [control]="control" [error]="error">
      <div class="preforms-phone">
        <select
          class="preforms-select-field preforms-phone-country"
          aria-label="Country calling code"
          [id]="field.id + '-country'"
          [disabled]="control.disabled || isReadonly"
          (change)="pick($any($event.target).value)"
        >
          @for (c of countries; track c.code) {
            <option [value]="c.code" [selected]="c.code === country()">
              {{ c.name }} (+{{ c.dial }})
            </option>
          }
        </select>
        <input
          class="preforms-input preforms-phone-number"
          type="tel"
          [pfFocused]="field"
          [id]="field.id"
          [attr.name]="field.name"
          [pfAria]="field.aria"
          [value]="national()"
          [disabled]="control.disabled"
          [attr.readonly]="isReadonly ? '' : null"
          [attr.placeholder]="field.placeholder"
          [attr.autocomplete]="'tel-national'"
          (input)="type($any($event.target).value)"
        />
      </div>
    </preforms-form-field>
  `,
  imports: [...FORM_FIELD_IMPORTS, AriaAttributesDirective, FocusedDirective],
})
export class PhoneFieldComponent
  extends BaseFieldComponent<FormControl<string>, PhoneField>
  implements OnInit
{
  readonly country = signal("");
  readonly national = signal("");

  private readonly lifetime = inject(DestroyRef);
  /** The last value this component wrote, so its own write is not parsed back over the typing. */
  private composed: string | undefined;

  /** The countries to offer: the allowed ones, or all, in list order. */
  get countries() {
    const allowed = this.field.countries;
    return allowed ? PHONE_COUNTRIES.filter((c) => allowed.includes(c.code)) : PHONE_COUNTRIES;
  }

  ngOnInit() {
    this.country.set(this.field.defaultCountry ?? this.field.countries?.[0] ?? "US");
    this.read(this.control.value);
    this.control.valueChanges.pipe(takeUntilDestroyed(this.lifetime)).subscribe((value) => {
      if (value !== this.composed) this.read(value);
    });
  }

  pick(code: string) {
    this.country.set(code);
    this.write();
  }

  type(text: string) {
    this.national.set(text);
    this.write();
  }

  /** Takes a value set from outside: the picker and the box show what it says. */
  private read(value: string | null) {
    const { country, national } = parsePhone(value ?? "", this.country(), this.field.countries);
    this.country.set(country ?? this.country());
    this.national.set(national);
    this.composed = undefined;
  }

  /** Puts the picker and the box together into the control's value. */
  private write() {
    const dial = PHONE_COUNTRIES.find((c) => c.code === this.country())?.dial ?? "";
    this.composed = composePhone(dial, this.national());
    this.control.setValue(this.composed);
    this.control.markAsDirty();
  }
}
