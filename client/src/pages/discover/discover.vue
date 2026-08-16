<template>
  <view class="discover page-shell">
    <view class="intro">
      <text class="intro__eyebrow">模块化选菜</text>
      <text class="intro__title">把你的想法拼成一道菜</text>
      <text class="section-note">先选择这顿饭，再选一种或多种想吃的食材与做法。</text>
    </view>

    <view class="step-block">
      <view class="step-head"><text class="step-head__number">01</text><text class="section-title">安排在哪一餐</text></view>
      <view class="chip-grid chip-grid--meal">
        <button v-for="meal in mealTypes" :key="meal" class="choice-chip" :class="{ 'choice-chip--active': selectedMeal === meal }" :aria-pressed="selectedMeal === meal" @tap="selectedMeal = meal">{{ meal }}</button>
      </view>
    </view>

    <view class="step-block">
      <view class="step-head"><text class="step-head__number">02</text><view><text class="section-title">想吃什么食材</text><text class="step-head__hint">可以多选</text></view></view>
      <view class="selected-summary" v-if="selectedIngredients.length">
        <text>已选 {{ selectedIngredients.length }} 项</text>
        <text class="selected-summary__clear" @tap="selectedIngredients = []">清空</text>
      </view>
      <view class="chip-grid">
        <button v-for="ingredient in ingredientModules" :key="ingredient" class="choice-chip" :class="{ 'choice-chip--active': selectedIngredients.includes(ingredient) }" :aria-pressed="selectedIngredients.includes(ingredient)" @tap="toggleIngredient(ingredient)">{{ ingredient }}</button>
      </view>
    </view>

    <view class="step-block">
      <view class="step-head"><text class="step-head__number">03</text><text class="section-title">想怎么做</text></view>
      <view class="method-list">
        <button v-for="method in methods" :key="method" class="method-card" :class="{ 'method-card--active': selectedMethod === method }" :aria-pressed="selectedMethod === method" @tap="selectedMethod = method">
          <view class="method-card__mark"><view></view></view>
          <view class="method-card__copy"><text class="method-card__name">{{ method }}</text><text class="method-card__desc">{{ methodDescriptions[method] }}</text></view>
          <view class="method-card__radio"></view>
        </button>
      </view>
    </view>

    <view class="sticky-action safe-bottom">
      <button class="primary-button" :disabled="!canSearch" @tap="search">
        {{ canSearch ? `找到 ${matchCount} 道菜` : '选择食材和做法' }}
      </button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { ingredientModules, matchRecipes, methods } from '@/services/recipes'
import type { MealType } from '@/types/recipe'

const mealTypes: MealType[] = ['早餐', '午餐', '晚餐', '加餐']
const selectedMeal = ref<MealType>('晚餐')
const selectedIngredients = ref<string[]>([])
const selectedMethod = ref('')
const methodDescriptions: Record<string, string> = {
  '炒': '快速省时，适合日常小菜', '爆炒': '高温快炒，香气更集中', '红烧': '酱汁入味，适合下饭',
  '清蒸': '保留原味，口感清鲜', '煎': '表面焦香，内部柔嫩', '炖煮': '慢慢变软，汤汁温润', '水煮': '步骤精简，清爽快手',
}

const canSearch = computed(() => selectedIngredients.value.length > 0 && !!selectedMethod.value)
const matchCount = computed(() => canSearch.value ? matchRecipes(selectedIngredients.value, selectedMethod.value, selectedMeal.value).length : 0)

onShow(() => {
  const preferred = uni.getStorageSync('today-eat-preferred-meal') as MealType
  if (preferred) { selectedMeal.value = preferred; uni.removeStorageSync('today-eat-preferred-meal') }
})

function toggleIngredient(name: string) {
  selectedIngredients.value = selectedIngredients.value.includes(name)
    ? selectedIngredients.value.filter((item) => item !== name)
    : [...selectedIngredients.value, name]
}

function search() {
  if (!canSearch.value) return
  const params = encodeURIComponent(JSON.stringify({ ingredients: selectedIngredients.value, method: selectedMethod.value, meal: selectedMeal.value }))
  uni.navigateTo({ url: `/pages/results/results?selection=${params}` })
}
</script>

<style scoped lang="scss">
.discover { padding-bottom: 210rpx; }
.intro { margin: 12rpx 4rpx 50rpx; }
.intro__eyebrow { display: block; color: #b64531; font-size: 24rpx; font-weight: 700; margin-bottom: 12rpx; }
.intro__title { display: block; font-size: 47rpx; line-height: 1.3; font-weight: 850; margin-bottom: 16rpx; }
.step-block { margin-bottom: 52rpx; }
.step-head { display: flex; align-items: center; gap: 18rpx; margin-bottom: 24rpx; }
.step-head__number { width: 52rpx; height: 52rpx; border-radius: 16rpx; background: #174c3c; color: #fff; font-size: 22rpx; font-weight: 800; display: flex; align-items: center; justify-content: center; }
.step-head__hint { color: #68736e; font-size: 22rpx; margin-left: 14rpx; }
.chip-grid { display: flex; flex-wrap: wrap; gap: 16rpx; }
.chip-grid--meal { flex-wrap: nowrap; }
.choice-chip { min-width: 128rpx; min-height: 82rpx; margin: 0; padding: 0 28rpx; border: 2rpx solid #dde2de; border-radius: 22rpx; background: #fffefa; color: #44514c; font-size: 27rpx; display: flex; align-items: center; justify-content: center; }
.choice-chip--active { border-color: #174c3c; background: #174c3c; color: #fff; font-weight: 700; }
.selected-summary { display: flex; justify-content: space-between; align-items: center; padding: 18rpx 22rpx; margin: -6rpx 0 18rpx; border-radius: 18rpx; background: #edf4f0; color: #285c4d; font-size: 24rpx; }
.selected-summary__clear { color: #b64531; font-weight: 700; padding: 8rpx; }
.method-list { display: flex; flex-direction: column; gap: 16rpx; }
.method-card { width: 100%; min-height: 118rpx; margin: 0; padding: 22rpx 24rpx; border: 2rpx solid #e1e4de; border-radius: 24rpx; background: #fffefa; display: flex; align-items: center; text-align: left; }
.method-card--active { border-color: #174c3c; background: #edf4f0; }
.method-card__mark { width: 70rpx; height: 70rpx; flex: 0 0 auto; border-radius: 20rpx; background: #f7dcd4; display: flex; align-items: center; justify-content: center; }
.method-card__mark view { width: 30rpx; height: 8rpx; border-radius: 999rpx; background: #e9664c; transform: rotate(-12deg); }
.method-card__copy { flex: 1; margin-left: 20rpx; }
.method-card__name { display: block; color: #1f2d28; font-size: 30rpx; font-weight: 750; }
.method-card__desc { display: block; color: #68736e; font-size: 23rpx; margin-top: 6rpx; }
.method-card__radio { width: 32rpx; height: 32rpx; border: 3rpx solid #cbd3ce; border-radius: 50%; }
.method-card--active .method-card__radio { border: 9rpx solid #174c3c; }
.sticky-action { position: fixed; z-index: 10; left: 0; right: 0; bottom: var(--window-bottom); padding: 20rpx 28rpx; background: rgba(247, 246, 241, .96); border-top: 1rpx solid #e5e7df; }
</style>
