---
"@preforms/angular": patch
---

Fix `NumberField` in the Material renderer. Its component was registered as `preforms-number`, but the model asks for `number`, so rendering it threw `Unknown field type: number`. It is now registered as `number`.
