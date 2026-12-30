# Live Quotes

A EUR/USD order ticket whose prices follow a stream.

- **One form trigger:** `load` on `init` subscribes once for the whole form.
- **`mode: 'values'`:** each `{ bid, ask, time, id }` message sets the fields it names.
- **A live total:** a calculated field follows the prices, the side and the amount.
- **The quote id:** a hidden field sends back the id of the prices that were on screen.

The same setup fits anywhere a server pushes values into an open form: FX or crypto order tickets,
betting odds, auction bids, live checkout totals or stock levels, and device readings an operator
signs off with a reading ID. Be careful with fields the user edits: each message overwrites every
field it names.

The quotes are simulated in the browser: there is no server.

Live demo: https://preforms.dev/examples/live-quotes

## Form (quote-form.ts)

```typescript
import { FormSchema, LoadTrigger, Submit, TriggerAction } from '@preforms/ts';
import { InputField, NumberField, OutputField, Radio } from '@preforms/ts/fields';
import { FormGrid, Title, TitleLevel } from '@preforms/ts/layout';

const price = (key: string, label: string) =>
  new NumberField({ key, label, readonly: true, required: true, step: 0.00001 });

// The form's own trigger: one subscription, whatever the number of fields.
const quotes: LoadTrigger = {
  on: 'init',
  do: TriggerAction.LOAD,
  protocol: 'websocket',
  url: 'wss://quotes.example.com/EURUSD',
  // Each message sets the fields its keys name. `time` names none, so it is ignored.
  mode: 'values',
};

export const quoteForm = new FormSchema({
  fields: [
    new Title('EUR/USD', TitleLevel.H3),
    // You sell at the bid and buy at the ask.
    new FormGrid([price('bid', 'Sell (bid)'), price('ask', 'Buy (ask)')], { columns: '1fr 1fr', gap: '12px' }),
    // The id of the quote on screen goes back with the order.
    new InputField({ type: 'hidden', key: 'id', hidden: true }),
    new Radio({
      key: 'side',
      label: 'Side',
      value: 'buy',
      required: true,
      options: [
        { value: 'buy', label: 'Buy' },
        { value: 'sell', label: 'Sell' },
      ],
    }),
    new NumberField({
      key: 'amount',
      label: 'Amount (EUR)',
      value: 10000,
      min: 1000,
      step: 1000,
      required: true,
    }),
    // Follows both the stream and what the user picks.
    new OutputField({
      key: 'total',
      label: 'Estimated total',
      for: ['side', 'amount', 'bid', 'ask'],
      calculation: (v) => {
        const rate = v.side === 'sell' ? v.bid : v.ask;
        return rate && v.amount ? `${(rate * v.amount).toFixed(2)} USD` : 'Waiting for a quote';
      },
    }),
    new Submit('Place order'),
  ],
  triggers: [quotes],
});
```

## Adapter (quote-adapter.ts)

```typescript
import { Injectable } from '@angular/core';
import { LoadAdapter } from '@preforms/angular/core';
import { Observable } from 'rxjs';

/**
 * Serves `websocket` triggers. This one makes its quotes up, so the demo needs no server.
 * A real one opens a `WebSocket(trigger.url)` here, passes each parsed message to
 * `subscriber.next`, and closes the socket in the returned teardown.
 */
@Injectable()
export class SimulatedQuoteAdapter implements LoadAdapter {
  protocol = 'websocket';

  execute() {
    return new Observable((subscriber) => {
      let mid = 1.085;
      let count = 0;
      let timer: ReturnType<typeof setTimeout>;

      const send = () => {
        // A random walk that drifts back to 1.085, with a spread that widens at times.
        mid += (Math.random() - 0.5) * 0.0003 + (1.085 - mid) * 0.02;
        const half = 0.00005 + Math.random() * 0.00006;
        subscriber.next({
          bid: Number((mid - half).toFixed(5)),
          ask: Number((mid + half).toFixed(5)),
          time: Date.now(),
          id: `q-${Date.now().toString(36)}-${++count}`,
        });
        // Real ticks arrive unevenly.
        timer = setTimeout(send, 250 + Math.random() * 1250);
      };

      send();
      return () => clearTimeout(timer);
    });
  }
}
```

## Component (live-quotes.component.ts)

```typescript
import { Component, EventEmitter, Output } from '@angular/core';
import { Preforms, providePreformsLoadAdapter } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';

import { SimulatedQuoteAdapter } from './quote-adapter';
import { quoteForm } from './quote-form';

@Component({
  selector: 'app-live-quotes',
  template: `<preforms [schema]="schema" (submittedData)="formChange.emit($event)" />`,
  imports: [Preforms],
  providers: [provideNativeForms(), providePreformsLoadAdapter(SimulatedQuoteAdapter)],
})
export class LiveQuotesComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  schema = quoteForm;
}
```
