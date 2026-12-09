import { AsyncPipe, NgClass } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CATEGORIES, ExampleDefinition } from '../../example-registry';
import { EXAMPLES } from '../../examples';
import { SidenavService } from '../../services/sidenav.service';
interface CategoryGroup {
  name: string;
  examples: ExampleDefinition[];
}
@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
  imports: [RouterLink, NgClass, AsyncPipe],
})
export class SidebarComponent {
  sidenav = inject(SidenavService);
  groupedExamples: CategoryGroup[] = [];

  constructor() {
    this.groupedExamples = this.groupByCategory(EXAMPLES);
  }

  /** Groups in the order of `CATEGORIES`; inside a group, the order of `EXAMPLES`. */
  private groupByCategory(examples: ExampleDefinition[]): CategoryGroup[] {
    return CATEGORIES.map((category) => ({
      name: category.title,
      examples: examples.filter((e) => e.category === category.id),
    })).filter((group) => group.examples.length > 0);
  }
}
