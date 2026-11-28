import { Routes } from '@angular/router';
import { canDeactivatePreforms } from '@preforms/angular/router';
import { LeaveGuardComponent } from './pages/leave-guard/leave-guard.component';
import { ExamplePageComponent } from './pages/example-page/example-page.component';
import { Home } from './pages/home/home';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'leave-guard', component: LeaveGuardComponent, canDeactivate: [canDeactivatePreforms] },
  {
    path: 'examples/:id',
    component: ExamplePageComponent,
  },
];
