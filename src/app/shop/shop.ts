import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <h1 class="text-2xl font-bold mb-4"> !!!!!!!!!!!!!!!חנות גיטרות בס</h1>
    <nav class="flex gap-4 mb-4">
      <a routerLink="basses">בסס</a>
      <a routerLink="accessories">אביזרים</a>
    </nav>
    <router-outlet></router-outlet>
  `
})
export class Shop {}
