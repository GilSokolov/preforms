---
"@preforms/ts": minor
"@preforms/angular": minor
---

Add `Timezone`, an autocomplete preconfigured with the IANA time zone list (`key: "timezone"`; the value is the zone id such as `Europe/Oslo`). `Country` is now an autocomplete too instead of a select, so a long list is typed and filtered rather than scrolled.

`Autocomplete` has an `optionsOnly` setting: a non-empty value that is not one of the options fails with an `option` error, in the renderer and in `validateForm`. `Country` and `Timezone` turn it on; set `optionsOnly: false` to allow free text. Off by default for a plain `Autocomplete`, which in `validateForm` no longer rejects values outside its options.
