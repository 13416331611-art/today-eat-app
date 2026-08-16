export type MealType = '早餐' | '午餐' | '晚餐' | '加餐'

export interface IngredientItem {
  ingredientId: string
  name: string
  amount: string | number
  unit: string
  group: string
  required: boolean
  notes: string
}

export interface RecipeStep {
  order: number
  title: string
  description: string
  durationSeconds: number | null
  heatLevel: string
  tip: string
}

export interface Recipe {
  id: string
  name: string
  servings: number
  mealTypes: MealType[]
  primaryIngredients: string[]
  primaryIngredientIds: string[]
  methods: string[]
  methodIds: string[]
  flavors: string[]
  difficulty: string
  prepMinutes: number
  cookMinutes: number
  totalMinutes: number
  ingredients: IngredientItem[]
  prepSteps: RecipeStep[]
  cookingSteps: RecipeStep[]
  tips: string[]
  allergens: string[]
}

export interface MealPlanItem {
  recipeId: string
  addedAt: number
}

export type MealPlan = Partial<Record<MealType, MealPlanItem[]>>
