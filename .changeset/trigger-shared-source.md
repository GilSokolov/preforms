---
"@preforms/angular": patch
---

A field with several triggers that listen to the same `source` ran each of them once per trigger. They now run once per event, so a `toggle` no longer flips back and a request is not sent twice.
