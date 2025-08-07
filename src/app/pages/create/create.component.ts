import { Component, OnInit, signal } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Observable, of } from 'rxjs';
import { RecipesFacade } from '../../facades/recipes.facade';
import { LoaderComponent } from '../../components/loader/loader.component';
import { RecipesService } from '../../services/recipes.service';
import { CommonModule } from '@angular/common';
import {
  FormArray,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { BaseRecipeModificationComponent } from '../../shared/base-recipe-modification/base-recipe-modification.component';
import { ModifyRecipe, RecipeLong } from '../../interfaces/recipe.interface';
import { Ingredient } from '../../interfaces/ingredient.interface';
import { ModifyRecipeMethod } from '../../utils/modifyRecipeMethod.enum';
import { ApiPaths } from '../../utils/ApiPaths.enum';
import { UriBuilder } from '../../utils/uriBuilder';

@Component({
  selector: 'fl-create',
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
export class CreateComponent
  extends BaseRecipeModificationComponent
  implements OnInit
{
  constructor(
    private recipesService: RecipesService,
    private router: Router,
    recipesFacade: RecipesFacade
  ) {
    super(recipesFacade);
  }

  public override ngOnInit(): void {
    super.ngOnInit();

    this.addIngredient();
    this.addInstruction();
    this.addTag();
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
        ModifyRecipeMethod.CREATE,
        new UriBuilder().setPath(ApiPaths.CREATE_RECIPE).build(),
        recipe
      )
      .subscribe(({ id }) => {
        this.router.navigate(['/recipe', id]);
      });

    return true;
  }
}
