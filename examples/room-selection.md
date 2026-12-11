# Dynamic Content

Shows how triggers can dynamically reveal content based on a selected value. Selecting a room type displays the corresponding title and description.

Live demo: https://preforms.dev/examples/room-selection

## room-selection.component.ts

```typescript
import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { Submit } from '@preforms/ts/buttons';
import { Select } from '@preforms/ts/fields';
import { Divider, Title, TitleLevel, Caption } from '@preforms/ts/layout';

@Component({
  selector: 'app-room-selection',
  template: `<preforms (submittedData)="logData($event)" [fields]="fields" />`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [provideNativeForms()],
})
export class RoomSelectionComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new Select({
      key: 'room',
      value: 'king',
      label: 'Choose a room',
      options: ['king', 'queen', 'junior'],
      required: true,
      triggers: [
        {
          on: 'change',
          do: 'update',
          state: { hidden: true },
          target: [
            'king-title',
            'queen-title',
            'junior-title',
            'king-description',
            'queen-description',
            'junior-description',
          ],
        },
        {
          on: 'change',
          do: 'update',
          state: { hidden: false },
          target: ['$value-title', '$value-description'],
        },
      ],
    }),

    new Divider({ label: 'Room Details' }),

    new Title({ value: 'King Room', id: 'king-title' }, TitleLevel.H2),
    new Title({ value: 'Queen Room', hidden: true, id: 'queen-title' }, TitleLevel.H2),
    new Title({ value: 'Junior Room', hidden: true, id: 'junior-title' }, TitleLevel.H2),

    new Caption({
      value: `A majestic retreat designed for travelers who appreciate space and elegance. 
The King Room features a sprawling bed fit for royalty, panoramic city views, 
and an oversized lounge area perfect for relaxing after a day of adventure.`,
      id: 'king-description',
    }),

    new Caption({
      value: `Comfort meets sophistication in the Queen Room. Cozy yet stylish, 
it boasts a plush queen-sized bed, ambient lighting, and curated decor.`,
      hidden: true,
      id: 'queen-description',
    }),

    new Caption({
      value: `The Junior Room is compact but clever. Smart furniture and quirky 
design touches make it perfect for travelers who want efficiency with style.`,
      hidden: true,
      id: 'junior-description',
    }),

    new Submit('Book Room'),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
```
