---
"@preforms/angular": minor
---

`@FormEvent` now fires for `change`, `focus`, `blur`, `become_dirty` and `become_pristine`. They were declared in `FormEventType` but never emitted, so a handler on them silently never ran. `change`, `focus` and `blur` carry the field's name as `fieldKey` (`change` also carries `value`); `become_dirty` and `become_pristine` fire when the form's pristine state flips (first edit; reset, a successful submit, or a new `[value]`). `init` is still not emitted: it would fire in `ngOnInit`, before any field or listener exists.
