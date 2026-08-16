import recipesSource from '@/data/recipes.json'
import methodsSource from '@/data/methods.json'
import type { Recipe } from '@/types/recipe'

export const recipes = recipesSource.recipes as Recipe[]
export const methods = methodsSource.methods.map((item) => item.name)

export const ingredientModules = Array.from(
  new Set(recipes.flatMap((recipe) => recipe.primaryIngredients)),
).sort((a, b) => a.localeCompare(b, 'zh-CN'))

export function getRecipeById(id: string) {
  return recipes.find((recipe) => recipe.id === id)
}

export function matchRecipes(ingredients: string[], method: string, mealType?: string) {
  return recipes.filter((recipe) => {
    const hasIngredients = ingredients.every((name) => recipe.primaryIngredients.includes(name))
    const hasMethod = !method || recipe.methods.includes(method)
    const fitsMeal = !mealType || recipe.mealTypes.includes(mealType as never)
    return hasIngredients && hasMethod && fitsMeal
  })
}

export function getSuggestedRecipes(limit = 4) {
  const dayIndex = Math.floor(Date.now() / 86400000)
  return Array.from({ length: Math.min(limit, recipes.length) }, (_, index) => (
    recipes[(dayIndex + index * 5) % recipes.length]
  ))
}
