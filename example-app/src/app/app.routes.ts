import { inject } from '@angular/core';
import { CanActivateFn, ResolveFn, Router, Routes } from '@angular/router';
import { canDeactivatePreforms } from '@preforms/angular/router';
import { LeaveGuardComponent } from './pages/leave-guard/leave-guard.component';
import { ExamplePageComponent } from './pages/example-page/example-page.component';
import { EXAMPLES } from './examples';
import { ExampleContent } from './example-registry';
import { Home } from './pages/home/home';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { exampleTitle, EXAMPLES_TITLE, guideTitle, GUIDES_TITLE, HOME_TITLE, NOT_FOUND_TITLE } from './seo';

/** An unknown example id goes to the not-found page instead of rendering an empty example. */
const exampleExists: CanActivateFn = (route) =>
  EXAMPLES.some((e) => e.id === route.paramMap.get('id')) || inject(Router).parseUrl('/not-found');

/** Loaded before the page shows, so the prerender waits for it too. */
const exampleContent: ResolveFn<ExampleContent> = (route) =>
  EXAMPLES.find((e) => e.id === route.paramMap.get('id'))!.load();

export const routes: Routes = [
  { path: '', component: Home, title: HOME_TITLE },
  {
    path: 'leave-guard',
    component: LeaveGuardComponent,
    title: 'Leave guard | Preforms', canDeactivate: [canDeactivatePreforms] },
  { path: 'guides', loadComponent: () => import('./pages/guide/guide.component').then((m) => m.GuideComponent), title: GUIDES_TITLE },
  { path: 'guides/:id', loadComponent: () => import('./pages/guide/guide.component').then((m) => m.GuideComponent), title: guideTitle },
  { path: 'examples', loadComponent: () => import('./pages/examples-index/examples-index.component').then((m) => m.ExamplesIndexComponent), title: EXAMPLES_TITLE },
  {
    path: 'examples/:id',
    component: ExamplePageComponent,
    canActivate: [exampleExists],
    resolve: { content: exampleContent },
    title: exampleTitle,
  },
  { path: '**', component: NotFoundComponent, title: NOT_FOUND_TITLE },
];
