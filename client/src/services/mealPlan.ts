import type { MealPlan, MealType } from '@/types/recipe'

const STORAGE_KEY = 'today-eat-plan'

function todayKey() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

type StoredPlan = Record<string, MealPlan>

function getStoredPlans(): StoredPlan {
  return uni.getStorageSync(STORAGE_KEY) || {}
}

export function getTodayPlan(): MealPlan {
  return getStoredPlans()[todayKey()] || {}
}

export function addRecipeToMeal(recipeId: string, mealType: MealType) {
  const plans = getStoredPlans()
  const plan = plans[todayKey()] || {}
  const items = plan[mealType] || []
  if (!items.some((item) => item.recipeId === recipeId)) {
    plan[mealType] = [...items, { recipeId, addedAt: Date.now() }]
  }
  plans[todayKey()] = plan
  uni.setStorageSync(STORAGE_KEY, plans)
}

export function removeRecipeFromMeal(recipeId: string, mealType: MealType) {
  const plans = getStoredPlans()
  const plan = plans[todayKey()] || {}
  plan[mealType] = (plan[mealType] || []).filter((item) => item.recipeId !== recipeId)
  plans[todayKey()] = plan
  uni.setStorageSync(STORAGE_KEY, plans)
}

export function countPlanItems(plan = getTodayPlan()) {
  return Object.values(plan).reduce((sum, items) => sum + (items?.length || 0), 0)
}

export function chooseMealType(recipeId: string, preferred?: MealType) {
  const allOptions: MealType[] = ['早餐', '午餐', '晚餐', '加餐']
  const options = preferred ? [preferred, ...allOptions.filter((item) => item !== preferred)] : allOptions
  uni.showActionSheet({
    itemList: options.map((name) => `添加到${name}`),
    success: ({ tapIndex }) => {
      const selected = options[tapIndex]
      addRecipeToMeal(recipeId, selected)
      uni.showToast({ title: `已加入${selected}`, icon: 'success' })
    },
  })
}
