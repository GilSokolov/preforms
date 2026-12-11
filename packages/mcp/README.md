# @preforms/mcp

An [MCP](https://modelcontextprotocol.io) server that lets an AI agent work with Preforms forms
instead of guessing at them. It runs over stdio and has no Angular in it.

**[Full docs and examples ->](https://preforms.dev/)**

## Tools

| Tool | What it does |
|---|---|
| `list_fields` | Every built-in component with a one-line summary. `cheatsheet: true` adds the field and trigger cheatsheet |
| `get_field_schema` | The strict JSON Schema of one component, with the definitions it refers to |
| `validate_form` | Checks a form written as JSON. Each issue has a path, code, message and fix; repair until `ok` is true |
| `normalize_form` | Fills in `id`, `name`, `label`, `kind` and option objects as the renderer does, then validates |
| `render_preview` | One static HTML page for the form, plus its issues |
| `form_from_schema` | A form from a JSON Schema, or from a schema or JSON request body of an OpenAPI document. Resolves local `$ref` and `allOf`; edit the schema instead of writing the form |
| `submit_form` | Check values against a form: typed values plus issues with a path and code. Declared rules only; triggers and cross-field rules are not run |

A form is the field list, or an object with `fields`. Pass it as JSON (a string is accepted too).
Pass `components` to accept custom component names.

`validate_form` runs the same checks as `npx @preforms/ts validate`, in JSON mode: a function
anywhere in the form is an error.

### What `render_preview` is

An approximation, not the Angular renderer. It draws the common fields (inputs, selects,
radios, checkboxes, toggles, buttons, headings, links and the layout containers) as plain HTML.
Triggers do not run, nothing is validated, and a component it does not draw shows a labelled
placeholder. Everything in the form is escaped and the page forbids scripts. It returns the HTML
as text: save it as a `.html` file to open it. There is no screenshot.

## Use it

> **Not yet on npm.** The `npx` commands below work once `@preforms/mcp` is published.

Claude Code:

```sh
claude mcp add preforms -- npx -y @preforms/mcp
```

Claude Desktop, in `claude_desktop_config.json`:

```json
{ "mcpServers": { "preforms": { "command": "npx", "args": ["-y", "@preforms/mcp"] } } }
```

The server reads the strict schema and cheatsheet from the `@preforms/ts` it depends on, so the
answers match the version you installed.
