import { describe, expect, it } from 'vitest';
import { loadForm } from './load-form';

describe('loadForm', () => {
  it('returns normalized fields for a valid form', () => {
    const { fields, problems } = loadForm(
      JSON.stringify({ fields: [{ component: 'select', key: 'color', options: ['red'] }] }),
    );
    expect(problems).toEqual([]);
    expect(fields?.[0]).toMatchObject({ id: 'color', label: 'Color', options: [{ value: 'red', label: 'Red' }] });
  });

  it('reports text that is not JSON', () => {
    const { fields, problems } = loadForm('{ nope');
    expect(fields).toBeUndefined();
    expect(problems[0]).toMatch(/^Not valid JSON/);
  });

  it('reports a trigger that aims at an id nothing has, and renders nothing', () => {
    const { fields, problems } = loadForm(
      JSON.stringify({
        fields: [
          {
            component: 'checkbox',
            key: 'a',
            id: 'a',
            triggers: [{ on: 'change', do: 'update', target: 'missing', state: { hidden: true } }],
          },
        ],
      }),
    );
    expect(fields).toBeUndefined();
    expect(problems.join()).toContain('missing');
  });
});
