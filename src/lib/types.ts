export interface FormData {
  name: string;
  menuRequest: string;
  swallowLevel: string;
  careLevel: string;
  restrictions: string[];
  diseases: string[];
  allergies: string;
  servings: string;
  cookingEnv: string;
  notes: string;
}

export interface Ingredient {
  name: string;
  amount: string;
  note?: string;
}

export interface Step {
  num: number;
  text: string;
  who: string;
  highlight?: boolean;
}

export interface TagData {
  label: string;
  color: "primary" | "caution" | "warm" | "sage" | "info";
}

export interface Nutrition {
  cal: number;
  salt: number;
  protein: number;
}

export interface Proposal {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  tags: TagData[];
  time: string;
  difficulty: string;
  nutrition: Nutrition;
  ingredients: Ingredient[];
  steps: Step[];
  participation: string[];
  swallowNote: string;
  restrictionNote: string;
}
