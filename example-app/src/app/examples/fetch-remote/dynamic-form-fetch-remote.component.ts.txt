import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms, PREFORMS_FETCHER } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';

import { createBattleForm } from './battle-form';
import { battleSummary } from './battle-rules';
import { pokemonFetcher } from './pokemon-api';

@Component({
  selector: 'app-dynamic-form-fetch-remote',
  template: `<preforms (submittedData)="logData($event)" [fields]="fields" className="pokemon" />`,
  styleUrl: './dynamic-form-fetch-remote.component.scss',
  imports: [Preforms],
  providers: [provideNativeForms(), { provide: PREFORMS_FETCHER, useValue: pokemonFetcher }],
  encapsulation: ViewEncapsulation.None,
})
export class DynamicFormFetchRemoteComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = createBattleForm();

  /** Shows the state of the battle after each attack. */
  logData(values: Record<string, unknown>) {
    this.formChange.emit(battleSummary(values));
  }
}
