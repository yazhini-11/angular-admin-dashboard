import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { unsavedGuard } from './core/guards/unsaved.guard';

const edit = () => import('./features/employees/employee-edit.component').then(m => m.Edit);
export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./pages/login/login.component').then(m => m.Login) },
  { path: 'admin', canActivate: [authGuard],
    loadComponent: () => import('./layouts/admin-layout/admin-layout.component').then(m => m.Layout),
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.Dashboard) },
      { path: 'employees', loadComponent: () => import('./features/employees/employee-list.component').then(m => m.Employees) },
      { path: 'employees/new', loadComponent: edit, canActivate: [roleGuard], canDeactivate: [unsavedGuard] },
      { path: 'employees/:id', loadComponent: () => import('./features/employees/employee-details.component').then(m => m.Details) },
      { path: 'employees/:id/edit', loadComponent: edit, canActivate: [roleGuard], canDeactivate: [unsavedGuard] },
      { path: 'users', canActivate: [roleGuard], loadComponent: () => import('./features/users/users.component').then(m => m.Users) },
      { path: 'settings', canActivate: [roleGuard], loadComponent: () => import('./features/settings/settings.component').then(m => m.Settings) },
      { path: 'cards', canActivate: [roleGuard], loadChildren: () => import('./features/employees/cards.routes').then(m => m.routes) },
      { path: 'reports', canActivate: [roleGuard], loadChildren: () => import('./features/reports/reports.routes').then(m => m.routes) },
    ] },
  { path: '**', loadComponent: () => import('./pages/not-found/not-found.component').then(m => m.NotFound) },
];
