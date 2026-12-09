import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { applyMeta, pageMetaFor } from './seo';
import { provideNativeDateAdapter } from '@angular/material/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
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
    provideRouter(routes, withComponentInputBinding()),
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
    // Each route sets its own description, canonical link and Open Graph tags (SEO-2).
    provideAppInitializer(() => {
      const router = inject(Router);
      const meta = inject(Meta);
      const doc = inject(DOCUMENT);
      router.events
        .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
        .subscribe((e) => applyMeta(doc, meta, pageMetaFor(e.urlAfterRedirects)));
    }),
  ],
};
