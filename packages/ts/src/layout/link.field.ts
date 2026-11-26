import { FieldDecorative, AbstractFormElementConfig } from "../core";

export interface LinkConfig extends Partial<AbstractFormElementConfig> {
  href: string;
  target?: "_blank" | "_self";
  rel?: string;
}

/**
 * A navigational link, styled like a control but rendered as an anchor.
 *
 * Use for OAuth redirects, "terms and conditions", or any destination
 * outside the form's own submit/trigger flow.
 *
 * @example
 * new Link({ href: "/auth/google", label: "Continue with Google", icons: [{ name: "google", side: "left" }] });
 * new Link({ href: "/terms", label: "Terms and conditions", target: "_blank" });
 */
export class Link extends FieldDecorative {
  href: string;
  target?: string;
  rel?: string;

  constructor(config: LinkConfig) {
    super({
      ...config,
      component: "link",
    });

    this.href = config.href;
    this.target = config.target;
    this.rel = config.rel;
  }
}
