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
