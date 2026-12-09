import { Component } from "@angular/core";
import { PreformsElement, RatingFieldBase } from "@preforms/angular/core";
import { FORM_FIELD_IMPORTS } from "./form-field.component";
import { CONTROL_STYLES } from "./native-styles";

/**
 * A star rating on real radio buttons, so keyboard use (arrows), screen readers and form
 * semantics are the browser's own. The value is a whole number or `null`; clicking the
 * chosen star again clears it.
 *
 * @example
 * ```ts
 * import { provideNativeForms } from "@preforms/angular/native";
 * import { Rating } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "rating".
 * const providers = [provideNativeForms()];
 * const fields = [new Rating({ key: "stars", label: "Rating" })];
 * ```
 */
@PreformsElement({ component: "rating" })
@Component({
  selector: "preforms-rating",
  styles: [
    CONTROL_STYLES,
    `
      .preforms-rating {
        display: inline-flex;
        gap: 0.125rem;
      }
      .preforms-star {
        position: relative;
        cursor: pointer;
        font-size: 1.75rem;
        line-height: 1;
        color: var(--preforms-star-off, #9ca3af);
      }
      .preforms-star-filled {
        color: var(--preforms-star-on, #f59e0b);
      }
      .preforms-star-input {
        position: absolute;
        inset: 0;
        margin: 0;
        opacity: 0;
        cursor: inherit;
      }
      .preforms-star-input:focus-visible + .preforms-star-glyph {
        outline: 2px solid var(--preforms-accent, AccentColor);
        outline-offset: 2px;
        border-radius: 2px;
      }
      .preforms-star-text {
        position: absolute;
        inline-size: 1px;
        block-size: 1px;
        overflow: hidden;
        clip-path: inset(50%);
      }
    `,
  ],
  template: `
    <preforms-form-field [field]="field" [control]="control" [error]="error">
      <div class="preforms-rating" role="radiogroup" [attr.aria-label]="field.label">
        @for (n of stars; track n) {
          <label class="preforms-star" [class.preforms-star-filled]="n <= (value() ?? 0)">
            <input
              class="preforms-star-input"
              type="radio"
              [name]="field.id"
              [value]="n"
              [id]="n === 1 ? field.id : null"
              [checked]="n === value()"
              [disabled]="control.disabled"
              (click)="pick(n)"
            />
            <span class="preforms-star-glyph" aria-hidden="true">★</span>
            <span class="preforms-star-text">{{ n }} of {{ field.max }}</span>
          </label>
        }
      </div>
    </preforms-form-field>
  `,
  imports: [...FORM_FIELD_IMPORTS],
})
export class RatingComponent extends RatingFieldBase {}
