import { Component, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Preforms } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
import { HasPreforms } from '@preforms/angular/router';
import { Submit } from '@preforms/ts/buttons';
import { TextField } from '@preforms/ts/fields';
import { Email } from '@preforms/ts/semantic';

/**
 * Leaving with unsaved changes: edit a field, then follow the link, or reload the tab.
 * The route's `canDeactivate: [canDeactivatePreforms]` asks first (see app.routes.ts);
 * `warnOnUnload` covers closing or reloading the tab. Save, and both stay quiet.
 */
@Component({
  selector: 'app-leave-guard',
  imports: [Preforms, RouterLink],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `
    <main class="demo">
      <h1>Unsaved changes</h1>
      <p>
        Edit a field, then follow the link below or reload the tab: you are asked first.
        Press Save and you can leave without a prompt.
      </p>
      <preforms #f="preforms" [fields]="fields" warnOnUnload (submittedData)="saved = true" />
      <p>
        @if (f.state.dirty()) { You have unsaved changes. } @else if (saved) { Saved. }
      </p>
      <a routerLink="/">Leave this page</a>
    </main>
  `,
  styles: `
    .demo {
      margin: 0 auto;
      max-width: 40rem;
      padding: 2rem;
      font-family: system-ui, sans-serif;
    }
  `,
})
export class LeaveGuardComponent implements HasPreforms {
  // The guard reads this: it is what `HasPreforms` asks a routed component for.
  @ViewChild(Preforms, { static: true }) preforms!: Preforms;

  saved = false;

  fields = [
    new TextField({ key: 'name', label: 'Name' }),
    new Email({ key: 'email', label: 'Email' }),
    new Submit('Save'),
  ];
}
