import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: 'dashboard',
    loadComponent: () => import('./gifs/pages/dashboard/dashboard'),
    // Children routes
    children: [
      {
        path: 'trending',
        loadComponent: () => import('./gifs/pages/trending/trending'),
      },
      {
        path: 'search',
        loadComponent: () => import('./gifs/pages/search/search'),
      },
      {
        path: 'history/:query',
        loadComponent: () => import('./gifs/pages/gif-history/gif-history'),
      },
      // Redirect any unknown path to trending
      {
        path: '**',
        redirectTo: 'trending',
      }
    ]
  },





  // Redirect any unknown path to dashboard
  {
    path: '**',
    redirectTo: 'dashboard',
  }

];
