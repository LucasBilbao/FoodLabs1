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

@Component({
  selector: 'fl-create',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    LoaderComponent,
    CommonModule,
    ReactiveFormsModule,
  ],
  templateUrl: './create.component.html',
  styleUrl: './create.component.scss',
})
export class CreateComponent implements OnInit {
  public isLoading$ = signal<Observable<boolean>>(of(false));
  public recipeForm = new FormGroup({
    title: new FormControl('', [Validators.required, Validators.minLength(3)]),
    description: new FormControl('', [
      Validators.required,
      Validators.minLength(10),
    ]),
    ingredients: new FormArray([
      new FormGroup({
        quantity: new FormControl('', [Validators.required]),
        unit: new FormControl(''),
        name: new FormControl('', [
          Validators.required,
          Validators.minLength(2),
        ]),
      }),
    ]),
    instructions: new FormArray([
      new FormControl('', [Validators.required, Validators.minLength(10)]),
    ]),
  });

  constructor(
    private recipesFacade: RecipesFacade,
    private recipesService: RecipesService,
    private router: Router
  ) {}

  public ngOnInit(): void {
    // this.isLoading$.set(this.recipesFacade.isLoading$);
  }

  public onSubmit(event: Event): void {
    event.preventDefault();
    // const promptValue = this.promptForm.controls.prompt.value || '';
  }

  public get ingredients(): FormArray {
    return this.recipeForm.get('ingredients') as FormArray;
  }

  public get instructions(): FormArray {
    return this.recipeForm.get('instructions') as FormArray;
  }

  public addIngredient(): void {
    this.ingredients.push(
      new FormGroup({
        quantity: new FormControl('', [Validators.required]),
        unit: new FormControl(''),
        name: new FormControl('', [
          Validators.required,
          Validators.minLength(2),
        ]),
      })
    );
  }

  public addInstruction(): void {
    this.instructions.push(
      new FormControl('', [Validators.required, Validators.minLength(10)])
    );
  }

  public removeIngredient(index: number): void {
    this.ingredients.removeAt(index);
  }

  public removeInstruction(index: number): void {
    this.instructions.removeAt(index);
  }
}
