import { NgTemplateOutlet } from "@angular/common";
import { Component, inject, InjectionToken, Provider } from "@angular/core";
import { PREFORMS_ICON_VIEW } from "../tokens/icon-view.token";
import { IconView } from "./icon-view";

/**
 * Line icons by name: each icon is a list of SVG path `d` strings drawn on a 24 x 24 grid with
 * `stroke="currentColor"`, so an icon takes the text colour. Lucide and Feather icons are written
 * this way.
 */
export type PreformsSvgIcons = Record<string, readonly string[]>;

/**
 * @example
 * ```ts
 * import { PREFORMS_SVG_ICONS, SvgIconView, PREFORMS_ICON_VIEW } from "@preforms/angular/core";
 *
 * const providers = [
 *   { provide: PREFORMS_ICON_VIEW, useValue: SvgIconView },
 *   { provide: PREFORMS_SVG_ICONS, useValue: { search: ["M21 21l-4.3-4.3", "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z"] } },
 * ];
 * ```
 */
export const PREFORMS_SVG_ICONS = new InjectionToken<PreformsSvgIcons>("PREFORMS_SVG_ICONS");

/**
 * Draws a name found in `PREFORMS_SVG_ICONS` as an inline SVG; any other name (an emoji, a
 * ligature) is drawn as text, like the native default. No `innerHTML`: only path data from the
 * host app's own map reaches the DOM.
 *
 * @example
 * ```ts
 * import { PREFORMS_ICON_VIEW, PREFORMS_SVG_ICONS, SvgIconView } from "@preforms/angular/core";
 *
 * const providers = [
 *   { provide: PREFORMS_ICON_VIEW, useValue: SvgIconView },
 *   { provide: PREFORMS_SVG_ICONS, useValue: { close: ["M18 6L6 18", "M6 6l12 12"] } },
 * ];
 * ```
 */
@Component({
  selector: "preforms-svg-icon-view",
  styles: `
    .preforms-svg-icon {
      width: 1.1em;
      height: 1.1em;
      vertical-align: -0.2em;
    }
    button.preforms-icon {
      border: 0;
      background: transparent;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }
  `,
  template: `
    <ng-template #glyph>
      @if (paths; as paths) {
        <svg
          class="preforms-svg-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          @for (d of paths; track $index) {
            <path [attr.d]="d" />
          }
        </svg>
      } @else {
        {{ name }}
      }
    </ng-template>
    @if (interactive) {
      <button
        type="button"
        class="preforms-icon"
        [attr.title]="title"
        [attr.aria-label]="paths ? (title ?? name) : null"
        [attr.command]="command"
        [attr.commandfor]="commandFor"
      >
        <ng-container *ngTemplateOutlet="glyph" />
      </button>
    } @else {
      <span class="preforms-icon" [attr.title]="title">
        <ng-container *ngTemplateOutlet="glyph" />
      </span>
    }
  `,
  imports: [NgTemplateOutlet],
})
export class SvgIconView extends IconView {
  private readonly icons = inject(PREFORMS_SVG_ICONS);

  get paths(): readonly string[] | undefined {
    return Object.prototype.hasOwnProperty.call(this.icons, this.name) ? this.icons[this.name] : undefined;
  }
}

/**
 * Draws icons named in `icons` as inline SVG. Put it after `provideNativeForms()` or
 * `provideMaterialForms()`.
 *
 * @example
 * providePreformsSvgIcons({ layers: ["m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08..."] })
 */
export function providePreformsSvgIcons(icons: PreformsSvgIcons): Provider[] {
  return [
    { provide: PREFORMS_SVG_ICONS, useValue: icons },
    { provide: PREFORMS_ICON_VIEW, useValue: SvgIconView },
  ];
}
