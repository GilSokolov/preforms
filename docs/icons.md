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
textarea, select, autocomplete, datepicker and file fields. A `Fieldset` takes `icons` too
(`slot: "label"`, drawn beside its legend, native and Material), and so do the legends of the radio
group, checkbox group and native date range.

A `Fieldset`'s `className` goes on its `<fieldset>` element, so a host stylesheet can target one
fieldset without `:has()` tricks. A radio group's fieldset has the class `preforms-radio-group` and a
checkbox group's `preforms-checkbox-group`.

`icons` is on every element (it lives on the base class), but an element only draws the ones its
renderer supports: text-slot icons where listed above, and icons beside the control only on a field
with a control. On `FormRow`, `FormGrid`, `FormActions` and `Details` nothing is drawn yet.

Give a native `Fieldset` the class `preforms-card` (`className: "preforms-card"`) to draw the legend
inside the box, as a header band, instead of on its border. The band and padding come from the
`--preforms-card-*` tokens (see the angular README).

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

## Line icons

The default view draws a name as text. To draw line icons, give `providePreformsSvgIcons` a map
from name to SVG path data (24 x 24 grid, drawn with `stroke="currentColor"`, so an icon takes the
text colour). Lucide and Feather icons are written this way:

```ts
providers: [
  provideNativeForms(),
  providePreformsSvgIcons({
    layers: [
      "m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",
      "m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65",
    ],
  }),
],
```

A name that is not in the map (an emoji, a ligature) is still drawn as text. Only path data from
your own map reaches the DOM, never markup, so there is no sanitizer to bypass.

## Focus ring

The native inputs, selects and textareas draw their own focus ring. When a wrapper draws it
instead, set `--preforms-focus-outline: none` on the form and style your own. Material controls
draw focus through `mat-form-field`, so style that with Material's own tokens.
