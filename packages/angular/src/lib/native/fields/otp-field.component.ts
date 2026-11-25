import {
  Component,
  DestroyRef,
  ElementRef,
  inject,
  OnInit,
  QueryList,
  signal,
  ViewChildren,
} from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { FormControl } from "@angular/forms";
import { BaseFieldComponent, DynamicFormElement } from "@preforms/angular/core";
import { Otp } from "@preforms/ts";

import { FORM_FIELD_IMPORTS } from "./form-field.component";
import { CONTROL_STYLES } from "./native-styles";

/**
 * A one-time code as one box per character. The form sees one string; the boxes are this
 * component's own state, kept in step with it both ways. Typing moves on to the next box,
 * Backspace on an empty box goes back, the arrow keys move, and a pasted or auto-filled code is
 * spread over the boxes.
 */
@DynamicFormElement({ component: "otp" })
@Component({
  selector: "preforms-otp",
  styles: [
    CONTROL_STYLES,
    `
      .preforms-otp {
        display: inline-flex;
        gap: 0.5rem;
      }
      .preforms-otp-box {
        inline-size: 2.5rem;
        min-inline-size: 0;
        padding-inline: 0;
        text-align: center;
      }
    `,
  ],
  template: `
    <preforms-form-field [field]="field" [control]="control" [error]="error">
      <div class="preforms-otp" role="group" [attr.aria-label]="field.label">
        @for (char of chars(); track $index) {
          <input
            #box
            class="preforms-input preforms-otp-box"
            [type]="field.masked ? 'password' : 'text'"
            [attr.inputmode]="field.numeric ? 'numeric' : 'text'"
            [attr.autocomplete]="$index === 0 ? 'one-time-code' : 'off'"
            [id]="$index === 0 ? field.id : field.id + '-' + $index"
            [attr.aria-label]="
              field.label + ', ' + (field.numeric ? 'digit' : 'character') + ' ' + ($index + 1) + ' of ' + chars().length
            "
            [value]="char"
            [disabled]="control.disabled"
            [attr.readonly]="isReadonly ? '' : null"
            (input)="type($index, $any($event.target))"
            (keydown)="press($index, $event)"
            (paste)="paste($index, $event)"
            (focus)="$any($event.target).select()"
          />
        }
      </div>
    </preforms-form-field>
  `,
  imports: [...FORM_FIELD_IMPORTS],
})
export class OtpFieldComponent
  extends BaseFieldComponent<FormControl<string>, Otp>
  implements OnInit
{
  /** One entry per box: a character, or `""`. */
  readonly chars = signal<string[]>([]);

  @ViewChildren("box") private boxes!: QueryList<ElementRef<HTMLInputElement>>;

  private readonly lifetime = inject(DestroyRef);
  /** The last value this component wrote, so its own write is not spread back over the typing. */
  private composed: string | undefined;

  ngOnInit() {
    this.read(this.control.value);
    this.control.valueChanges.pipe(takeUntilDestroyed(this.lifetime)).subscribe((value) => {
      if (value !== this.composed) this.read(value);
      this.composed = undefined;
    });
  }

  /** Typing into box `i`, or a code auto-filled into it: keep the allowed characters. */
  type(i: number, input: HTMLInputElement) {
    const text = this.allowed(input.value);
    if (!text) {
      this.set(i, "");
      input.value = "";
      return;
    }
    const next = this.fill(i, text);
    input.value = this.chars()[i];
    this.focus(next);
  }

  press(i: number, event: KeyboardEvent) {
    if (event.key === "Backspace" && !this.chars()[i] && i > 0) {
      event.preventDefault();
      this.set(i - 1, "");
      this.focus(i - 1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      this.focus(i + (event.key === "ArrowLeft" ? -1 : 1));
    }
  }

  paste(i: number, event: ClipboardEvent) {
    event.preventDefault();
    if (this.isReadonly) return;
    const text = this.allowed(event.clipboardData?.getData("text") ?? "");
    if (!text) return;
    // A whole code replaces what is there; a piece goes in from the box it was pasted into.
    this.focus(this.fill(text.length >= this.chars().length ? 0 : i, text));
  }

  /** The characters of `text` this field accepts. */
  private allowed(text: string): string {
    return text.replace(this.field.numeric ? /\D/g : /[^0-9a-z]/gi, "");
  }

  /** Puts `text` into the boxes from `start`; returns the box to move to next. */
  private fill(start: number, text: string): number {
    const chars = [...this.chars()];
    let end = start;
    for (const ch of text) {
      if (end >= chars.length) break;
      chars[end++] = ch;
    }
    this.write(chars);
    return Math.min(end, chars.length - 1);
  }

  private set(i: number, ch: string) {
    const chars = [...this.chars()];
    chars[i] = ch;
    this.write(chars);
  }

  private focus(i: number) {
    this.boxes.get(Math.max(0, Math.min(i, this.chars().length - 1)))?.nativeElement.focus();
  }

  /** Takes a value set from outside: the boxes show what it says. */
  private read(value: string | null) {
    const length = this.field.length;
    this.chars.set(Array.from({ length }, (_, i) => (value ?? "")[i] ?? ""));
  }

  /** Puts the boxes together into the control's value. */
  private write(chars: string[]) {
    if (this.isReadonly) return;
    this.chars.set(chars);
    this.composed = chars.join("");
    this.control.setValue(this.composed);
    this.control.markAsDirty();
  }
}
