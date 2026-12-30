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
