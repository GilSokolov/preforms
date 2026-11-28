---
"@preforms/ts": minor
"@preforms/angular": minor
---

Add size and count limits to the file field.

- `FileField` takes `maxSize` and `minSize` (bytes, checked on each file) and `maxFiles`. A bad choice fails with the `maxSize`, `minSize` or `maxFiles` error and a message such as "must be at most 2 MB per file". An empty field is left to `required`.
- The validators are exported from `@preforms/angular/core` (`maxFileSizeValidator`, `minFileSizeValidator`, `maxFilesValidator`, `formatBytes`).
- Fix: the Material file field never showed its error text or marked its input invalid. It now does.
