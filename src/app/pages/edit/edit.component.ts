import { Component, OnInit, signal } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { LoaderComponent } from '../../components/loader/loader.component';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { BaseRecipeModificationComponent } from '../../shared/base-recipe-modification/base-recipe-modification.component';
import { RecipesService } from '../../services/recipes.service';
import { RecipesFacade } from '../../facades/recipes.facade';
import { Observable, of } from 'rxjs';
import { ModifyRecipe, RecipeLong } from '../../interfaces/recipe.interface';
import { ActivatedRoute, Router } from '@angular/router';
import { Ingredient } from '../../interfaces/ingredient.interface';
import { ModifyRecipeMethod } from '../../utils/modifyRecipeMethod.enum';
import { ApiPaths } from '../../utils/ApiPaths.enum';
import { UriBuilder } from '../../utils/uriBuilder';

@Component({
  selector: 'fl-edit',
  imports: [
    MatFormFieldModule,
    LoaderComponent,
    CommonModule,
    ReactiveFormsModule,
  ],
  templateUrl:
    '../../shared/base-recipe-modification/base-recipe-modification.component.html',
  styleUrl:
    '../../shared/base-recipe-modification/base-recipe-modification.component.scss',
})
export class EditComponent
  extends BaseRecipeModificationComponent
  implements OnInit
{
  private readonly recipe$ = signal<Observable<RecipeLong | null>>(of(null));
  private readonly id = signal<number | null>(null);

  constructor(
    private recipesService: RecipesService,
    private router: Router,
    recipesFacade: RecipesFacade,
    activatedRoute: ActivatedRoute
  ) {
    super(recipesFacade);
    this.recipe$.set(this.recipesService.recipe$);

    this.addSubscription(
      activatedRoute.params.subscribe(({ id }) => {
        this.id.set(id);
        this.recipesService.getRecipe(id);
      })
    );
  }

  public override ngOnInit(): void {
    super.ngOnInit();

    this.addSubscription(
      this.recipe$().subscribe(this.populateForm.bind(this))
    );
  }

  private populateForm(recipe: RecipeLong | null): void {
    if (recipe === null) {
      return;
    }

    this.recipeForm.get('title')?.setValue(recipe.title);
    this.recipeForm.get('description')?.setValue(recipe.description);
    this.recipeForm.get('imgUrl')?.setValue(recipe.imgUrl);

    recipe.ingredients.forEach(({ name, unit, quantity }) =>
      this.addIngredient(name, unit, quantity)
    );

    recipe.instructions.forEach(this.addInstruction.bind(this));

    recipe.tags.forEach(this.addTag.bind(this));
  }

  public override onSubmit(event: Event): boolean {
    if (!super.onSubmit(event)) {
      return false;
    }

    const recipe: ModifyRecipe = {
      ...this.recipeForm.value,
      ingredients: this.ingredients.value as Ingredient[],
      instructions: this.instructions.value as string[],
      tags: this.tags.value as string[],
    } as ModifyRecipe;

    this.recipesService
      .modifyRecipe(
        ModifyRecipeMethod.UPDATE,
        new UriBuilder()
          .setPath(ApiPaths.UPDATE_RECIPE)
          .addParameter(this.id())
          .build(),
        recipe
      )
      .subscribe(({ id }) => {
        this.router.navigate(['/recipe', id]);
      });

    return true;
  }
}
