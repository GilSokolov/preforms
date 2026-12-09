import { CaptionComponent } from "./caption.component";
import { DividerComponent } from "./divider.component";
import { FormImageComponent } from "./form-image.component";
import { LinkComponent } from "./link.component";
import { ListComponent } from "./list.component";
import { SpacerComponent } from "./spacer.component";
import { TitleComponent } from "./title.component";

export * from "./caption.component";
export * from "./link.component";

/**
 * @example
 * ```ts
 * import { DECORATIVE_FORM_ELEMENTS } from "@preforms/angular/core";
 *
 * // The title, caption, divider, list, image, link and spacer components. preformsProviders() includes them.
 * const providers = [DECORATIVE_FORM_ELEMENTS];
 * ```
 */
export const DECORATIVE_FORM_ELEMENTS = [
  ListComponent,
  FormImageComponent,
  TitleComponent,
  SpacerComponent,
  DividerComponent,
  CaptionComponent,
  LinkComponent,
];
