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
}
