import { Provider } from "@angular/core";
import {
  FORM_TRANSLATION,
  FormTranslation,
} from "../tokens/form-translation.token";

/**
 * Translates the texts of every form: labels, placeholders, hints, descriptions, titles,
 * decorative text and option labels. Fields keep plain strings (the fallback), so forms from
 * JSON or a server work the same. `translate` is called for each text with a key built from
 * the field's key, such as `email.label`, `email.hint` or `country.option.de`.
 *
 * When `language` is a signal, switching it translates the forms already on screen.
 *
 * Pass a function to use services: it runs in an injection context, so `inject()` works.
 *
 * @example
 * provideFormTranslation(() => {
 *   const transloco = inject(TranslocoService);
 *   return {
 *     translate: (key, fallback) => {
 *       const text = transloco.translate(`form.${key}`);
 *       return text === `form.${key}` ? fallback : text;
 *     },
 *     language: toSignal(transloco.langChanges$),
 *   };
 * })
 */
export function provideFormTranslation(
  options: FormTranslation | (() => FormTranslation),
): Provider {
  return typeof options === "function"
    ? { provide: FORM_TRANSLATION, useFactory: options }
    : { provide: FORM_TRANSLATION, useValue: options };
}
