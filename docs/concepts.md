# Concepts

Preforms has four ideas: **fields**, **triggers**, **projections** and **aggregates**. This
page says what each one is, how they connect, and then uses all four in one form.

## The one idea

A form is data. A form is a list of fields, and a field can carry triggers that say what
happens when something changes. Nothing in that list needs a component, a subscription or a
class of your own, so the whole definition can be plain objects or JSON, and a server can
send it (see "Definition is portable data" in the [README](../README.md)).

## How the pieces connect

```mermaid
flowchart LR
  E["Event<br/>init, change, blur, custom:*"] --> T{"Trigger<br/>condition?"}
  T -- "no match" --> X["nothing happens"]
  T -- "match" --> A["Action (do)<br/>update, toggle, fetch,<br/>validate, validateAsync, load,<br/>submit, reset, dialogs, emit"]
  A -- "fetch" --> P["Projection<br/>response to field props"]
  P --> S["Field state<br/>value, options, label, hidden..."]
  A -- "update, toggle" --> S
  A -- "validate, validateAsync" --> V["Errors on the field"]
  R["FieldArray rows"] --> G["Aggregates<br/>sum, count, avg, product, unique"]
  G --> V
```

An event comes in. A trigger that listens for it checks its `condition`, then runs its action.
Most actions end as new **field state**; validation actions end as errors. A `fetch` passes the
response through a **projection** first. Array rows are different: an **aggregate** watches all
the rows together and reports one error for the array.

## Field

A field is a model such as `TextField`, `Select` or `NumberField`. It has a `key` (its
name in the form value), its settings (`label`, `required`, `hidden`, `options`...) and
optionally its triggers. Field state is live: a trigger can change any of it after the form
has rendered.

```ts
new TextField({ key: "email", label: "Email", required: true });
```

A field with no `label` gets one made from its `key` (`notes` becomes "Notes"). Pass
`label: ""` for none.

## Trigger

A trigger is `on` + `do`, with optional settings:

| Part | Meaning |
|---|---|
| `on` | The event, or a list of events: a field event (`init`, `change`, `input`, `blur`, `focus`, `select`, `check`, `uncheck`, `click`), a form event, or `custom:name` |
| `do` | The action: `update`, `toggle`, `fetch`, `validate`, `validateAsync`, `load`, `submit`, `reset`, `openDialog`, `closeDialog`, `emit` |
| `condition` | Run only when it passes: a value, a list, an operator, an expression (`{ when: "qty > 10" }`) or a function. An `update` can give `else` the state for when it does not |
| `source` / `target` | `source`: listen to another field's events (the trigger sits on the field it acts on). `target`: which fields an `update`, `toggle` or dialog action changes; it defaults to the field that owns the trigger. A `fetch` patches the owning field and ignores `target` |
| `once` / `debounce` | Fire a single time, or wait until the user stops typing (milliseconds) |

```ts
new UserName({
  triggers: [
    {
      on: FieldEventType.CHANGE,
      do: TriggerAction.VALIDATE_ASYNC,
      fetchUrl: "/api/check-username/$value",
      debounce: 300,
    },
  ],
});
```

## Projection

A projection turns an API response into field state. It belongs to a `fetch` trigger and says
which part of the response to read (`source`), which property of the target field to set
(`projection.target`) and how to shape each item (`select`). A string `select` gives a plain
array; an object `select` maps new names to paths in each item.

```ts
projection: {
  target: "options",        // property to set on the field
  source: "results",        // the response is { results: [...] }
  select: { value: "url", label: "name" },
}
```

The projection's `target` is *which property* of the field to set. (A trigger's own `target`
picks the fields for `update`, `toggle` and dialog actions; `fetch` patches the field that owns
the trigger.)

## Aggregate

An aggregate is a rule over all the rows of a `FieldArray`: `sum`, `count`, `avg`, `product`
(multiply the listed fields in each row, then add up the rows) or `unique`. It compares the
result with a `value` using an operator (`eq`, `gt`, `gte`, `lt`, `lte`) and shows `message`
when the rule fails. Rows can be added and removed and the rule keeps working.

```ts
Aggregate.product({
  field: ["price", "qty"],
  operator: "lte",
  value: 2000,
  message: "total cannot exceed $2000",
});
```

## All four together

A shipping form: choosing a country loads the cities for it, and the order lines cannot add up
to more than $2000.

```ts
const fields = [
  new Select({
    key: "country",
    label: "Country",
    options: [
      { value: "us", label: "United States" },
      { value: "fr", label: "France" },
    ],
  }),
  new Select({
    key: "city",
    label: "City",
    options: [],
    triggers: [
      {
        on: FieldEventType.CHANGE,            // event
        source: "country",                        // ...of the country field
        do: TriggerAction.FETCH,                  // action
        fetchUrl: "/api/cities?country=$value",   // $value = the country just chosen
        mode: "patch",
        projection: {
          target: "options",                      // set the city field's options
          select: { value: "id", label: "name" }, // response: [{ id, name }, ...]
        },
      },
    ],
  }),

  new FieldArray({
    key: "items",
    addButton: true,
    removeButton: true,
    fields: [
      new NumberField({ key: "price", label: "Price" }),
      new NumberField({ key: "qty", label: "Quantity" }),
    ],
    aggregates: [
      Aggregate.product({
        field: ["price", "qty"],
        operator: "lte",
        value: 2000,
        message: "total cannot exceed $2000",
      }),
    ],
  }),
];
```

Read it with the diagram: the `change` event on `country` reaches the trigger on `city`, the
trigger runs `fetch`, the projection shapes the response into `options`, and the `city` field now
has those options. A `fetch` always patches the field that owns the trigger, so the trigger sits
on the field that receives the data and `source` names the field it listens to. The `items` rows never touch a trigger; their aggregate checks the whole array
whenever a row changes.

## Where next

- [README](../README.md): the same ideas with more examples, forms from JSON and from a server
- [Accessibility](accessibility.md) and [Security](security.md)
- Roadmap steps DOCS-1 (API reference) and DOCS-3 (cookbook) will cover every export and more recipes
