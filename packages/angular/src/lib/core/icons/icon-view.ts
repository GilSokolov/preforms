import { Directive, Input } from "@angular/core";

/**
 * What an icon looks like, and nothing else. The host app (or a renderer) subclasses this with a
 * template that draws `name` with whatever it uses for icons: `<mat-icon>`, an SVG sprite,
 * a font, an emoji. Register the subclass with `providePreformsIconView()`.
 *
 * A view is deliberately small. It gets the few values it needs to draw and no field, control or
 * callbacks, so it cannot read or change form state. `ControlIconsComponent` decides whether the
 * icon is visible, handles the click and runs the action.
 *
 * - When `interactive` is true, draw a focusable `<button type="button">` (`ControlIconsComponent` handles the
 *   click, so do not add a handler); otherwise draw a plain element.
 * - Pass `title` on as a tooltip, and `command` and `commandFor` on as the button's `command`
 *   and `commandfor` attributes.
 *
 * @example
 * ```ts
 * import { Component } from "@angular/core";
 * import { MatIcon } from "@angular/material/icon";
 * import { IconView } from "@preforms/angular/core";
 *
 * @Component({
 *   selector: "app-icon-view",
 *   imports: [MatIcon],
 *   template: `
 *     @if (interactive) {
 *       <button type="button" [attr.title]="title"><mat-icon>{{ name }}</mat-icon></button>
 *     } @else {
 *       <mat-icon [attr.title]="title">{{ name }}</mat-icon>
 *     }
 *   `,
 * })
 * export class AppIconView extends IconView {}
 * ```
 */
@Directive()
export abstract class IconView {
  /** The icon's name as written in the form definition (`"person"`, `"👤"`, `"user"`). */
  @Input({ required: true }) name!: string;
  /** A tooltip. */
  @Input() title?: string;
  /** True when clicking the icon does something, so it should be drawn as a button. */
  @Input() interactive = false;
  /** Declarative button command (`show-modal`, `close`, ...), for an interactive icon. */
  @Input() command?: string;
  /** The id of the element `command` acts on. */
  @Input() commandFor?: string;
}
