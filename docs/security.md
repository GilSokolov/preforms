# Security

A form definition is data, and data can come from a server, a user or a model. Preforms
treats the strings inside it as untrusted: it never compiles them to code, and it gives
you a way to limit where a form can send requests.

This page covers what is enforced today and what is still your job.

## Trust model: forms written by a model

A form from a language model is untrusted input, like one from a user. Treat it that way
even when the model means well, since a prompt-injected model writes what the attacker wants.

**What a form can do**, in any mode: show built-in fields with any text (drawn as text, never
as HTML), validate, run triggers (show, hide, set values, compute with the sandboxed
evaluator) and, with a fetch policy, request the hosts you list.

**What a form cannot do**: run code (no `eval`, no `new Function`; expressions are
interpreted), inject markup, reach a host outside `providePreformsFetchPolicy`, or, with
`[trusted]="false"`, use a component you did not build in, show a URL you did not allow, or
cost more than the limits below.

**What it can still do that you must decide**: ask for sensitive data (a field labelled
"Password" or "Card number" is just a field), point a link or image at an allowed host,
send submitted values to whatever `action` or submit handler you wire up, and mislead with
its wording.

**Your checklist for a model-built form**

1. Render it with `[trusted]="false"` and `providePreformsFetchPolicy({ allowedHosts: [...] })`.
2. Check it first with `validateForm(form, { json: true })` (or the MCP `validate_form`
   tool) and feed the issues back to the model.
3. Choose where submitted data goes. Never let the form pick the endpoint.
4. Re-validate and authorise every submitted value on the server.
5. Keep custom and lazy components out of reach: untrusted mode removes them.

## Expressions

`OutputField.calculation`, a trigger condition's `when` and the icon `visible` and
`expressions` options hold small expressions. They are parsed and interpreted by a sandboxed evaluator
(`evaluateExpression`, exported from `@preforms/angular/core`). Nothing is passed to
`eval` or `new Function`, and ESLint forbids both in this repo.

```ts
new OutputField({
  key: "total",
  calculation: "Number(price) * Number(qty)",
  for: ["price", "qty"],
});
```

Inside a `FieldArray` row, the expression sees the row's own fields by name, over the
form's: `"Number(price) * Number(qty)"` with `for: ["price", "qty"]` reads and watches that
row's `price` and `qty`. The longer `items[$index].price` form still works.

In a form built in the app, `calculation` may also be a function:
`calculation: (v) => Number(v.price) * Number(v.qty)`. It is the app's own code, so it runs
as it is, outside the sandbox. It receives the whole form value and, as a second argument,
`{ row, index }`: the values and position of the array row it sits in (both `undefined`
outside an array). A function is lost when the form is written as JSON (`validateForm` with
`json: true` reports it).

### What you can write

| Feature | Examples |
|---|---|
| Literals | `42`, `1.5e3`, `'text'`, `"text"`, `true`, `false`, `null`, `undefined`, `[1, 2]` |
| Arithmetic | `+ - * / % **`, unary `- +` |
| Comparison and logic | `== != === !== < > <= >=`, `&& \|\| ??`, `!`, `typeof` |
| Conditional | `hit ? 1 : 0` |
| Property access | `user.name`, `items[0].price`, `account?.bio`, `rows?.[0]` |
| Arrow functions | `items.reduce((sum, i) => sum + Number(i.price), 0)` |
| Globals | `Math` (`abs ceil floor max min pow round sign sqrt trunc PI E`), `Number` (also `isFinite isInteger isNaN`), `String`, `Boolean`, `parseInt`, `parseFloat`, `isNaN`, `Array.isArray`, `NaN`, `Infinity` |
| String methods | `at charAt endsWith includes indexOf localeCompare replace replaceAll slice split startsWith substring toLowerCase toString toUpperCase trim trimEnd trimStart` |
| Number methods | `toFixed toLocaleString toPrecision toString` |
| Array methods | `at every filter find findIndex includes indexOf join map reduce reduceRight slice some` (none of them change the array) |

Names resolve to the form's values first, then to the globals above. An unknown name is
an error, not a string.

### What is forbidden

- Anything outside the lists above: `window`, `globalThis`, `document`, `fetch`,
  `eval`, `Function`, `require`, `process`, `new`, `this`, `delete`, `in`, `instanceof`.
- `__proto__`, `constructor` and `prototype`, for reading and writing.
- Calling a function that is not on the allowlist, including `.call`, `.apply`, `.bind`.
- Array methods that mutate (`push`, `sort`, `splice`, ...) and `concat`.
- Template literals, object literals, spread, regular expressions, statements, `;`.
- Assignment (`=`, `+=`, `++`, ...) in `calculation` and `visible`. Icon `expressions`
  may assign to properties of `field`, for example `field.value++`.

### Limits

| Limit | Value |
|---|---|
| Expression length | 2,000 characters |
| Nesting depth | 50 |
| Evaluation steps | 20,000 |
| String length | 100,000 characters |

