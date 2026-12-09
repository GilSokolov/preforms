import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { describe, expect, it } from 'vitest';
import { routes } from './app.routes';
import { EXAMPLES } from './examples';
import { NotFoundComponent } from './pages/not-found/not-found.component';

describe('routes', () => {
  const navigate = async (url: string) => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    });
    const router = TestBed.inject(Router);
    await router.navigateByUrl(url);
    return router.url;
  };

  it('sends an unknown example id to the not-found page', async () => {
    expect(await navigate('/examples/nope')).toBe('/not-found');
  });

  it('renders the not-found page for an unknown path', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    expect(await harness.navigateByUrl('/nowhere/at/all')).toBeInstanceOf(NotFoundComponent);
  });

  it('keeps a known example id', async () => {
    const id = EXAMPLES[0].id;
    expect(await navigate(`/examples/${id}`)).toBe(`/examples/${id}`);
  });
});
