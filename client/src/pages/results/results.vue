<template>
  <view class="results page-shell">
    <view class="results__header">
      <text class="results__count">{{ matches.length }}</text>
      <text class="results__title">道符合你的选择</text>
      <view class="results__selection">
        <text v-for="item in selection.ingredients" :key="item" class="tag">{{ item }}</text>
        <text class="tag tag--method">{{ selection.method }}</text>
        <text class="tag tag--meal">{{ selection.meal }}</text>
      </view>
    </view>

    <view v-if="matches.length" class="results__list">
      <DishCard v-for="(recipe, index) in matches" :key="recipe.id" :recipe="recipe" :tone="index % 4" @open="openRecipe" @add="addRecipe" />
    </view>
    <view v-else class="empty card">
      <view class="empty__art"><view></view></view>
      <text class="empty__title">这组条件还没有菜谱</text>
      <text class="empty__copy">可以返回减少一种食材，或者先不限制餐次。</text>
      <button v-if="allMealMatches.length" class="primary-button empty__button" @tap="showAllMeals">查看其他餐次的 {{ allMealMatches.length }} 道菜</button>
      <button class="secondary-button empty__button" @tap="goBack">重新选择</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import DishCard from '@/components/DishCard.vue'
import { matchRecipes } from '@/services/recipes'
import { chooseMealType } from '@/services/mealPlan'
import type { MealType } from '@/types/recipe'

const selection = reactive<{ ingredients: string[]; method: string; meal: MealType }>({ ingredients: [], method: '', meal: '晚餐' })
const ignoreMeal = reactive({ value: false })
const matches = computed(() => matchRecipes(selection.ingredients, selection.method, ignoreMeal.value ? undefined : selection.meal))
const allMealMatches = computed(() => matchRecipes(selection.ingredients, selection.method))

onLoad((query) => {
  try {
    const parsed = JSON.parse(decodeURIComponent(query?.selection || ''))
    selection.ingredients = parsed.ingredients || []
    selection.method = parsed.method || ''
    selection.meal = parsed.meal || '晚餐'
  } catch { uni.showToast({ title: '筛选条件读取失败', icon: 'none' }) }
})

function showAllMeals() { ignoreMeal.value = true }
function goBack() { uni.navigateBack() }
function openRecipe(id: string) { uni.navigateTo({ url: `/pages/recipe/recipe?id=${id}&meal=${selection.meal}` }) }
function addRecipe(id: string) { chooseMealType(id, selection.meal) }
</script>

<style scoped lang="scss">
.results__header { margin: 8rpx 4rpx 38rpx; }
.results__count { font-size: 78rpx; line-height: 1; font-weight: 900; color: #174c3c; margin-right: 14rpx; }
.results__title { font-size: 36rpx; font-weight: 750; }
.results__selection { display: flex; flex-wrap: wrap; gap: 12rpx; margin-top: 24rpx; }
.tag--method { background: #fff0eb; color: #b64531; }
.tag--meal { background: #f4e9c8; color: #785f20; }
.results__list { display: flex; flex-direction: column; gap: 26rpx; }
.empty { padding: 56rpx 36rpx 42rpx; text-align: center; }
.empty__art { width: 150rpx; height: 150rpx; border-radius: 50%; background: #edf4f0; margin: 0 auto 30rpx; display: flex; align-items: center; justify-content: center; }
.empty__art view { width: 68rpx; height: 10rpx; border-radius: 999rpx; background: #e9664c; transform: rotate(-18deg); }
.empty__title { display: block; font-size: 36rpx; font-weight: 800; }
.empty__copy { display: block; color: #68736e; font-size: 26rpx; line-height: 1.65; margin: 16rpx auto 30rpx; max-width: 500rpx; }
.empty__button { width: 100%; margin-top: 16rpx; }
</style>
