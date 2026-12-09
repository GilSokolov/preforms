import { describe, expect, it } from 'vitest';
import { handleSignup, TAMPERED_BODY } from './server';

describe('handleSignup', () => {
  it('accepts a good body and types the number', () => {
    const result = handleSignup({ email: 'ann@example.com', age: '30', plan: 'team' });
    expect(result.valid).toBe(true);
    expect(result.value).toEqual({ email: 'ann@example.com', age: 30, plan: 'team' });
  });

  it('rejects the tampered body and drops the unknown key', () => {
    const result = handleSignup(TAMPERED_BODY);
    expect(result.valid).toBe(false);
    const codes = result.errors.map((e) => `${e.path}:${e.code}`);
    expect(codes).toEqual(expect.arrayContaining(['age:min', 'plan:option', 'isAdmin:unknown-field']));
    expect(result.value).not.toHaveProperty('isAdmin');
  });
});
