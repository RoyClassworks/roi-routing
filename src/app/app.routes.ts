import { Routes } from '@angular/router';
import { Shop } from './shop/shop';
import { About } from './about/about';
import { Product } from './product/product';
import { BassList } from './shop/bass-list/bass-list';
import { Accessories } from './shop/accessories/accessories';

export const routes: Routes = [
  { path: '', component: Shop },
  {
    path: 'shop',
    component: Shop,
    children: [
      { path: 'basses', component: BassList },
      { path: 'accessories', component: Accessories }
    ]
  },
  { path: 'about', component: About },
  { path: 'product/:id', component: Product }
];
