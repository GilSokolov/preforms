import { describe, expect, it } from 'vitest';
import { FORM_JSON_SCHEMA } from '@preforms/ts/json-schema';
import { generateForm, type Generate } from './generate-form';
import { scriptedModel } from './scripted-model';

const run = (prompt: string, generate: Generate = scriptedModel, options = {}) =>
  generateForm(prompt, generate, FORM_JSON_SCHEMA, options);

describe('generateForm', () => {
  it('sends the problem back and returns the corrected, normalized form', async () => {
    const result = await run('A signup form');
    expect(result.attempts.map((a) => a.problems.length > 0)).toEqual([true, false]);
    expect(result.attempts[0]!.problems[0]).toContain('compnay');
    const company = (result.form!.fields as { key?: string }[]).find((f) => f.key === 'company');
    expect(company).toMatchObject({ id: 'company', name: 'company', label: 'Company' });
  });

  it('does the same for the other canned form', async () => {
    const result = await run('Collect feedback');
    expect(result.attempts).toHaveLength(2);
    expect(result.form).toBeDefined();
  });

  it('gives the model the rules, the schema and the problems', async () => {
    const seen: Parameters<Generate>[0][] = [];
    await run('signup', async (request) => {
      seen.push(request);
      return scriptedModel(request);
    });
    expect(seen[0]!.system).toContain('Preforms');
    expect(seen[0]!.schema).toBe(FORM_JSON_SCHEMA);
    expect(seen[1]!.messages.at(-1)!.content).toMatch(/^Fix these problems.*compnay/s);
  });

  it('reads JSON inside a code fence', async () => {
    const answer = '```json\n{"fields":[{"component":"input","key":"a"}]}\n```';
    expect((await run('x', async () => answer)).form).toBeDefined();
  });

  it.each([
    ['text that is not JSON', 'not json'],
    ['an object with no fields', '{}'],
  ])('reports %s and gives up after the attempts', async (_, answer) => {
    const result = await run('x', async () => answer, { attempts: 2 });
    expect(result.form).toBeUndefined();
    expect(result.attempts).toHaveLength(2);
    expect(result.attempts[1]!.problems).toHaveLength(1);
  });

  it('adds the problems of a custom check, and accepts custom components', async () => {
    const answer = JSON.stringify({ fields: [{ component: 'map', key: 'm' }] });
    expect((await run('x', async () => answer, { attempts: 1 })).form).toBeUndefined();
    expect((await run('x', async () => answer, { components: ['map'] })).form).toBeDefined();
    const checked = await run('x', async () => answer, { components: ['map'], attempts: 1, check: () => ['no maps'] });
    expect(checked.attempts[0]!.problems).toEqual(['no maps']);
  });
});
