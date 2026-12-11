import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CaptchaExampleComponent } from './captcha.component';
import { handleSignup, type VerifyToken } from './server';

const genuine: VerifyToken = async (token) => token === 'good';

describe('handleSignup', () => {
  it('accepts a verified token and keeps it out of the value', async () => {
    const result = await handleSignup({ email: 'ann@example.com', captcha: 'good' }, genuine);
    expect(result).toEqual({ valid: true, value: { email: 'ann@example.com' }, errors: [] });
  });

  it('rejects a missing or made-up token', async () => {
    for (const body of [{ email: 'ann@example.com' }, { email: 'ann@example.com', captcha: 'x' }]) {
      const result = await handleSignup(body, genuine);
      expect(result.valid).toBe(false);
      expect(result.errors.map((e) => e.path)).toEqual(['captcha']);
    }
  });

  it('still checks the other values when the token is genuine', async () => {
    const result = await handleSignup({ captcha: 'good', isAdmin: true }, genuine);
    expect(result.valid).toBe(false);
    expect(result.errors.map((e) => e.path)).toEqual(expect.arrayContaining(['email', 'isAdmin']));
  });
});

describe('captcha example', () => {
  afterEach(() => {
    delete (globalThis as { turnstile?: unknown }).turnstile;
  });

  it('sends the widget token with the form and has the server accept it', async () => {
    let solve!: (token: string) => void;
    (globalThis as { turnstile?: unknown }).turnstile = {
      render: (_el: HTMLElement, params: { callback: (token: string) => void }) => {
        solve = params.callback;
        return 'widget';
      },
      reset: () => {},
      remove: () => {},
    };

    const fixture = TestBed.createComponent(CaptchaExampleComponent);
    const submitted = vi.fn();
    fixture.componentInstance.formChange.subscribe(submitted);
    await fixture.whenStable();

    // jsdom does not fetch scripts, so say that Turnstile's has loaded.
    const script = await vi.waitFor(() => {
      const found = document.querySelector('script[src*="turnstile"]');
      expect(found).not.toBeNull();
      return found!;
    });
    script.dispatchEvent(new Event('load'));
    await vi.waitFor(() => expect(solve).toBeDefined());

    const el = fixture.nativeElement as HTMLElement;
    const email = el.querySelector<HTMLInputElement>('input[type="email"]')!;
    email.value = 'ann@example.com';
    email.dispatchEvent(new Event('input'));
    solve('XXXX.DUMMY.TOKEN.XXXX');
    el.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));

    await vi.waitFor(() => expect(submitted).toHaveBeenCalledWith({ email: 'ann@example.com' }));
  });
});
