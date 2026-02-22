export type Ingredient = {
  id: string;
  name: string;
};

export type Elixir = {
  id: string;
  name: string;
  effect: string | null;
  sideEffects: string | null;
  characteristics: string | null;
  difficulty: string | null;
  ingredients: Ingredient[];
};