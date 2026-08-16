<template>
  <view class="plan page-shell">
    <view class="plan__summary card">
      <view><text class="plan__eyebrow">{{ todayLabel }}</text><text class="plan__title">今天已经安排 {{ total }} 道菜</text></view>
      <view class="plan__progress"><view :style="{ width: `${progress}%` }"></view></view>
      <text class="section-note">每一餐至少安排一道菜，今天就不用临时纠结。</text>
    </view>

    <view class="meal-sections">
      <view v-for="meal in mealTypes" :key="meal" class="meal-section">
        <view class="meal-section__head">
          <view><text class="meal-section__name">{{ meal }}</text><text class="meal-section__count">{{ getItems(meal).length }} 道</text></view>
          <text class="meal-section__add" @tap="addForMeal(meal)">添加</text>
        </view>
        <view v-if="getItems(meal).length" class="meal-section__list">
          <view v-for="recipe in getItems(meal)" :key="recipe.id" class="plan-dish card" @tap="openRecipe(recipe.id, meal)">
            <view class="plan-dish__swatch"><text>{{ recipe.name.slice(0, 1) }}</text></view>
            <view class="plan-dish__copy"><text class="plan-dish__name">{{ recipe.name }}</text><text class="plan-dish__meta">{{ recipe.totalMinutes }} 分钟 · {{ recipe.methods.join('、') }}</text></view>
            <button class="plan-dish__remove" :aria-label="`从${meal}移除${recipe.name}`" @tap.stop="remove(recipe.id, meal)">移除</button>
          </view>
        </view>
        <view v-else class="meal-empty" @tap="addForMeal(meal)"><view class="meal-empty__line"></view><text>还没有安排，点这里添加</text></view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { getRecipeById } from '@/services/recipes'
import { countPlanItems, getTodayPlan, removeRecipeFromMeal } from '@/services/mealPlan'
import { getTodayLabel } from '@/utils/date'
import type { MealPlan, MealType, Recipe } from '@/types/recipe'

const mealTypes: MealType[] = ['早餐', '午餐', '晚餐', '加餐']
const todayLabel = getTodayLabel()
const plan = ref<MealPlan>({})
const total = computed(() => countPlanItems(plan.value))
const progress = computed(() => Math.min(100, total.value / 4 * 100))

onShow(() => { plan.value = getTodayPlan() })

function getItems(meal: MealType): Recipe[] {
  return (plan.value[meal] || []).map((item) => getRecipeById(item.recipeId)).filter(Boolean) as Recipe[]
}
function addForMeal(meal: MealType) { uni.setStorageSync('today-eat-preferred-meal', meal); uni.switchTab({ url: '/pages/discover/discover' }) }
function openRecipe(id: string, meal: MealType) { uni.navigateTo({ url: `/pages/recipe/recipe?id=${id}&meal=${meal}` }) }
function remove(id: string, meal: MealType) {
  removeRecipeFromMeal(id, meal)
  plan.value = getTodayPlan()
  uni.showToast({ title: '已移除', icon: 'none' })
}
</script>

<style scoped lang="scss">
.plan__summary { padding: 32rpx; margin-bottom: 44rpx; }
.plan__eyebrow { display: block; color: #68736e; font-size: 23rpx; margin-bottom: 10rpx; }
.plan__title { display: block; font-size: 38rpx; font-weight: 850; }
.plan__progress { height: 12rpx; border-radius: 999rpx; background: #e1e8e4; overflow: hidden; margin: 26rpx 0 18rpx; }
.plan__progress view { height: 100%; border-radius: inherit; background: #e9664c; transition: width .25s ease-out; }
.meal-sections { display: flex; flex-direction: column; gap: 44rpx; }
.meal-section__head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 18rpx; }
.meal-section__name { font-size: 35rpx; font-weight: 800; }
.meal-section__count { color: #68736e; font-size: 23rpx; margin-left: 14rpx; }
.meal-section__add { color: #b64531; font-size: 25rpx; font-weight: 750; padding: 14rpx 0 14rpx 24rpx; }
.meal-section__list { display: flex; flex-direction: column; gap: 14rpx; }
.plan-dish { min-height: 116rpx; padding: 18rpx; display: flex; align-items: center; gap: 18rpx; }
.plan-dish__swatch { width: 80rpx; height: 80rpx; flex: 0 0 auto; border-radius: 22rpx; background: #dcebe5; color: #174c3c; display: flex; align-items: center; justify-content: center; font-size: 34rpx; font-weight: 850; }
.plan-dish__copy { flex: 1; min-width: 0; }
.plan-dish__name { display: block; font-size: 29rpx; font-weight: 750; }
.plan-dish__meta { display: block; color: #68736e; font-size: 22rpx; margin-top: 7rpx; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.plan-dish__remove { min-width: 92rpx; min-height: 68rpx; margin: 0; padding: 0 12rpx; background: transparent; color: #8a5a50; font-size: 23rpx; display: flex; align-items: center; justify-content: center; }
.meal-empty { min-height: 104rpx; padding: 22rpx; border: 2rpx dashed #cbd5d0; border-radius: 22rpx; color: #75817b; display: flex; align-items: center; justify-content: center; gap: 16rpx; font-size: 24rpx; }
.meal-empty__line { width: 34rpx; height: 6rpx; border-radius: 999rpx; background: #e9664c; }
</style>
