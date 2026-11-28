import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideNativeDateAdapter } from '@angular/material/core';
import { provideRouter } from '@angular/router';
import { DECORATIVE_FORM_ELEMENTS, FieldActionContext } from '@preforms/angular/core';
import { PREFORMS_FIELD_ACTIONS } from '@preforms/angular/core';
import { routes } from './app.routes';
import { generatePassword } from './utils/generate-password';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { HttpClient, provideHttpClient, withFetch } from '@angular/common/http';
import { provideMarkdown } from 'ngx-markdown';
import { providePreformsLazyFields, providePreformsLoadAdapter } from '@preforms/angular/core';
import { HttpFetchAdapter } from './services/fetch';

export const appConfig: ApplicationConfig = {
  providers: [
    DECORATIVE_FORM_ELEMENTS,
    providePreformsLoadAdapter(HttpFetchAdapter),
    provideHttpClient(withFetch()),
    provideMarkdown({ loader: HttpClient }),
    provideBrowserGlobalErrorListeners(),
    provideNativeDateAdapter(),
    provideRouter(routes),
    providePreformsLazyFields([
      {
        type: 'editor',
        loader: () =>
          import('./custom-form-fields/editor/editor.component').then((m) => m.EditorComponent),
      },
    ]),
    {
      provide: PREFORMS_FIELD_ACTIONS,
      useValue: {
        randomize: (ctx: FieldActionContext) => {
          // Example: set a random value
          if (ctx.control && typeof ctx.control.setValue === 'function') {
            ctx.control.setValue(Math.floor(Math.random() * 100));
          }
        },
        uppercase: (ctx: FieldActionContext) => {
          const val = ctx.control.value;
          ctx.control.setValue(typeof val === 'string' ? val.toUpperCase() : val);
        },
        increment: (ctx: FieldActionContext) => {
          const val = ctx.control.value;
          ctx.control.setValue(typeof val === 'number' ? Math.min(val + 1, ctx.field.max) : val);
        },
        decrement: (ctx: FieldActionContext) => {
          const val = ctx.control.value;
          ctx.control.setValue(typeof val === 'number' ? Math.max(val - 1, ctx.field.min) : val);
        },
        generatePassword: (ctx: FieldActionContext) => {
          const newPwd = generatePassword(12, {
            uppercase: true,
            lowercase: true,
            numbers: true,
            symbols: true,
          });
          ctx.control.setValue(newPwd);
        },
      },
    },
    provideClientHydration(withEventReplay()),
  ],
};
