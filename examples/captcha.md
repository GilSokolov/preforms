# Captcha (Turnstile)

A Captcha field draws a Cloudflare Turnstile widget and holds submit back until it has a token. The token proves nothing in the browser: your server must verify it with your secret key before it trusts the request. This demo uses Cloudflare's test key and a stand-in for the server. Sign up, then post without a token or with a made-up one.

Live demo: https://preforms.dev/examples/captcha

## Component (captcha.component.ts)

```typescript
import { Component, EventEmitter, Output, signal, ViewEncapsulation } from '@angular/core';
import { providePreformsCaptcha, turnstile } from '@preforms/angular/captcha';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { handleSignup, signupFields, type SignupResult, type VerifyToken } from './server';

// Stands in for `turnstileVerify(secret)`: a secret key must never reach the browser, so this
// demo accepts the one token that Cloudflare's test site key hands out.
const demoVerify: VerifyToken = async (token) => token === 'XXXX.DUMMY.TOKEN.XXXX';

@Component({
  selector: 'app-captcha',
  templateUrl: './captcha.component.html',
  styleUrl: './captcha.component.scss',
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [provideNativeForms(), providePreformsCaptcha({ turnstile: turnstile() })],
})
export class CaptchaExampleComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  readonly fields = signupFields();
  readonly result = signal<SignupResult | undefined>(undefined);

  /** Stands in for a POST: the "server" verifies the body and answers. */
  async send(body: unknown) {
    const answer = await handleSignup(body, demoVerify);
    this.result.set(answer);
    this.formChange.emit(
      answer.valid ? answer.value : { rejected: answer.errors.map((e) => e.path) },
    );
  }
}
```

## HTML (captcha.component.html)

```html
<div class="card">
  <header>
    <h3>Create your account</h3>
    <p>Prove you are human, then sign up.</p>
  </header>

  <preforms (submittedData)="send($event)" [fields]="fields" />

  @if (result(); as result) {
    <section class="answer" [class.rejected]="!result.valid" aria-label="Server answer">
      @if (result.valid) {
        <p><strong>Accepted.</strong> The token is genuine.</p>
      } @else {
        <p role="alert"><strong>Rejected by the server.</strong></p>
        <ul>
          @for (error of result.errors; track error.path) {
            <li><code>{{ error.path }}</code> {{ error.message }}</li>
          }
        </ul>
      }
    </section>
  }
</div>

<div class="bot">
  <p>A script can post to your server without ever showing the widget. Try it:</p>
  <button type="button" (click)="send({ email: 'bot@example.com' })">Send without a token</button>
  <button type="button" (click)="send({ email: 'bot@example.com', captcha: 'made-up' })">
    Send a made-up token
  </button>
</div>
```

## SCSS (captcha.component.scss)

```css
// Not encapsulated, so that the width and button rules reach inside <preforms>.
// Everything is scoped under the component's own element.
app-captcha {
  display: block;
  max-width: 26rem;
  --preforms-field-width: 100%;

  .card,
  .bot {
    border: 1px solid var(--preforms-border, #d0d7de);
    border-radius: 0.75rem;
  }

  .card {
    padding: 1.5rem;
    background: var(--preforms-surface, #f6f8fa);
  }

  header {
    margin-bottom: 1.25rem;

    h3 {
      margin: 0;
      font-size: 1.15rem;
    }

    p {
      margin: 0.25rem 0 0;
      color: var(--preforms-muted, #656d76);
      font-size: 0.875rem;
    }
  }

  preforms .preforms-input,
  preforms button {
    box-sizing: border-box;
    width: 100%;
  }

  .answer {
    margin-top: 1rem;
    padding: 0.75rem 1rem;
    border-left: 3px solid #2da44e;
    border-radius: 0.375rem;
    background: rgb(45 164 78 / 0.12);
    font-size: 0.875rem;

    &.rejected {
      border-color: var(--preforms-danger, #dc2626);
      background: rgb(220 38 38 / 0.12);
    }

    p,
    ul {
      margin: 0;
    }

    ul {
      padding-left: 1.1rem;
    }
  }

  .bot {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 1rem;
    padding: 1rem 1.5rem;
    border-style: dashed;

    p {
      flex-basis: 100%;
      margin: 0;
      color: var(--preforms-muted, #656d76);
      font-size: 0.875rem;
    }

    button {
      flex: 1;
      padding: 0.5rem 0.75rem;
      border: 1px solid var(--preforms-border, #d0d7de);
      border-radius: var(--preforms-radius, 0.5rem);
      background: transparent;
      color: inherit;
      font: inherit;
      font-size: 0.8rem;
      cursor: pointer;

      &:hover {
        border-color: var(--preforms-accent, #6552e8);
      }
    }
  }
}
```

## Server (server.ts)

```typescript
import { validateValue, type ValueResult } from '@preforms/ts';
import { Submit } from '@preforms/ts/buttons';
import { Captcha } from '@preforms/ts/fields';
import { Email } from '@preforms/ts/semantic';

/** Cloudflare's public test site key: the widget always passes. Use your own in production. */
export const SITE_KEY = '1x00000000000000000000AA';

/**
 * The form the server owns. The browser renders it; the server checks what comes back.
 * A function, so each caller gets its own field objects: a rendered form changes them.
 */
export const signupFields = () => [
  new Email({ label: 'Email', placeholder: 'you@example.com', required: true }),
  new Captcha({
    provider: 'turnstile',
    siteKey: SITE_KEY,
    theme: 'dark',
    // Turnstile's own option: stretch the widget to the width of the form.
    providerOptions: { size: 'flexible' },
  }),
  new Submit('Sign up'),
];

/** Asks the captcha service whether a token is genuine. */
export type VerifyToken = (token: string) => Promise<boolean>;

/**
 * Turnstile's check. It needs your secret key, so it runs on the server only. A token is
 * good once and for five minutes: Cloudflare refuses it the second time.
 */
export const turnstileVerify =
  (secret: string): VerifyToken =>
  async (token) => {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret, response: token }),
    });
    const result = (await response.json()) as { success: boolean };
    return result.success;
  };

export interface SignupResult {
  valid: boolean;
  value: ValueResult['value'];
  errors: { path: string; message: string }[];
}

/**
 * What a request handler does with a submitted body: verify the token first, then check the
 * rest against the form, and trust only `value`.
 *
 * @example
 * await handleSignup(request.body, turnstileVerify(process.env['TURNSTILE_SECRET']!));
 */
export async function handleSignup(body: unknown, verify: VerifyToken): Promise<SignupResult> {
  const captcha = (body as { captcha?: unknown } | null)?.captcha;

  if (typeof captcha !== 'string' || !captcha || !(await verify(captcha))) {
    return {
      valid: false,
      value: {},
      errors: [{ path: 'captcha', message: 'The verification token is missing or not genuine.' }],
    };
  }
  const result = validateValue(signupFields(), body);
  // The token has done its job: it is not part of the data you keep.
  const { captcha: _token, ...value } = result.value;
  return { ...result, value };
}
```
