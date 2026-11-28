import type { CaptchaProvider } from "./captcha-provider";
import { loadScript } from "./captcha-provider";

const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

interface TurnstileApi {
  render(el: HTMLElement, params: Record<string, unknown>): string;
  reset(id: string): void;
  remove(id: string): void;
}

/**
 * Cloudflare Turnstile. The script loads when the first captcha field renders, not
 * before. Allow `https://challenges.cloudflare.com` in `script-src` and `frame-src`.
 *
 * @example
 * providePreformsCaptcha({ turnstile: turnstile() })
 */
export function turnstile(options: { scriptUrl?: string } = {}): CaptchaProvider {
  return {
    async render(el, { siteKey, theme, language, action, extra, onToken, onExpire, onError }) {
      await loadScript(options.scriptUrl ?? SCRIPT);
      const api = (globalThis as { turnstile?: TurnstileApi }).turnstile;
      if (!api) throw new Error("Turnstile loaded but window.turnstile is missing.");

      const id = api.render(el, {
        ...extra,
        sitekey: siteKey,
        theme,
        language,
        action,
        callback: onToken,
        "expired-callback": onExpire,
        "error-callback": onError,
      });
      return { reset: () => api.reset(id), destroy: () => api.remove(id) };
    },
  };
}
