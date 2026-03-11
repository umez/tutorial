import { Routes } from '@angular/router';

export const ROUTER_INPUT_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./router-input').then(m => m.RouterInput),
      children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/home/home').then(m => m.Home)
      },
      {
        path: 'movie/:id',
        loadComponent: () =>
          import('./pages/movie-details/movie-details').then(m => m.MovieDetails)
      }
    ]
  }
];
