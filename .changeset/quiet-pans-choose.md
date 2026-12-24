---
"@preforms/angular": patch
---

A single select whose value matches no option now shows nothing selected, or its `placeholder`, instead of the first option. A required select no longer looks filled in while its control is empty, and the only option of a list can be picked. The control's value is not changed.

Also: server HTML of the native select now marks the chosen option, and the Material single select matches a value by its text (`"2"` selects the option `2`) and shows `placeholder`.
