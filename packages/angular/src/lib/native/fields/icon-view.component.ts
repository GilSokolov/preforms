import { Component } from "@angular/core";
import { IconView } from "@preforms/angular/core";

/**
 * The native icon view: draws the icon's `name` as text, so an emoji (`"👤"`) or a ligature font
 * works as is. Replace it with `providePreformsIconView()` to draw SVG or another icon set.
 */
@Component({
  selector: "preforms-icon-view",
  styles: `
    button.preforms-icon {
      border: 0;
      background: transparent;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }
  `,
  template: `
    @if (interactive) {
      <button
        type="button"
        class="preforms-icon"
        [attr.title]="title"
        [attr.command]="command"
        [attr.commandfor]="commandFor"
      >
        {{ name }}
      </button>
    } @else {
      <span class="preforms-icon" [attr.title]="title">{{ name }}</span>
    }
  `,
})
export class IconViewComponent extends IconView {}
