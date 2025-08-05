import { Component, OnInit, signal } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { LoaderComponent } from '../../components/loader/loader.component';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { BaseRecipeModificationComponent } from '../../shared/base-recipe-modification/base-recipe-modification.component';
import { RecipesService } from '../../services/recipes.service';
import { RecipesFacade } from '../../facades/recipes.facade';
import { Observable, of } from 'rxjs';
import { RecipeLong } from '../../interfaces/recipe.interface';
import { ActivatedRoute } from '@angular/router';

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

  constructor(
    recipesFacade: RecipesFacade,
    activatedRoute: ActivatedRoute,
    private recipesService: RecipesService
  ) {
    super(recipesFacade);
    this.addSubscription(
      activatedRoute.params.subscribe(({ id }) => {
        // this.recipesService.getRecipe(id);
      })
    );
  }

  public override ngOnInit(): void {
    super.ngOnInit();
  }
}
