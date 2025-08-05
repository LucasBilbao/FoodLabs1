import { Component, OnInit, signal } from '@angular/core';
import {
  FormArray,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Observable, of } from 'rxjs';
import { RecipesFacade } from '../../facades/recipes.facade';
import { CommonModule } from '@angular/common';
import { LoaderComponent } from '../../components/loader/loader.component';
import { BaseSubscribableComponent } from '../base-subscribable.component';

@Component({
  selector: 'fl-base-recipe-modification',
  imports: [ReactiveFormsModule, CommonModule, LoaderComponent],
  templateUrl: './base-recipe-modification.component.html',
  styleUrl: './base-recipe-modification.component.scss',
})
export class BaseRecipeModificationComponent
  extends BaseSubscribableComponent
  implements OnInit
{
  public isLoading$ = signal<Observable<boolean>>(of(false));
  public recipeForm = new FormGroup({
    title: new FormControl('', [Validators.required, Validators.minLength(3)]),
    description: new FormControl('', [
      Validators.required,
      Validators.minLength(10),
    ]),
    ingredients: new FormArray(
      [
        new FormGroup({
          quantity: new FormControl('', [Validators.required]),
          unit: new FormControl(''),
          name: new FormControl('', [
            Validators.required,
            Validators.minLength(2),
          ]),
        }),
      ],
      [Validators.minLength(1)]
    ),
    instructions: new FormArray(
      [new FormControl('', [Validators.required, Validators.minLength(10)])],
      [Validators.minLength(1)]
    ),
    tags: new FormArray(
      [new FormControl('', [Validators.required, Validators.minLength(3)])],
      [Validators.minLength(1)]
    ),
  });

  constructor(private recipesFacade: RecipesFacade) {
    super();
  }

  public ngOnInit(): void {
    this.isLoading$.set(this.recipesFacade.isLoading$);
  }

  public onSubmit(event: Event): void {
    event.preventDefault();
  }

  public get ingredients(): FormArray {
    return this.recipeForm.get('ingredients') as FormArray;
  }

  public get instructions(): FormArray {
    return this.recipeForm.get('instructions') as FormArray;
  }

  public get tags(): FormArray {
    return this.recipeForm.get('tags') as FormArray;
  }

  public trackByIndex(index: number, item: any): any {
    return item;
  }

  public addIngredient(
    name: string = '',
    unit: string = '',
    quantity: number = 0
  ): void {
    this.ingredients.push(
      new FormGroup({
        name: new FormControl(name, [
          Validators.required,
          Validators.minLength(2),
        ]),
        unit: new FormControl(unit),
        quantity: new FormControl(quantity, [Validators.required]),
      })
    );
  }

  public addInstruction(instruction: string = ''): void {
    this.instructions.push(
      new FormControl(instruction, [
        Validators.required,
        Validators.minLength(10),
      ])
    );
  }

  public addTag(tag: string = ''): void {
    this.tags.push(
      new FormControl(tag, [Validators.required, Validators.minLength(10)])
    );
  }

  public removeIngredient(index: number): void {
    this.ingredients.removeAt(index);
  }

  public removeInstruction(index: number): void {
    this.instructions.removeAt(index);
  }

  public removeTag(index: number): void {
    this.tags.removeAt(index);
  }

  public stringify(obj: Object): string {
    debugger;
    return Object.values(obj).reduce((prev, curr) => `${prev}${curr}\n`, '');
  }
}
