import { FormCaptionComponent } from "./form-caption.component";
import { FormDividerComponent } from "./form-divider.component";
import { FormImageComponent } from "./form-image.component";
import { FormLinkComponent } from "./form-link.component";
import { FormListComponent } from "./form-list.component";
import { FormSpacerComponent } from "./form-spacer.component";
import { FormTitleComponent } from "./form-title.component";

export * from "./form-caption.component";
export * from "./form-link.component";

export const DECORATIVE_FORM_ELEMENTS = [
  FormListComponent,
  FormImageComponent,
  FormTitleComponent,
  FormSpacerComponent,
  FormDividerComponent,
  FormCaptionComponent,
  FormLinkComponent,
];
