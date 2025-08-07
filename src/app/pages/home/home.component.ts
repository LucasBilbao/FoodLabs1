import { Component, OnInit, signal } from '@angular/core';
import { BgComponent } from '../../components/bg/bg.component';
import { RecipeShort } from '../../interfaces/recipe.interface';
import { RecipeCardsComponent } from '../../components/recipe-cards/recipe-cards.component';
import { Observable, of } from 'rxjs';
import { RecipesService } from '../../services/recipes.service';
import { CommonModule } from '@angular/common';
import { RecipesFacade } from '../../facades/recipes.facade';
import { LoaderComponent } from '../../components/loader/loader.component';

@Component({
  selector: 'fl-home',
  imports: [BgComponent, RecipeCardsComponent, CommonModule, LoaderComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  public newestRecipes$ = signal<Observable<RecipeShort[] | null>>(of(null));
  public isLoading$ = signal<Observable<boolean>>(of(false));

  constructor(
    private recipesService: RecipesService,
    private recipesFacade: RecipesFacade
  ) {
    this.recipesService.getRecipes({ limit: 3, page: 0 });
    this.isLoading$.set(this.recipesFacade.isLoading$);
  }

  public ngOnInit(): void {
    this.newestRecipes$.set(this.recipesService.recipes$);
  }
}
