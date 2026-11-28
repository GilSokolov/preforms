import { InjectionToken, Type } from '@angular/core';

export const PREFORMS_ELEMENTS = new InjectionToken<Map<string, Type<any>>>(
  'PREFORMS_ELEMENTS',
  {
    providedIn: 'root',
    factory: () => new Map<string, Type<any>>(),
  },
);
