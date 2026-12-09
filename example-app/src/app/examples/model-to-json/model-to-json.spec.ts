import { TestBed } from '@angular/core/testing';
import { validateForm } from '@preforms/ts';
import { describe, expect, it } from 'vitest';
import { ModelToJsonComponent } from './model-to-json.component';

describe('model to JSON', () => {
  it('the JSON of a class-built form is a valid JSON form', () => {
    const component = TestBed.runInInjectionContext(() => new ModelToJsonComponent());
    const issues = validateForm(JSON.parse(component.json), { json: true }).filter((i) => i.severity === 'error');
    expect(issues).toEqual([]);
    expect(component.fromJson.map((f) => f.key)).toEqual(component.model.map((f) => f.key));
  });
});
