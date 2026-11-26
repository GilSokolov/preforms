import { Component } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { IconView } from "@preforms/angular/core";

/**
 * The Material icon view: draws the icon's `name` with `<mat-icon>`, so it is a Material
 * icon name (`"person"`). Replace it with `providePreformsIconView()` to use another icon set.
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