Going over a limit, or any other problem, throws an `ExpressionError`. An output field
logs it and shows nothing; a trigger logs it and changes nothing; an icon that cannot be
evaluated stays hidden.

## URL placeholders

`FETCH`, `VALIDATE_ASYNC` and network `LOAD` triggers can put values into a URL:

- `$value` is the value of the field that fired the trigger.
- `{key}` and `{path.to.key}` are other fields' values.

```ts
{ on: "change", do: "validateAsync", fetchUrl: "/api/check-username/$value" }
{ on: "change", do: "fetch", fetchUrl: "/api/price?amount={amount}&side={side}" }
```

A substituted value is percent-encoded, so typing `a/b?c` requests
`/api/check-username/a%2Fb%3Fc` and cannot add a path segment or a query parameter.
Every occurrence is replaced, and substituted text is never scanned again, so a typed
`{password}` does not pull in another field.

**Exception: a URL that is only a placeholder** (`fetchUrl: "$value"` or `"{typeUrl}"`)
is passed through as written, because the value is meant to be the whole URL, for
example a select option whose value is an API link. Pair this with a fetch policy.

## Sending requests through HttpClient

By default a form does not fetch anything: you add one with `providePreformsFetcher(...)`. To use
Angular's `HttpClient`, so that your interceptors, auth, base URL, test backend and
SSR transfer cache apply, add:

```ts
providers: [provideHttpClient(withInterceptors([authInterceptor])), providePreformsHttpFetcher()]
```

## Limiting where forms can send requests

```ts
providers: [
  providePreformsFetchPolicy({
    allowedHosts: ["api.example.com", "*.cdn.example.com"],
    allowRelative: true, // default
  }),
]
```

With a policy, a `FETCH`, `VALIDATE_ASYNC` or network `LOAD` request to any other host
is not sent. It is reported with `console.error`.

- `"api.example.com"` matches that host on any port. Add a port (`"localhost:3000"`)
  to require it.
- `"*.example.com"` matches subdomains, not `example.com` itself.
- Only `http:` and `https:` are allowed. `javascript:`, `data:`, `file:` and the rest are
  blocked. A `websocket` `LOAD` trigger may also use `ws:` and `wss:`, and its host is
  checked the same way; an `http` trigger cannot use a `ws:` URL.
- Relative URLs (`/api/items`) stay on your own origin and are allowed unless you set
  `allowRelative: false`.
- URLs are judged the way a browser reads them, so `https://api.example.com@evil.com/`,
  `//evil.com`, backslash and tab tricks and encoded hosts are all resolved to
  their real host before the check.

Without `providePreformsFetchPolicy` there is no limit. Add it whenever a form can come from a
server, a user or a model.

## Untrusted forms

For a form that came from a server, a user or a model, turn on untrusted mode:

```html
<preforms [schema]="fromServer" [trusted]="false" />
```

It does four things, and reports each one with `console.error`:

- **Built-in components only.** A field whose `component` is not built in (a custom or lazy
  component, which runs your own code) is removed.
- **URL fields are checked.** An `iframe` (`src`), `form-image` (`src`) or `link` (`href`)
  whose URL the fetch policy does not allow is removed. `javascript:`, `data:` and `mailto:`
  links are removed too, since only `http:` and `https:` pass.
- **The fetch policy is on.** `FETCH`, `VALIDATE_ASYNC` and `LOAD` requests are limited to
  your `providePreformsFetchPolicy`. With no policy provided, an untrusted form may reach
  nothing: no host, and no relative URL either. List what it may use, for example
  `allowedHosts: ["api.example.com"]` with `allowRelative: true`.
- **Limits.** A form with more than 500 fields, or nested deeper than 12 levels, is rejected
  (nothing renders and `console.error` says why). An `array` field holds at most 100 rows,
  whatever its `maxItems` says.

`trusted` is `true` by default, so a form you wrote yourself is not changed. The check
runs on the form's definition; it does not look at what a field's value later contains.

## Text is text

Text a form supplies (`label`, `description`, `hint`, `placeholder`, option labels, titles,
captions, list items, button labels, pattern messages, error text) is always drawn as text.
The renderers use Angular's text bindings and never `innerHTML`, so `<img onerror=...>` in a
label shows as those characters. `text-escaping.spec.ts` keeps it so: it renders a form with
markup in every one of those places and checks that no element is built from it.

## What is still your job

- **Custom load adapters.** The policy checks the `url` before your adapter runs, but a
  `LoadAdapter` is your code and can reach anything it wants.
- **Lazy custom fields** (`providePreformsLazyFields`) load components you registered.
  A form can only select from that list, so keep it to components you trust.
- **Server-side checks.** Client-side validation and the host allowlist are conveniences.
  Validate and authorise everything again on the server.
- **Fields that show URLs** (images, links, iframes) are only restricted in untrusted mode
  (`[trusted]="false"`). Without it they show any URL the form gives them.

Report a vulnerability by opening a private security advisory on the GitHub repository.
