import { Component, DestroyRef, inject, OnInit, signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { FormControl } from "@angular/forms";
import { formatMoney, Money, moneySymbol, parseMoney, plainMoney } from "@preforms/ts";
import { BaseFieldComponent } from "./base-field.component";

/**
 * An amount the form holds as a plain decimal string (`"1234.50"`) and the user sees grouped
 * (`1,234.50`) while the box is not focused. What is typed is never rewritten under the
 * cursor: the box is formatted on blur and goes back to plain digits on focus.
 *
 * @example
 * ```ts
 * import { Component } from "@angular/core";
 * import { MoneyFieldBase, PreformsElement } from "@preforms/angular/core";
 *
 * @PreformsElement({ component: "money" })
 * @Component({ selector: "app-money", template: `<input inputmode="decimal" />` })
 * export class MyMoneyComponent extends MoneyFieldBase {}
 * ```
 */
@Component({ selector: "preforms-money-base", template: `` })
export abstract class MoneyFieldBase
  extends BaseFieldComponent<FormControl<string>, Money>
  implements OnInit
{
  /** What the box shows. */
  readonly shown = signal("");
  symbol = { symbol: "", before: true };

  private readonly lifetime = inject(DestroyRef);
  private focused = false;
  /** The last value this component wrote, so its own write is not shown back over the typing. */
  private composed: string | undefined;

  ngOnInit() {
    this.symbol = moneySymbol(this.field.currency, this.field.locale);
    this.show(this.control.value);
    this.control.valueChanges.pipe(takeUntilDestroyed(this.lifetime)).subscribe((value) => {
      if (value !== this.composed) this.show(value);
      this.composed = undefined;
    });
  }

  type(text: string) {
    this.shown.set(text);
    this.composed = parseMoney(text, this.field.locale);
    this.control.setValue(this.composed);
    this.control.markAsDirty();
  }

  focus() {
    this.focused = true;
    this.shown.set(plainMoney(this.control.value ?? "", this.field.locale));
  }

  blur() {
    this.focused = false;
    // An amount with too many decimals is shown as typed: formatting would round it.
    if (!this.control.errors?.["money"]) this.show(this.control.value);
  }

  private show(value: string | null) {
    const amount = value ?? "";
    this.shown.set(
      this.focused
        ? plainMoney(amount, this.field.locale)
        : formatMoney(amount, this.field.currency, this.field.locale),
    );
  }
}
