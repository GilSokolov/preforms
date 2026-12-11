import {
  afterNextRender,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  signal,
} from "@angular/core";
import { FormControl } from "@angular/forms";
import { Captcha, FormEventType } from "@preforms/ts";
import { BaseFieldComponent, PreformsElement, FormEvent } from "@preforms/angular/core";
import { PREFORMS_CAPTCHA_PROVIDERS, type CaptchaWidget } from "./captcha-provider";

/**
 * The `Captcha` renderer: finds the provider the field names, lets it draw its
 * widget, and keeps the control's value equal to the current token (empty while there is
 * none, so the required rule holds submit back). Tokens are single-use, so the widget is
 * reset after every submit and every form reset.
 */
@PreformsElement({ component: "captcha" })
@Component({
  selector: "preforms-captcha",
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
    }
    .preforms-captcha-error {
      margin: 0.25rem 0 0;
      color: var(--preforms-danger, #dc2626);
    }
  `,
  template: `
    @if (failure()) {
      <small class="preforms-captcha-error" role="alert">{{ failure() }}</small>
    }
    @if (error) {
      <small class="preforms-captcha-error" [id]="errorId">{{ error }}</small>
    }
  `,
})
export class CaptchaComponent extends BaseFieldComponent<FormControl<string | null>, Captcha> {
  private readonly providers = inject(PREFORMS_CAPTCHA_PROVIDERS, { optional: true });
  private readonly lifetime = inject(DestroyRef);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  /** Why the widget is missing or broken, shown instead of leaving a silent blank. */
  protected readonly failure = signal("");

  private readonly changeDetector = inject(ChangeDetectorRef);

  private widget?: CaptchaWidget;
  private destroyed = false;

  constructor() {
    super();
    this.lifetime.onDestroy(() => {
      this.destroyed = true;
      this.widget?.destroy();
    });
    // The widget gets an element of its own, ahead of the error lines, for the provider to
    // fill. afterNextRender runs in the browser only, and providers touch the DOM.
    afterNextRender(() => {
      const el = this.host.ownerDocument.createElement("div");
      el.className = "preforms-captcha-widget";
      this.host.prepend(el);
      void this.draw(el);
    });
  }

  /** A token is good for one submit: once the form has gone out, drop it and ask for a new check. */
  @FormEvent(FormEventType.SUBMIT)
  protected onSubmitted() {
    this.control.setValue(null);
    this.widget?.reset();
  }

  /** A form reset has emptied the control, which leaves the widget showing a solved check. */
  @FormEvent(FormEventType.RESET)
  protected onFormReset() {
    this.widget?.reset();
  }

  private async draw(el: HTMLElement) {
    const { provider: name, siteKey, theme, language, action, providerOptions } = this.field;
    const provider = this.providers?.[name];
    if (!provider) {
      this.fail(
        `Captcha provider "${name}" is not registered. Add it with providePreformsCaptcha().`,
        "The verification could not be loaded.",
      );
      return;
    }

    // The widget calls back from outside Angular, and this view is OnPush: without the mark
    // the "required" error stays on screen after the check has passed.
    const set = (token: string | null) => {
      this.control.setValue(token);
      this.changeDetector.markForCheck();
    };

    try {
      const widget = await provider.render(el, {
        siteKey,
        theme,
        language,
        action,
        extra: providerOptions,
        onToken: (token) => set(token),
        onExpire: () => set(null),
        onError: (err) => {
          set(null);
          this.fail(`Captcha provider "${name}" reported an error.`, "The verification failed. Try again.", err);
        },
      });
      // The form was torn down while the script was loading.
      if (this.destroyed) {
        widget.destroy();
        return;
      }
      this.widget = widget;
    } catch (err) {
      this.fail(
        `Captcha provider "${name}" could not render.`,
        "The verification could not be loaded. Check your connection or any blocker, then reload.",
        err,
      );
    }
  }

  private fail(log: string, message: string, err?: unknown) {
    console.error(log, err ?? "");
    this.failure.set(message);
  }
}
