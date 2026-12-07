# Agent skills

A skill that teaches a coding agent to build a Preforms form: read the reference, write plain
JSON, validate it with `npx @preforms/ts validate`, fix what it reports, then render it.

Both files below hold the same instructions (a spec keeps them equal).

## Claude Code

Copy the folder into your project (shared with your team through git) or into your home folder
(all projects):

```sh
# one project, from the root of your app
mkdir -p .claude/skills && cp -r path/to/preforms/agent-skills/build-preforms-form .claude/skills/

# all projects
mkdir -p ~/.claude/skills && cp -r path/to/preforms/agent-skills/build-preforms-form ~/.claude/skills/
```

Claude then loads it when a request is about building a Preforms form, or you can ask for it by
name (`/build-preforms-form`).

## Cursor

Copy the rule into your project:

```sh
mkdir -p .cursor/rules && cp path/to/preforms/agent-skills/cursor/preforms-form.mdc .cursor/rules/
```

It is an agent-requested rule: Cursor reads its `description` and applies it when the task fits.

## What it relies on

- `node_modules/@preforms/ts/CHEATSHEET.md`, shipped in `@preforms/ts` after 1.0.0 (older
  versions: the skill falls back to https://preforms.dev/llms-full.txt).
- The `preforms validate` command in `@preforms/ts`.
