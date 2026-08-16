<template>
  <view class="home page-shell">
    <view class="home__header">
      <view>
        <text class="home__eyebrow">{{ todayLabel }}</text>
        <text class="home__title">今天，想吃点什么？</text>
      </view>
      <button class="home__plan-count" aria-label="查看今日菜单" @tap="goPlan">
        <text class="home__plan-number">{{ planCount }}</text>
        <text class="home__plan-label">道已安排</text>
      </button>
    </view>

    <view class="hero card">
      <view class="hero__content">
        <text class="hero__kicker">从冰箱里已有的食材开始</text>
        <text class="hero__heading">少纠结，快一点开饭</text>
        <text class="hero__copy">选食材，再选做法，我们帮你找到合适的家常菜。</text>
        <button class="hero__button" @tap="goDiscover">开始选菜</button>
      </view>
      <view class="hero__art" aria-hidden="true">
        <view class="hero__plate"><view class="hero__food hero__food--one"></view><view class="hero__food hero__food--two"></view><view class="hero__food hero__food--three"></view></view>
      </view>
    </view>

    <view class="meal-overview">
      <view class="section-head">
        <text class="section-title">今天的安排</text>
        <text class="section-link" @tap="goPlan">查看菜单</text>
      </view>
      <scroll-view class="meal-scroll" scroll-x :show-scrollbar="false">
        <view class="meal-row">
          <view v-for="meal in meals" :key="meal" class="meal-tile" @tap="startWithMeal(meal)">
            <text class="meal-tile__name">{{ meal }}</text>
            <text class="meal-tile__count">{{ mealCounts[meal] ? `${mealCounts[meal]} 道菜` : '还没安排' }}</text>
            <view class="meal-tile__line" :class="{ 'meal-tile__line--filled': mealCounts[meal] }"></view>
          </view>
        </view>
      </scroll-view>
    </view>

    <view class="section-head section-head--recommend">
      <view><text class="section-title">今日灵感</text><text class="section-note section-note--block">每天换一组，不必从零开始想</text></view>
      <text class="section-link" @tap="goDiscover">更多</text>
    </view>
    <view class="suggestion-list">
      <DishCard v-for="(recipe, index) in suggestions" :key="recipe.id" :recipe="recipe" :tone="index % 4" @open="openRecipe" @add="addRecipe" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import DishCard from '@/components/DishCard.vue'
import { getSuggestedRecipes } from '@/services/recipes'
import { chooseMealType, countPlanItems, getTodayPlan } from '@/services/mealPlan'
import { getTodayLabel } from '@/utils/date'
import type { MealPlan, MealType } from '@/types/recipe'

const meals: MealType[] = ['早餐', '午餐', '晚餐', '加餐']
const todayLabel = getTodayLabel()
const suggestions = getSuggestedRecipes(3)
const plan = ref<MealPlan>({})
const planCount = computed(() => countPlanItems(plan.value))
const mealCounts = computed(() => Object.fromEntries(meals.map((meal) => [meal, plan.value[meal]?.length || 0])) as Record<MealType, number>)

onShow(() => { plan.value = getTodayPlan() })
function goDiscover() { uni.switchTab({ url: '/pages/discover/discover' }) }
function goPlan() { uni.switchTab({ url: '/pages/plan/plan' }) }
function startWithMeal(meal: MealType) { uni.setStorageSync('today-eat-preferred-meal', meal); goDiscover() }
function openRecipe(id: string) { uni.navigateTo({ url: `/pages/recipe/recipe?id=${id}` }) }
function addRecipe(id: string) { chooseMealType(id) }
</script>

<style scoped lang="scss">
.home { padding-top: calc(28rpx + env(safe-area-inset-top)); }
.home__header { display: flex; align-items: flex-start; justify-content: space-between; gap: 24rpx; margin: 10rpx 4rpx 34rpx; }
.home__eyebrow { display: block; color: #68736e; font-size: 25rpx; margin-bottom: 12rpx; }
.home__title { display: block; font-size: 49rpx; line-height: 1.25; font-weight: 850; letter-spacing: -2rpx; }
.home__plan-count { width: 126rpx; min-height: 100rpx; margin: 0; padding: 14rpx; border-radius: 24rpx; background: #edf4f0; color: #174c3c; display: flex; flex-direction: column; justify-content: center; }
.home__plan-number { font-size: 36rpx; line-height: 1; font-weight: 800; }
.home__plan-label { margin-top: 8rpx; font-size: 21rpx; }
.hero { min-height: 360rpx; padding: 36rpx; background: #174c3c; color: #fff; overflow: hidden; display: flex; position: relative; }
.hero__content { width: 65%; position: relative; z-index: 2; }
.hero__kicker { display: block; color: #b9d2c9; font-size: 23rpx; margin-bottom: 16rpx; }
.hero__heading { display: block; font-size: 42rpx; line-height: 1.2; font-weight: 800; }
.hero__copy { display: block; color: #d8e6e1; font-size: 25rpx; line-height: 1.65; margin: 18rpx 0 26rpx; }
.hero__button { width: 184rpx; min-height: 76rpx; margin: 0; border-radius: 20rpx; background: #e9664c; color: #fff; font-weight: 700; font-size: 27rpx; display: flex; align-items: center; justify-content: center; }
.hero__art { position: absolute; right: -64rpx; bottom: -62rpx; width: 300rpx; height: 300rpx; }
.hero__plate { width: 250rpx; height: 250rpx; border-radius: 50%; background: #fffefa; border: 18rpx solid rgba(255,255,255,.22); position: relative; }
.hero__food { position: absolute; border-radius: 50%; }
.hero__food--one { width: 86rpx; height: 86rpx; background: #e9664c; left: 34rpx; top: 42rpx; }
.hero__food--two { width: 94rpx; height: 62rpx; background: #8cab68; right: 32rpx; top: 60rpx; border-radius: 50% 40%; }
.hero__food--three { width: 116rpx; height: 58rpx; background: #efc469; left: 64rpx; bottom: 40rpx; border-radius: 42% 58%; }
.meal-overview { margin: 46rpx 0 42rpx; }
.section-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 22rpx; }
.section-head--recommend { align-items: flex-end; }
.section-link { color: #b64531; font-size: 26rpx; font-weight: 700; padding: 14rpx 0 14rpx 20rpx; }
.section-note--block { display: block; margin-top: 8rpx; }
.meal-scroll { width: 100%; white-space: nowrap; }
.meal-row { display: inline-flex; gap: 18rpx; padding-bottom: 6rpx; }
.meal-tile { width: 220rpx; min-height: 150rpx; padding: 26rpx; background: #fffefa; border: 1rpx solid #e5e7df; border-radius: 24rpx; }
.meal-tile__name { display: block; font-size: 31rpx; font-weight: 750; }
.meal-tile__count { display: block; color: #68736e; font-size: 23rpx; margin-top: 14rpx; }
.meal-tile__line { width: 64rpx; height: 8rpx; margin-top: 22rpx; border-radius: 999rpx; background: #dce4df; }
.meal-tile__line--filled { background: #e9664c; }
.suggestion-list { display: flex; flex-direction: column; gap: 24rpx; }
</style>
