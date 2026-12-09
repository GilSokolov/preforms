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
    path: '**',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => EXAMPLES.map(({ id }) => ({ id })),
  },
];
