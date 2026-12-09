import { Component } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { IconView } from "@preforms/angular/core";

/**
 * The Material icon view: draws the icon's `name` with `<mat-icon>`, so it is a Material
 * icon name (`"person"`). Replace it with `providePreformsIconView()` to use another icon set.
 *
 * @example
 * ```ts
 * import { PREFORMS_ICON_VIEW } from "@preforms/angular/core";
 * import { MatIconViewComponent } from "@preforms/angular/material";
 *
 * // provideMaterialForms() already does this; provide it yourself to swap in another view.
 * const provider = { provide: PREFORMS_ICON_VIEW, useValue: MatIconViewComponent };
 * ```
 */
@Component({
  selector: "preforms-mat-icon-view",
  imports: [MatIconModule, MatButtonModule],
  template: `
    @if (interactive) {
      <button
        matIconButton
        type="button"
        [attr.title]="title"
        [attr.command]="command"
        [attr.commandfor]="commandFor"
      >
        <mat-icon>{{ name }}</mat-icon>
      </button>
    } @else {
      <mat-icon class="preforms-icon" [attr.title]="title">{{ name }}</mat-icon>
    }
  `,
})
export class MatIconViewComponent extends IconView {}
