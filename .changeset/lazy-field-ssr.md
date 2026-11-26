---
"@preforms/angular": patch
---

Fix `NG0205: Injector has already been destroyed` when a field loads lazily during a server render. Rendering a field is now a pending task, so the application is not stable until the field is drawn and a prerender waits for it, and a field is not created after its view or the application is gone. Before, such a prerender silently left lazily loaded fields out of the HTML.
