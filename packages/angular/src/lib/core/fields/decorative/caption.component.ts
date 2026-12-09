import { Component } from "@angular/core";
import { PreformsElement } from "../../decorators";
import { BaseFieldComponent } from "..";
import { Caption } from "@preforms/ts";

/**
 * @example
 * ```ts
 * import { preformsProviders } from "@preforms/angular/core";
 * import { Caption } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "caption".
 * const providers = [preformsProviders()];
 * const fields = [new Caption({ label: "Fields marked * are required" })];
 * ```
 */
@PreformsElement({ component: "caption" })
@Component({
  selector: "preforms-caption",
  template: `
    <p class="preforms-description" [class]="field.className">
      {{ field.value }}
    </p>
  `,
  styles: `
    .preforms-description {
      font-size: var(--preforms-font-size-sm, 0.85rem);
      line-height: var(--preforms-line-height, 1.4);
      color: var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent));
      margin: 0.25rem 0 var(--preforms-gap, 1rem);
    }
  `,
})
export class CaptionComponent extends BaseFieldComponent<
  never,
  Caption
> {}
