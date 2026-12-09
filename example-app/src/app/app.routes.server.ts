import { RenderMode, ServerRoute } from '@angular/ssr';
import { EXAMPLES } from './examples';
import { GUIDES } from './guides.generated';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'guides/:id',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => GUIDES.map(({ id }) => ({ id })),
  },
  {
    path: 'examples/:id',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => EXAMPLES.map(({ id }) => ({ id })),
  },
  // Every other route (home, guides, leave-guard, not-found) takes no parameters.
  { path: '**', renderMode: RenderMode.Prerender },
];
