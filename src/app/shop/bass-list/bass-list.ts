import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-bass-list',
  standalone: true,
  imports: [RouterLink],
  template: `
    <ul>
      <li><a routerLink="/product/1">Fender Jazz Bass</a></li>
      <li><a routerLink="/product/2">Music Man StingRay</a></li>
      <li><a routerLink="/product/3">Ibanez SR</a></li>
    </ul>
  `
})
export class BassList {}
