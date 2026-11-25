import { Component, DestroyRef, inject, OnInit, signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { FormControl } from "@angular/forms";
import {
  AriaAttributesDirective,
  BaseFieldComponent,
  DynamicFormElement,
  FocusedDirective,
} from "@preforms/angular/core";
import { formatMoney, MoneyField, moneySymbol, parseMoney, plainMoney } from "@preforms/ts";

import { FORM_FIELD_IMPORTS } from "./form-field.component";
import { CONTROL_STYLES } from "./native-styles";

/**
 * An amount the form holds as a plain decimal string (`"1234.50"`) and the user sees grouped
 * (`1,234.50`) while the box is not focused. What is typed is never rewritten under the
 * cursor: the box is formatted on blur and goes back to plain digits on focus.
 */
@DynamicFormElement({ component: "money" })
@Component({
  selector: "preforms-money",
  styles: [
    CONTROL_STYLES,
    `
      .preforms-money {
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }
      .preforms-money-input {
        flex: 1 1 auto;
        min-inline-size: 0;
        text-align: end;
      }
    `,
  ],
  template: `
    <preforms-form-field [field]="field" [control]="control" [error]="error">
      <div class="preforms-money">
        @if (symbol.before) {
          <span class="preforms-money-symbol">{{ symbol.symbol }}</span>
        }
        <input
          class="preforms-input preforms-money-input"
          type="text"
          inputmode="decimal"
          autocomplete="off"
          [pfFocused]="field"
          [id]="field.id"
          [attr.name]="field.name"
          [pfAria]="field.aria"
          [value]="shown()"
          [disabled]="control.disabled"
          [attr.readonly]="isReadonly ? '' : null"
          [attr.placeholder]="field.placeholder"
          (input)="type($any($event.target).value)"
          (focus)="focus()"
          (blur)="blur()"
        />
        @if (!symbol.before) {
          <span class="preforms-money-symbol">{{ symbol.symbol }}</span>
        }
      </div>
    </preforms-form-field>
  `,
  imports: [...FORM_FIELD_IMPORTS, AriaAttributesDirective, FocusedDirective],
})
export class MoneyFieldComponent
  extends BaseFieldComponent<FormControl<string>, MoneyField>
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
