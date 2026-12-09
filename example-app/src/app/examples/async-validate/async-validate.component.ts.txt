import { Component, EventEmitter, Output } from '@angular/core';
import { Preforms } from '@preforms/angular/core';

import { PREFORMS_FETCHER } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
import { FieldEventType, TriggerAction } from '@preforms/ts';
import { Submit } from '@preforms/ts/buttons';
import { UserName } from '@preforms/ts/semantic';
import { of } from 'rxjs';

@Component({
  selector: 'app-async-validate',
  template: `<preforms (submittedData)="logData($event)" [fields]="fields" />`,
  imports: [Preforms],
  providers: [
    NATIVE_FORM_ELEMENTS,
    {
      provide: PREFORMS_FETCHER,
      useValue: (url: string) => {
        if (url.includes('/check-username/')) {
          const value = url.split('/').pop();

          const errors = value === 'admin' ? { taken: { message: 'already taken' } } : null;

          return of([{ errors, id: 'username' }]);
        }

        return of([]);
      },
    },
  ],
})
export class AsyncValidationComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new UserName({
      triggers: [
        {
          on: FieldEventType.CHANGE,
          do: TriggerAction.VALIDATE_ASYNC,
          fetchUrl: '/api/check-username/$value',
        },
      ],
      required: true,
    }),
    new Submit(),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
