---
"@preforms/ts": patch
"@preforms/mcp": patch
---

`validateValue` (and `submit_form` in `@preforms/mcp`) now accepts a captcha token and returns it in `value`, where it reported it as `unknown-field`. A missing token is now a `required` error. Verifying the token with the provider is still the server's job.
