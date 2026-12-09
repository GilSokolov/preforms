import { Component } from "@angular/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { PreformsElement, RatingFieldBase } from "@preforms/angular/core";
import { DESCRIPTION_STYLES } from "./description-styles";

/**
 * A star rating on real radio buttons, coloured from the Material theme. The value is a whole
 * number or `null`; clicking the chosen star again clears it.
 *
 * @example
 * ```ts
 * import { provideMaterialForms } from "@preforms/angular/material";
 * import { Rating } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "rating".
 * const providers = [provideMaterialForms()];
 * const fields = [new Rating({ key: "stars", label: "Rating" })];
 * ```
 */
@PreformsElement({ component: "rating" })
@Component({
  selector: "preforms-mat-rating",
  styles: [
    DESCRIPTION_STYLES,
    `
      .preforms-rating-label { display: block; margin-bottom: 4px; }
      .preforms-rating { display: inline-flex; gap: 0.125rem; }
      .preforms-star {
        position: relative;
        cursor: pointer;
        font-size: 1.75rem;
        line-height: 1;
        color: var(--preforms-star-off, var(--mat-sys-outline, #9ca3af));
      }
      .preforms-star-filled { color: var(--preforms-star-on, var(--mat-sys-primary, #f59e0b)); }
      .preforms-star-input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: inherit; }
      .preforms-star-input:focus-visible + .preforms-star-glyph {
        outline: 2px solid var(--mat-sys-primary, AccentColor);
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
    @if (field.label) {
      <span class="preforms-rating-label" [id]="field.id + '-label'">{{ field.label }}</span>
    }
    @if (field.description) {
      <small class="preforms-field-description" [id]="descriptionId">{{ field.description }}</small>
    }
    <div
      class="preforms-rating"
      role="radiogroup"
      [attr.aria-labelledby]="field.label ? field.id + '-label' : null"
      [attr.aria-describedby]="describedBy"
    >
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
    @if (field.hint) {
      <mat-hint [id]="hintId">{{ field.hint }}</mat-hint>
    }
    <span class="preforms-field-live" aria-live="polite">
      @if (error) {
        <mat-error [id]="errorId">{{ error }}</mat-error>
      }
    </span>
  `,
  imports: [MatFormFieldModule],
})
export class MatRatingComponent extends RatingFieldBase {}
