import { Component } from "@angular/core";
import { Link } from "@preforms/ts";
import { PreformsElement } from "../../decorators";
import { BaseFieldComponent } from "..";
import { ControlIconsComponent } from "../../icons";

@PreformsElement({ component: "link" })
@Component({
  selector: "preforms-link",
  template: `
    <a
      [href]="field.href"
      [attr.target]="field.target"
      [attr.rel]="field.rel"
      [class]="['preforms-link', field.className]"
      [style]="field.style"
    >
      <preforms-control-icons side="left" [field]="field" [control]="control" />
      {{ field.label }}
      <preforms-control-icons side="right" [field]="field" [control]="control" />
    </a>
  `,
  imports: [ControlIconsComponent],
})
export class LinkComponent extends BaseFieldComponent<never, Link> {

}
