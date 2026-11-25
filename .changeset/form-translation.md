---
"@preforms/angular": minor
---

Translate forms in one place. `provideFormTranslation({ translate, language })` calls `translate(key, fallback)` for every label, placeholder, hint, description, title, decorative text and option label, with keys like `email.label` or `country.option.de`. Returning nothing keeps the definition's text. When `language` is a signal, changing it translates the forms on screen in place, keeping the typed values. `provideFormTranslation` also takes a function that runs in an injection context, to use services such as Transloco. Works for forms from JSON or a server, and plugs into `$localize`, Transloco or ngx-translate.
