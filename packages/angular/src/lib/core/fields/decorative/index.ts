import { CaptionComponent } from "./caption.component";
import { DividerComponent } from "./divider.component";
import { FormImageComponent } from "./form-image.component";
import { LinkComponent } from "./link.component";
import { ListComponent } from "./list.component";
import { SpacerComponent } from "./spacer.component";
import { TitleComponent } from "./title.component";

export * from "./caption.component";
export * from "./link.component";

export const DECORATIVE_FORM_ELEMENTS = [
  ListComponent,
  FormImageComponent,
  TitleComponent,
  SpacerComponent,
  DividerComponent,
  CaptionComponent,
  LinkComponent,
];
