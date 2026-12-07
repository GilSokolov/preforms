---
"@preforms/angular": minor
---

The native renderer now draws `Toggle` (`component: "toggle"`) as a switch: a checkbox with `role="switch"` and a boolean value. Before, a form with a toggle failed under the native provider with "Unknown field type: toggle".
