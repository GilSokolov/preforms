---
"@preforms/ts": minor
"@preforms/angular": minor
---

One `update` trigger can now keep a property right for both outcomes. A `condition` may be an expression over the form's values (`{ when: "p1.left === 0 || p2.left === 0" }`, run in the same sandbox as an output's calculation), `else` is the state to apply when the condition does not pass, and `on` also takes a list of events.

`BaseTrigger.on` is now `OneOrMany<TriggerEvent>`: code that reads it must handle a list. A custom `TriggerContext` needs `evaluate` to run `when` conditions.
