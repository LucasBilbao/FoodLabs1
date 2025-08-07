import { Ingredient } from './ingredient.interface';

export interface RecipeShort {
  id: number;
  title: string;
  description: string;
  imgUrl: string;
  tags: string[];
}

export interface RecipeLong extends RecipeShort {
  ingredients: Ingredient[];
  instructions: string[];
}

export interface RecipesResponse {
  recipes: RecipeShort[];
  total: number;
}

export interface ModifyRecipe {
  title: string;
  description: string;
  imgUrl: string;
  tags: string[];
  ingredients: Ingredient[];
  instructions: string[];
}
