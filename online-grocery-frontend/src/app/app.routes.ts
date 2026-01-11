import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  {
    path: 'login',
    loadComponent: () =>
      import('./auth/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./auth/register/register').then(m => m.RegisterComponent)
  },

  {
    path: 'admin',
    loadComponent: () =>
      import('./admin/dashboard/dashboard').then(m => m.DashboardComponent)
  },
  {
    path: 'admin/customers',
    loadComponent: () =>
      import('./admin/customers/customers').then(m => m.CustomersComponent)
  },
  {
    path: 'admin/categories',
    loadComponent: () =>
      import('./admin/categories/categories').then(m => m.CategoriesComponent)
  },
  {
    path: 'admin/products',
    loadComponent: () =>
      import('./admin/products/products').then(m => m.ProductsComponent)
  },
  {
    path: 'admin/orders',
    loadComponent: () =>
      import('./admin/orders/orders').then(m => m.OrdersComponent)
  },
  {
  path: 'admin/customers',
  loadComponent: () =>
    import('./admin/customers/customers')
      .then(m => m.CustomersComponent)
},
{
  path: 'customer',
  loadComponent: () =>
    import('./customer/dashboard/dashboard')
      .then(m => m.DashboardComponent)
},
{
  path: 'customer/products',
  loadComponent: () =>
    import('./customer/products/products')
      .then(m => m.ProductsComponent)
},
{
  path: 'customer/cart',
  loadComponent: () =>
    import('./customer/cart/cart')
      .then(m => m.CartComponent)
},
{
  path: 'customer/orders',
  loadComponent: () =>
    import('./customer/orders/orders')
      .then(m => m.OrdersComponent)
},
{
  path: 'customer/profile',
  loadComponent: () =>
    import('./customer/profile/profile')
      .then(m => m.ProfileComponent)
}




];
