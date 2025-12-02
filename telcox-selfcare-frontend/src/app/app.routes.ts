import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'consumo',
    pathMatch: 'full'
  },
  {
    path: 'consumo',
    loadComponent: () =>
      import('./features/consumption/consumption-dashboard/consumption-dashboard')
      .then(m => m.ConsumptionDashboard)
  },
  {
    path: 'cliente',
    loadComponent: () =>
      import('./features/customer/customer-info/customer-info')
      .then(m => m.CustomerInfo)
  },
  {
    path: 'historial',
    loadComponent: () =>
      import('./features/consumption-history/consumption-history/consumption-history')
      .then(m => m.ConsumptionHistory)
  },
  {
    path: 'error',
    loadComponent: () =>
      import('./features/error/error-page')
      .then(m => m.ErrorPage),
    data: { message: 'Esta es una pagina de error por prueba.' }
  },
  {
    path: '**',
    loadComponent: () =>
      import('./features/error/error-page')
      .then(m => m.ErrorPage),
    data: { message: 'No encontramos la pagina solicitada o se produjo un error.' }
  }
];
