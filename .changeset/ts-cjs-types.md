---
"@preforms/ts": patch
---

Fix the TypeScript types for CommonJS consumers.

- The package shipped a CJS build but only `.d.ts` files, which TypeScript reads as ESM, so `require("@preforms/ts")` under `node16` or `nodenext` got the wrong module type. Each entry point now ships `.d.cts` next to `.d.ts`, and `exports` points `import` and `require` at their own types.
- The build runs with `--clean`, so stale declaration files no longer end up in the tarball.
