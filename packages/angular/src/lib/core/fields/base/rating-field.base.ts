import { Component, DestroyRef, inject, OnInit, signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { FormControl } from "@angular/forms";
import { Rating } from "@preforms/ts";
import { BaseFieldComponent } from "./base-field.component";

/**
 * A star rating on real radio buttons, so keyboard use (arrows), screen readers and form
 * semantics are the browser's own. The value is a whole number or `null`; clicking the
 * chosen star again clears it.
 *
 * @example
 * ```ts
 * import { Component } from "@angular/core";
 * import { PreformsElement, RatingFieldBase } from "@preforms/angular/core";
 *
 * @PreformsElement({ component: "rating" })
 * @Component({ selector: "app-rating", template: `<button type="button" (click)="select(1)">1</button>` })
 * export class MyRatingComponent extends RatingFieldBase {}
 * ```
 */
@Component({ selector: "preforms-rating-base", template: `` })
export abstract class RatingFieldBase
  extends BaseFieldComponent<FormControl<number | null>, Rating>
  implements OnInit
{
  /** The rating, as a signal so the stars follow a value set from outside. */
  readonly value = signal<number | null>(null);

  private readonly lifetime = inject(DestroyRef);

  get stars(): number[] {
    return Array.from({ length: this.field.max ?? 5 }, (_, i) => i + 1);
  }

  ngOnInit() {
    this.value.set(this.control.value);
    this.control.valueChanges
      .pipe(takeUntilDestroyed(this.lifetime))
      .subscribe((value) => this.value.set(value));
  }

  pick(n: number) {
    if (this.isReadonly) return;
    this.control.setValue(this.control.value === n ? null : n);
    this.control.markAsDirty();
  }
}
