import { InjectionToken, type Provider } from "@angular/core";
import { CaptchaFieldComponent } from "./captcha-field.component";

/** What a `Captcha` asks a provider to draw. */
export interface CaptchaRenderOptions {
  siteKey: string;
  theme?: "light" | "dark" | "auto";
  language?: string;
  action?: string;
  /** Provider-specific render options from the field, passed through as they are. */
  extra?: Record<string, unknown>;
  /** The check passed: `token` is what the server must verify. */
  onToken(token: string): void;
  /** The token ran out (providers expire them after a few minutes) and is no longer good. */
  onExpire(): void;
  /** The check failed or could not run, for example because the script is blocked. */
  onError(error?: unknown): void;
}

/** A widget a provider drew. */
export interface CaptchaWidget {
  /** Throws the current token away and asks for a new check. */
  reset(): void;
  /** Removes the widget. */
  destroy(): void;
}

/**
 * A bot-check service. The library knows nothing about any one service: it hands the
 * provider an element and options, and the provider loads its own script, draws its
 * widget in `el`, and reports tokens through the callbacks. Verifying a token is the
 * server's job, never the provider's.
 */
export interface CaptchaProvider {
  /** Loads the provider's script on first use, then draws the widget. */
  render(el: HTMLElement, options: CaptchaRenderOptions): Promise<CaptchaWidget>;
}

/** The registered providers by name; the name is the `provider` of a `Captcha`. */
export const PREFORMS_CAPTCHA_PROVIDERS = new InjectionToken<Record<string, CaptchaProvider>>(
  "PREFORMS_CAPTCHA_PROVIDERS",
);

/**
 * Turns on the `captcha` field and registers captcha providers by name. Add it where the
 * form is used, or once in the application providers, next to `provideNativeForms()` or
 * `provideMaterialForms()`. Only an app that calls it pays for the field.
 *
 * @example
 * bootstrapApplication(App, {
 *   providers: [providePreformsCaptcha({ turnstile: turnstile() })],
 * });
 */
export function providePreformsCaptcha(providers: Record<string, CaptchaProvider>): Provider[] {
  return [{ provide: PREFORMS_CAPTCHA_PROVIDERS, useValue: providers }, CaptchaFieldComponent];
}

const scripts = new Map<string, Promise<void>>();

/**
 * Loads a script once and resolves when it has run. Calls for the same URL share one
 * request, and a failure is forgotten so the next attempt tries again. For providers.
 */
export function loadScript(src: string): Promise<void> {
  const known = scripts.get(src);
  if (known) return known;

  const load = new Promise<void>((resolve, reject) => {
    if (typeof document === "undefined") {
      reject(new Error("Captcha scripts load in the browser only."));
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Could not load ${src}.`));
    document.head.appendChild(script);
  });

  scripts.set(src, load);
  load.catch(() => scripts.delete(src));
  return load;
}
