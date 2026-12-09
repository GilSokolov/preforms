import { Routes } from '@angular/router';
import { canDeactivatePreforms } from '@preforms/angular/router';
import { LeaveGuardComponent } from './pages/leave-guard/leave-guard.component';
import { ExamplePageComponent } from './pages/example-page/example-page.component';
import { Home } from './pages/home/home';
import { exampleTitle, guideTitle, GUIDES_TITLE, HOME_TITLE } from './seo';

export const routes: Routes = [
  { path: '', component: Home, title: HOME_TITLE },
  {
    path: 'leave-guard',
    component: LeaveGuardComponent,
    title: 'Leave guard | Preforms', canDeactivate: [canDeactivatePreforms] },
  { path: 'guides', loadComponent: () => import('./pages/guide/guide.component').then((m) => m.GuideComponent), title: GUIDES_TITLE },
  { path: 'guides/:id', loadComponent: () => import('./pages/guide/guide.component').then((m) => m.GuideComponent), title: guideTitle },
  {
    path: 'examples/:id',
    component: ExamplePageComponent,
    title: exampleTitle,
  },
];
