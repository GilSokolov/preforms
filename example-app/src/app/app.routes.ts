import { Routes } from '@angular/router';
import { canDeactivatePreforms } from '@preforms/angular/router';
import { LeaveGuardComponent } from './pages/leave-guard/leave-guard.component';
import { ExamplePageComponent } from './pages/example-page/example-page.component';
import { Home } from './pages/home/home';
import { exampleTitle, HOME_TITLE } from './seo';

export const routes: Routes = [
  { path: '', component: Home, title: HOME_TITLE },
  {
    path: 'leave-guard',
    component: LeaveGuardComponent,
    title: 'Leave guard | Preforms', canDeactivate: [canDeactivatePreforms] },
  {
    path: 'examples/:id',
    component: ExamplePageComponent,
    title: exampleTitle,
  },
];
