# Security policy

## Reporting a vulnerability

Please do not open a public issue for a security problem.

Use GitHub's private reporting instead: open the **Security** tab of the
[repository](https://github.com/GilSokolov/preforms), choose **Report a vulnerability**,
and describe the problem. Include the form definition (code or JSON) that shows it, the
package versions, and what an attacker could do with it.

You can expect a first reply within a few days. We will agree on a fix and a release
date with you, and credit you in the changelog if you want that.

## Supported versions

Preforms is 0.x. Only the latest published version of `@preforms/ts` and
`@preforms/angular` gets security fixes.

## What counts

Form definitions can come from a server, a CMS or a language model, so treat them as
untrusted input. These are in scope:

- Running code from a form definition: the `calculation` expression on `OutputField`,
  icon expressions, or anything that reaches `eval` or `new Function`.
- Reaching a host a form should not reach: `fetchUrl`, `LOAD` urls and the URL
  placeholders (`$value`, `{field}`), including bypasses of `providePreformsFetchPolicy`.
- Markup or script injected through text a form supplies, such as a label, description
  or hint.
- Prototype pollution through a form definition or a submitted value.

These are not vulnerabilities in Preforms, but your application's job: authentication on
the endpoints a form calls, validating submitted values on the server, and deciding
which hosts a form may reach. [docs/security.md](docs/security.md) explains how the
sandbox works, what it forbids, and what is still left to you. Its
[trust model](docs/security.md#trust-model-forms-written-by-a-model) covers forms written by
a language model.
