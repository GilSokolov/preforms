import { Component, EventEmitter, Output } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { Submit } from '@preforms/ts/buttons';
import { EditorField } from './editor';

@Component({
  selector: 'app-lazy-loading',
  template: ` <preforms style="max-width: none" (submittedData)="logData($event)" [fields]="fields" /> `,
  imports: [Preforms],
})
export class LazyLoadingFieldsComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();
  fields = [new EditorField('blogContent', 'Blog post'), new Submit('Save')];
  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
