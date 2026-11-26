# Icons

A field can draw icons beside its control. The library handles when they show and what they
do; the host app chooses how they look.

## Icons beside the control

Put icons in the field's `icons`. `side` is `left` or `right`:

```ts
new TextField({
  key: "search",
  icons: [
    { side: "left", name: "search" },
    { side: "right", name: "clear", expressions: ["field.value = null"], visible: "field.value" },
  ],
});
```

An icon with `visible`, `expressions`, `action`, `emit` or `command` is a button; any other is
plain decoration. Both renderers draw them inside the control (the Material prefix and suffix).

## Choosing how icons look

`provideNativeForms()` draws the icon's `name` as text (an emoji or a ligature font works);
`provideMaterialForms()` draws `<mat-icon>`. To use something else, extend `IconView` and
register it after those:

```ts
@Component({
  selector: "app-icon-view",
  imports: [MatIcon],
  template: `
    @if (interactive) {
      <button type="button" [attr.title]="title"><mat-icon>{{ name }}</mat-icon></button>
    } @else {
      <mat-icon [attr.title]="title">{{ name }}</mat-icon>
    }
  `,
})
export class AppIconView extends IconView {}

providers: [provideNativeForms(), providePreformsIconView(AppIconView)];
```

The view gets only `name`, `title`, `interactive`, `command` and `commandFor`. It gets no field,
no control and no callback, so it cannot read or change form state: it is representation only.
The click on an interactive icon is handled by the library, so the view adds no handler.

## Icons beside text

Give a plain icon a `slot` to put it beside the label, hint or description instead of the control:

```ts
icons: [
  { side: "left", name: "info", slot: "label" },
  { side: "right", name: "help", slot: "hint", title: "Why we ask" },
]
```

`slot` is `"label"`, `"title"`, `"hint"` or `"description"`; leave it out for the control. These are
decoration only: `action`, `visible` and `expressions` are not allowed on them. The renderers draw
them for the label, hint and description of the native wrapper and the Material input, number,
textarea, select, autocomplete, datepicker and file fields.

The gap between a text icon and its text is `--preforms-icon-gap` (default `0.35em`). Set it on the
form, a wrapper or `:root`; `0` removes it.

In your own components, put `preformsIconSlot` on the element that holds the text:

```html
<legend preformsIconSlot="label" [field]="field">{{ field.label }}</legend>
```

## In your own components

Draw a field's icons with `<preforms-control-icons>`:

```html
<preforms-control-icons side="left" [field]="field" [control]="control" />
```
