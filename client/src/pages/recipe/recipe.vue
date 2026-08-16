<template>
  <view v-if="recipe" class="recipe-page">
    <view class="recipe-hero">
      <view class="recipe-hero__pattern"><view class="recipe-hero__circle"></view><view class="recipe-hero__bar"></view></view>
      <view class="recipe-hero__content">
        <view class="recipe-hero__tags"><text v-for="tag in recipe.methods" :key="tag" class="recipe-hero__tag">{{ tag }}</text></view>
        <text class="recipe-hero__title">{{ recipe.name }}</text>
        <text class="recipe-hero__subtitle">{{ recipe.flavors.join(' · ') }}</text>
        <view class="recipe-hero__stats">
          <view><text class="recipe-hero__stat-value">{{ recipe.totalMinutes }}</text><text class="recipe-hero__stat-label">分钟</text></view>
          <view><text class="recipe-hero__stat-value">{{ recipe.servings }}</text><text class="recipe-hero__stat-label">人份</text></view>
          <view><text class="recipe-hero__stat-value">{{ recipe.difficulty }}</text><text class="recipe-hero__stat-label">难度</text></view>
        </view>
      </view>
    </view>

    <view class="recipe-content">
      <view class="recipe-section card">
        <view class="recipe-section__head"><text class="section-title">准备食材</text><text class="section-note">{{ recipe.ingredients.length }} 项</text></view>
        <view class="ingredient-groups">
          <view v-for="group in ingredientGroups" :key="group.name" class="ingredient-group">
            <text class="ingredient-group__title">{{ group.name }}</text>
            <view v-for="ingredient in group.items" :key="ingredient.ingredientId + ingredient.name" class="ingredient-row">
              <view><text class="ingredient-row__name">{{ ingredient.name }}</text><text v-if="ingredient.notes" class="ingredient-row__note">{{ ingredient.notes }}</text></view>
              <text class="ingredient-row__amount">{{ ingredient.amount }}{{ ingredient.unit }}</text>
            </view>
          </view>
        </view>
      </view>

      <view class="recipe-section">
        <view class="recipe-section__head"><text class="section-title">先备好这些</text><text class="section-note">准备约 {{ recipe.prepMinutes }} 分钟</text></view>
        <view class="step-list">
          <view v-for="step in recipe.prepSteps" :key="`prep-${step.order}`" class="step-card card">
            <text class="step-card__number">{{ pad(step.order) }}</text>
            <view class="step-card__body"><text class="step-card__title">{{ step.title }}</text><text class="step-card__desc">{{ step.description }}</text><text v-if="step.durationSeconds" class="step-card__meta">约 {{ duration(step.durationSeconds) }}</text></view>
          </view>
        </view>
      </view>

      <view class="recipe-section">
        <view class="recipe-section__head"><text class="section-title">开始烹饪</text><text class="section-note">预计 {{ recipe.cookMinutes }} 分钟</text></view>
        <view class="step-list">
          <view v-for="step in recipe.cookingSteps" :key="`cook-${step.order}`" class="step-card card step-card--cook">
            <text class="step-card__number">{{ pad(step.order) }}</text>
            <view class="step-card__body">
              <view class="step-card__titleline"><text class="step-card__title">{{ step.title }}</text><text v-if="step.heatLevel" class="step-card__heat">{{ step.heatLevel }}</text></view>
              <text class="step-card__desc">{{ step.description }}</text>
              <text v-if="step.durationSeconds" class="step-card__meta">约 {{ duration(step.durationSeconds) }}</text>
              <view v-if="step.tip" class="step-card__tip"><text>{{ step.tip }}</text></view>
            </view>
          </view>
        </view>
      </view>

      <view v-if="recipe.tips.length" class="tips card">
        <text class="tips__title">做好这道菜的关键</text>
        <view v-for="(tip, index) in recipe.tips" :key="tip" class="tips__row"><text class="tips__index">{{ index + 1 }}</text><text class="tips__copy">{{ tip }}</text></view>
      </view>

      <view v-if="recipe.allergens.length" class="allergen-note">含有或可能含有：{{ recipe.allergens.join('、') }}</view>
    </view>

    <view class="recipe-action safe-bottom">
      <button class="primary-button" @tap="addToPlan">加入{{ preferredMeal || '今日菜单' }}</button>
    </view>
  </view>
  <view v-else class="missing page-shell"><text>没有找到这道菜</text><button class="secondary-button" @tap="goBack">返回</button></view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { getRecipeById } from '@/services/recipes'
import { addRecipeToMeal, chooseMealType } from '@/services/mealPlan'
import type { MealType, Recipe } from '@/types/recipe'

const recipe = ref<Recipe>()
const preferredMeal = ref<MealType>()
const ingredientGroups = computed(() => {
  if (!recipe.value) return []
  const names = Array.from(new Set(recipe.value.ingredients.map((item) => item.group)))
  return names.map((name) => ({ name, items: recipe.value!.ingredients.filter((item) => item.group === name) }))
})

onLoad((query) => {
  recipe.value = getRecipeById(query?.id || '')
  preferredMeal.value = query?.meal as MealType | undefined
})

