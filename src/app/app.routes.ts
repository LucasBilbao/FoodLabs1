import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'recipe/:id',
    loadComponent: () =>
      import('./pages/recipe/recipe.component').then((m) => m.RecipeComponent),
  },
  {
    path: 'results',
    loadComponent: () =>
      import('./pages/search-results/search-results.component').then(
        (m) => m.SearchResultsComponent
      ),
  },
  {
    path: 'create',
    loadComponent: () =>
      import('./pages/create/create.component').then((m) => m.CreateComponent),
  },
    loadComponent: () =>
      import('./pages/request/request.component').then(
        (m) => m.RequestComponent
      ),
  },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
];
