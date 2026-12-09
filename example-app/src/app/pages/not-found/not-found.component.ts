import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <h1>Page not found</h1>
    <p>There is nothing at this address. Pick an example from the list, or <a routerLink="/">go to the home page</a>.</p>
  `,
})
export class NotFoundComponent {}