function pad(order: number) { return String(order).padStart(2, '0') }
function duration(seconds: number) { return seconds >= 60 ? `${Math.round(seconds / 60)} 分钟` : `${seconds} 秒` }
function addToPlan() {
  if (!recipe.value) return
  if (preferredMeal.value) {
    addRecipeToMeal(recipe.value.id, preferredMeal.value)
    uni.showToast({ title: `已加入${preferredMeal.value}`, icon: 'success' })
  } else chooseMealType(recipe.value.id)
}
function goBack() { uni.navigateBack() }
</script>

<style scoped lang="scss">
.recipe-page { min-height: 100vh; padding-bottom: 190rpx; }
.recipe-hero { min-height: 460rpx; padding: 52rpx 34rpx 42rpx; background: #174c3c; color: #fff; position: relative; overflow: hidden; }
.recipe-hero__content { position: relative; z-index: 2; }
.recipe-hero__tags { display: flex; gap: 12rpx; }
.recipe-hero__tag { padding: 10rpx 18rpx; border: 1rpx solid rgba(255,255,255,.28); border-radius: 999rpx; color: #d8e6e1; font-size: 23rpx; }
.recipe-hero__title { display: block; margin-top: 42rpx; font-size: 62rpx; font-weight: 900; letter-spacing: -2rpx; }
.recipe-hero__subtitle { display: block; margin-top: 14rpx; color: #c3d9d1; font-size: 26rpx; }
.recipe-hero__stats { display: flex; gap: 54rpx; margin-top: 54rpx; }
.recipe-hero__stat-value, .recipe-hero__stat-label { display: block; }
.recipe-hero__stat-value { font-size: 32rpx; font-weight: 800; }
.recipe-hero__stat-label { color: #b9d2c9; font-size: 21rpx; margin-top: 6rpx; }
.recipe-hero__pattern { position: absolute; right: -54rpx; top: 24rpx; width: 300rpx; height: 300rpx; opacity: .25; }
.recipe-hero__circle { width: 260rpx; height: 260rpx; border: 26rpx solid #fff; border-radius: 50%; }
.recipe-hero__bar { width: 160rpx; height: 26rpx; border-radius: 999rpx; background: #e9664c; position: absolute; right: 20rpx; bottom: 20rpx; transform: rotate(-22deg); }
.recipe-content { padding: 30rpx 28rpx; }
.recipe-section { margin-bottom: 44rpx; }
.recipe-section.card { padding: 30rpx; }
.recipe-section__head { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 26rpx; }
.ingredient-group + .ingredient-group { margin-top: 28rpx; }
.ingredient-group__title { display: block; color: #b64531; font-size: 22rpx; font-weight: 750; margin-bottom: 8rpx; }
.ingredient-row { display: flex; justify-content: space-between; align-items: flex-start; gap: 20rpx; padding: 19rpx 0; border-bottom: 1rpx solid #edf0eb; }
.ingredient-row:last-child { border-bottom: 0; }
.ingredient-row__name { display: block; font-size: 28rpx; font-weight: 650; }
.ingredient-row__note { display: block; color: #68736e; font-size: 21rpx; line-height: 1.5; margin-top: 6rpx; }
.ingredient-row__amount { color: #44514c; font-size: 26rpx; white-space: nowrap; }
.step-list { display: flex; flex-direction: column; gap: 18rpx; }
.step-card { padding: 26rpx; display: flex; gap: 22rpx; }
.step-card__number { width: 54rpx; height: 54rpx; flex: 0 0 auto; border-radius: 16rpx; background: #edf4f0; color: #174c3c; font-size: 23rpx; font-weight: 800; display: flex; align-items: center; justify-content: center; }
.step-card--cook .step-card__number { background: #fff0eb; color: #b64531; }
.step-card__body { flex: 1; min-width: 0; }
.step-card__titleline { display: flex; justify-content: space-between; gap: 16rpx; }
.step-card__title { display: block; font-size: 30rpx; font-weight: 750; }
.step-card__heat { flex: 0 0 auto; color: #b64531; font-size: 22rpx; font-weight: 700; }
.step-card__desc { display: block; color: #52605a; font-size: 26rpx; line-height: 1.72; margin-top: 10rpx; }
.step-card__meta { display: block; color: #68736e; font-size: 22rpx; margin-top: 12rpx; }
.step-card__tip { margin-top: 16rpx; padding: 16rpx 18rpx; border-radius: 16rpx; background: #f7f1dd; color: #6b5826; font-size: 23rpx; line-height: 1.55; }
.tips { padding: 30rpx; }
.tips__title { display: block; font-size: 31rpx; font-weight: 800; margin-bottom: 20rpx; }
.tips__row { display: flex; gap: 18rpx; margin-top: 16rpx; }
.tips__index { width: 38rpx; height: 38rpx; flex: 0 0 auto; border-radius: 50%; background: #e9664c; color: #fff; font-size: 20rpx; display: flex; align-items: center; justify-content: center; }
.tips__copy { flex: 1; color: #52605a; font-size: 25rpx; line-height: 1.6; }
.allergen-note { margin: 24rpx 4rpx 0; color: #7b635e; font-size: 22rpx; line-height: 1.6; }
.recipe-action { position: fixed; z-index: 10; left: 0; right: 0; bottom: 0; padding: 20rpx 28rpx; background: rgba(247,246,241,.97); border-top: 1rpx solid #e5e7df; }
.missing { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 28rpx; }
</style>
