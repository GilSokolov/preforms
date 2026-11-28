---
"@preforms/angular": minor
---

Validation messages can be overridden per error key. Add `provideValidationMessages({ required: () => "ist erforderlich" })` (or provide the `VALIDATION_MESSAGES` token) and the listed keys replace the English defaults in the inline error and the error summary; keys you leave out keep their default. A message is a function of the field, so it can read `field.minLength` and the like. The error line is still "<label> <message>", and a `message` set on a rule still wins.
