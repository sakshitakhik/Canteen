import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Login } from './login/login';
import { Cart } from './cart/cart';
import { Menu } from './menu/menu';
import { Order } from './order/order';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: '', component: Dashboard ,pathMatch:'full'},
  { path: 'cart', component: Cart },
  { path: 'menu', component: Menu },
  { path: 'order', component: Order },

];
