import { Component, DestroyRef, inject, OnInit, signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { FormControl } from "@angular/forms";
import { composePhone, parsePhone, PHONE_COUNTRIES, Phone } from "@preforms/ts";
import { BaseFieldComponent } from "./base-field.component";

/**
 * A country picker and a number box that the form sees as one E.164 string. The control
 * holds `"+35799123456"`; the picker and the box are this component's own state, kept in
 * step with it both ways.
 *
 * @example
 * ```ts
 * import { Component } from "@angular/core";
 * import { PhoneFieldBase, PreformsElement } from "@preforms/angular/core";
 *
 * @PreformsElement({ component: "phone" })
 * @Component({ selector: "app-phone", template: `<input type="tel" />` })
 * export class MyPhoneComponent extends PhoneFieldBase {}
 * ```
 */
@Component({ selector: "preforms-phone-base", template: `` })
export abstract class PhoneFieldBase
  extends BaseFieldComponent<FormControl<string>, Phone>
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
