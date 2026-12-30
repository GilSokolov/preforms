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
