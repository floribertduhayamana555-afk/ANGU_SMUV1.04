import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';
import { authGuard } from './features/auth/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadChildren: () =>
      import('./features/auth/auth-module').then(m => m.AuthModule),
  },
  {
    path: '',
    component: MainLayout,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./features/dashboard/dashboard-module').then(m => m.DashboardModule),
      },
      {
        path: 'drugs',
        loadChildren: () =>
          import('./features/drugs/drugs-module').then(m => m.DrugsModule),
      },
      {
        path: 'shelves',
        loadChildren: () =>
          import('./features/shelves/shelves-module').then(m => m.ShelvesModule),
      },
      {
        path: 'packages',
        loadChildren: () =>
          import('./features/packages/packages-module').then(m => m.PackagesModule),
      },
      {
        path: 'types',
        loadChildren: () =>
          import('./features/types/types-module').then(m => m.TypesModule),
      },
      {
        path: 'units',
        loadChildren: () =>
          import('./features/units/units-module').then(m => m.UnitsModule),
      },
      {
        path: 'families',
        loadChildren: () =>
          import('./features/families/families-module').then(m => m.FamiliesModule),
      },
      {
        path: 'incidents',
        loadChildren: () =>
          import('./features/incidents/incidents-module').then(m => m.IncidentsModule),
      },
      {
        path: 'operations',
        loadChildren: () =>
          import('./features/operations/operations-module').then(m => m.OperationsModule),
      },
      {
        path: 'purchases',
        loadChildren: () =>
          import('./features/purchases/purchases-module').then(m => m.PurchasesModule),
      },
      {
        path: 'sales',
        loadChildren: () =>
          import('./features/sales/sales-module').then(m => m.SalesModule),
      },
      {
        path: 'posts',
        loadChildren: () =>
          import('./features/posts/posts-module').then(m => m.PostsModule),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./features/auth/profile.component').then(m => m.ProfileComponent),
      },
      {
        path: 'profil',
        loadComponent: () =>
          import('./features/description/description.component').then(m => m.DescriptionComponent),
      },
      {
        path: 'users',
        loadChildren: () =>
          import('./features/users/users-module').then(m => m.UsersModule),
      },
      {
        path: 'suppliers',
        loadChildren: () =>
          import('./features/suppliers/suppliers-module').then(m => m.SuppliersModule),
      },
      {
        path: 'pharmacy',
        loadChildren: () =>
          import('./features/pharmacy/pharmacy-module').then(m => m.PharmacyModule),
      },
      {
        path: 'stocks',
        loadComponent: () =>
          import('./features/stocks/stocks.component').then(m => m.StocksComponent),
      },
      {
        path: 'roles',
        loadComponent: () =>
          import('./features/roles/roles.component').then(m => m.RolesComponent),
      },
    ],
  },
];
