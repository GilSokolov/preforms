---
"@preforms/angular": minor
---

New `[trusted]` input on `<preforms>`. With `[trusted]="false"` (for a form from a server, a user or a model) only built-in components render, an `iframe`, `form-image` or `link` whose URL the fetch policy does not allow is removed, and the fetch policy is on even if the app set none: it then allows no host and no relative URL. Each removal and blocked request is reported with `console.error`. The default is `true`, so existing forms are unchanged.
