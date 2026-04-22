import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'patients', pathMatch: 'full' },
  {
    path: 'patients',
    loadComponent: () => import('./features/patients/components/patient-list/patient-list.component').then(m => m.PatientListComponent)
  },
  {
    path: 'patients/nouveau',
    loadComponent: () => import('./features/patients/components/patient-form/patient-form.component').then(m => m.PatientFormComponent)
  },
  {
    path: 'patients/:id',
    loadComponent: () => import('./features/patients/components/patient-detail/patient-detail.component').then(m => m.PatientDetailComponent)
  },
  {
    path: 'patients/:id/modifier',
    loadComponent: () => import('./features/patients/components/patient-form/patient-form.component').then(m => m.PatientFormComponent)
  },
  { path: '**', redirectTo: 'patients' }
];
