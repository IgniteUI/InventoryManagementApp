import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProductsComponent } from './products/products.component';

export const routes: Routes = [
  { path: '', redirectTo: '/products', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent, data: { text: 'Dashboard' } },
  { path: 'products', component: ProductsComponent, data: { text: 'Products' } }
];

export const mainNavItems = [
  { path: '/dashboard', icon: 'store_mall_directory', text: 'Dashboard' },
  { path: '/products', icon: 'label', text: 'Products' },
];
