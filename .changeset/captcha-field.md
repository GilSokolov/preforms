---
"@preforms/angular": minor
"@preforms/ts": minor
---

Add a `CaptchaField` that holds back submit until a bot check has passed, with the check service pluggable.

- `new CaptchaField({ provider: "turnstile", siteKey })` in `@preforms/ts` (component `captcha`). The widget's token becomes the field's value, so it travels in the submitted data under `captcha` (or your `key`). The field is always required. A form built on a server picks the service by name.
- `CaptchaProvider`, in the new `@preforms/angular/captcha` entry point, is the contract for a service: it loads its own script, draws a widget, and reports a token, an expiry or an error. `provideCaptcha({ name: provider })` registers providers by name and turns the field on; `loadScript` is exported to write your own provider.
- `turnstile()` is the first adapter. Its script loads when the first captcha field renders, and only an app that imports it pays for it.
- Tokens are single-use: the widget resets after every submit that goes out and after a form reset, and the value is cleared when a token expires. A missing provider or a blocked script shows a visible message.
- The token proves nothing alone. Your server must verify it with the service and your secret key.
