import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  ModifyRecipe,
  RecipeLong,
  RecipeShort,
  RecipesResponse,
} from '../interfaces/recipe.interface';
import {
  BehaviorSubject,
  catchError,
  debounceTime,
  Observable,
  Subject,
  tap,
} from 'rxjs';
import { UriBuilder } from '../utils/uriBuilder';
import { GetRecipesQueries } from '../interfaces/getRecipesQueries.interface';
import { ApiPaths } from '../utils/ApiPaths.enum';
import { ModifyRecipeMethod } from '../utils/modifyRecipeMethod.enum';

@Injectable({
  providedIn: 'root',
})
export class RecipesService {
  private recipes$$: BehaviorSubject<RecipeShort[]> = new BehaviorSubject<
    RecipeShort[]
  >([]);
  private recipe$$: Subject<RecipeLong> = new Subject<RecipeLong>();
  private total$$: BehaviorSubject<number> = new BehaviorSubject<number>(0);
  private isLoading$$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(
    false
  );

  constructor(private http: HttpClient) {}

  public get isLoading$(): Observable<boolean> {
    return this.isLoading$$.asObservable();
  }

  public set isLoading$(value: boolean) {
    this.isLoading$$.next(value);
  }

  public get recipes$(): Observable<RecipeShort[]> {
    return this.recipes$$.asObservable();
  }

  public set recipes$(value: RecipeShort[]) {
    this.recipes$$.next(value);
  }

  public get recipe$(): Observable<RecipeLong> {
    return this.recipe$$.asObservable();
  }

  public set recipe$(value: RecipeLong) {
    this.recipe$$.next(value);
  }

  public get total$(): Observable<number> {
    return this.total$$.asObservable();
  }

  public set total$(value: number) {
    this.total$$.next(value);
  }

  public getRecipes(
    queries: GetRecipesQueries = {
      limit: 12,
      page: 0,
      tags: undefined,
      search: '',
    }
  ) {
    queries.page = queries.page || 0;
    queries.limit = queries.limit || 12;
    queries.tags = queries.tags || undefined;
    queries.search = queries.search || '';

    this.isLoading$ = true;
    const uri = new UriBuilder()
      .setPath(ApiPaths.GET_RECIPES)
      .addQueries<GetRecipesQueries>(queries)
      .build();
    this.http
      .get<RecipesResponse>(uri)
      .pipe(
        catchError((error) => {
          console.error('Error fetching recipes:', error);
          this.isLoading$ = false;
          return [];
        })
      )
      .subscribe(({ recipes, total }) => {
        this.isLoading$ = false;
        this.recipes$ = recipes;
        this.total$ = total;
      });
  }

  public getRecipe(id: string): void {
    this.isLoading$ = true;
    const uri = new UriBuilder()
      .setPath(ApiPaths.GET_RECIPE)
      .addParameter(id)
      .build();

    this.http
      .get<RecipeLong>(uri)
      .pipe(
        catchError((error) => {
          console.error('Error fetching recipes:', error);
          this.isLoading$ = false;
          return [];
        })
      )
      .subscribe((recipe: RecipeLong) => {
        this.recipe$ = recipe;
        this.isLoading$ = false;
      });
  }

  public modifyRecipe(
    method: ModifyRecipeMethod,
    path: string,
    recipe: ModifyRecipe
  ): Observable<RecipeLong> {
    this.isLoading$ = true;

    return this.http
      .request<RecipeLong>(method, path, {
        body: recipe,
      })
      .pipe(
        catchError((error) => {
          console.error('Error fetching recipes:', error);
          this.isLoading$ = false;
          return [];
        }),
        tap((recipe: RecipeLong) => {
          this.recipe$ = recipe;
          this.isLoading$ = false;
        })
      );
  }

  public deleteRecipeById(id: number): Observable<void> {
    this.isLoading$ = true;

    return this.http
      .delete<void>(
        new UriBuilder()
          .setPath(ApiPaths.DELETE_RECIPE)
          .addParameter(id.toString())
          .build()
      )
      .pipe(
        catchError((error) => {
          console.error('Error deleting recipe:', error);
          this.isLoading$ = false;
          return [];
        })
      );
  }
}
