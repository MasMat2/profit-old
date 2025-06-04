import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { 
    path: 'dashboard', 
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  { 
    path: 'settings', 
    loadComponent: () => import('./components/settings/settings.component').then(m => m.SettingsComponent)
  },
  {
    path: 'ventas/inscripciones',
    loadComponent: () => import('./components/ventas/inscripciones/inscripciones.component').then(m => m.InscripcionesComponent)
  },
  {
    path: 'admin/instructors',
    loadComponent: () => import('./components/admin/instructors/instructors.component').then(m => m.InstructorsComponent)
  }
];
