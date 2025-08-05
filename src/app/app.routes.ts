import { Routes } from '@angular/router';
import { WebPath } from './utils/webPaths.enum';

export const routes: Routes = [
  {
    path: WebPath.HOME,
    loadComponent: () =>
      import('./pages/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: WebPath.RECIPE,
    loadComponent: () =>
      import('./pages/recipe/recipe.component').then((m) => m.RecipeComponent),
  },
  {
    path: WebPath.RECIPES,
    loadComponent: () =>
      import('./pages/search-results/search-results.component').then(
        (m) => m.SearchResultsComponent
      ),
  },
  {
    path: WebPath.CREATE,
    loadComponent: () =>
      import('./pages/create/create.component').then((m) => m.CreateComponent),
  },
  {
    path: WebPath.EDIT,
    loadComponent: () =>
      import('./pages/edit/edit.component').then((m) => m.EditComponent),
  },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
];
