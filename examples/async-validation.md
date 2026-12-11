# Async Validation

Check a value against your server while the user fills in the form, here whether a username is taken.

**Try this:** type `admin` and press Tab: the field says it is already taken. Change it to `ann` and the error clears.

A `VALIDATE_ASYNC` trigger calls `fetchUrl` each time the value changes, with `$value` replaced by what was typed. The reply names the field by `id` and lists its errors, or `null` when the value is fine.

```ts
new UserName({
  triggers: [
    {
      on: FieldEventType.CHANGE,
      do: TriggerAction.VALIDATE_ASYNC,
      fetchUrl: '/api/check-username/$value',
    },
  ],
});

// The reply for "admin":
[{ id: 'username', errors: { taken: { message: 'already taken' } } }];
```

This demo has no server: `providePreformsFetcher` answers the request in the browser.

Live demo: https://preforms.dev/examples/async-validation

## async-validate.component.ts

```typescript
import { Component, EventEmitter, Output } from '@angular/core';
import { Preforms } from '@preforms/angular/core';

import { providePreformsFetcher } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { FieldEventType, TriggerAction } from '@preforms/ts';
import { Submit } from '@preforms/ts/buttons';
import { UserName } from '@preforms/ts/semantic';
import { of } from 'rxjs';

@Component({
  selector: 'app-async-validate',
  template: `<preforms (submittedData)="logData($event)" [fields]="fields" />`,
  imports: [Preforms],
  providers: [
    provideNativeForms(),
    providePreformsFetcher((url: string) => {
      if (url.includes('/check-username/')) {
        const value = url.split('/').pop();

        const errors = value === 'admin' ? { taken: { message: 'already taken' } } : null;

        return of([{ errors, id: 'username' }]);
      }

      return of([]);
    }),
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
```
