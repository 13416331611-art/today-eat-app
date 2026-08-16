<template>
  <view class="dish-card card" role="button" :aria-label="`查看${recipe.name}菜谱`" @tap="$emit('open', recipe.id)">
    <view class="dish-card__visual" :class="`tone-${tone}`">
      <view class="dish-card__ring"></view>
      <text class="dish-card__initial">{{ recipe.name.slice(0, 1) }}</text>
    </view>
    <view class="dish-card__body">
      <view class="dish-card__topline">
        <text class="dish-card__name">{{ recipe.name }}</text>
        <text class="dish-card__time">{{ recipe.totalMinutes }} 分钟</text>
      </view>
      <view class="dish-card__tags">
        <text v-for="tag in visibleTags" :key="tag" class="tag">{{ tag }}</text>
      </view>
      <view class="dish-card__footer">
        <text class="dish-card__meta">{{ recipe.difficulty }} · {{ recipe.servings }} 人份</text>
        <button class="dish-card__add" :aria-label="`把${recipe.name}加入今日菜单`" @tap.stop="$emit('add', recipe.id)">加入菜单</button>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Recipe } from '@/types/recipe'

const props = defineProps<{ recipe: Recipe; tone?: number }>()
defineEmits<{ open: [id: string]; add: [id: string] }>()

const visibleTags = computed(() => [...props.recipe.primaryIngredients, ...props.recipe.methods].slice(0, 3))
</script>

<style scoped lang="scss">
.dish-card { overflow: hidden; }
.dish-card__visual { height: 190rpx; position: relative; overflow: hidden; background: #d9e9df; }
.tone-1 { background: #f4d6cc; }
.tone-2 { background: #dce7bd; }
.tone-3 { background: #d9e4ef; }
.dish-card__ring { position: absolute; width: 230rpx; height: 230rpx; border: 34rpx solid rgba(255, 255, 255, .4); border-radius: 50%; right: -40rpx; top: -64rpx; }
.dish-card__initial { position: absolute; left: 28rpx; bottom: 18rpx; font-size: 76rpx; line-height: 1; font-weight: 800; color: rgba(23, 76, 60, .78); }
.dish-card__body { padding: 26rpx; }
.dish-card__topline, .dish-card__footer { display: flex; align-items: center; justify-content: space-between; gap: 18rpx; }
.dish-card__name { font-size: 34rpx; font-weight: 800; }
.dish-card__time, .dish-card__meta { color: #68736e; font-size: 24rpx; }
.dish-card__tags { display: flex; flex-wrap: wrap; gap: 10rpx; margin: 18rpx 0 22rpx; }
.dish-card__add { min-width: 144rpx; min-height: 72rpx; margin: 0; padding: 0 22rpx; border-radius: 18rpx; background: #fff0eb; color: #b64531; font-size: 25rpx; font-weight: 700; display: flex; align-items: center; justify-content: center; }
</style>
