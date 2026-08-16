<script setup lang="ts">
import { onLaunch } from '@dcloudio/uni-app'

onLaunch(() => {
  const version = uni.getStorageSync('today-eat-data-version')
  if (version !== '1.0.0') {
    uni.setStorageSync('today-eat-data-version', '1.0.0')
    uni.setStorageSync('today-eat-plan', {})
  }
})
</script>

<style lang="scss">
page {
  min-height: 100%;
  background: #f7f6f1;
  color: #1f2d28;
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif;
  font-size: 30rpx;
}

view, text, button, scroll-view { box-sizing: border-box; }
button::after { border: 0; }
button:active, .card[role="button"]:active { opacity: .82; }

.page-shell { min-height: 100vh; padding: 32rpx 28rpx 180rpx; }
.section-title { font-size: 36rpx; font-weight: 700; letter-spacing: -1rpx; }
.section-note { color: #68736e; font-size: 25rpx; line-height: 1.6; }
.card { background: #fffefa; border: 1rpx solid #e5e7df; border-radius: 28rpx; box-shadow: 0 10rpx 30rpx rgba(23, 76, 60, 0.06); }
.primary-button {
  min-height: 96rpx; border-radius: 24rpx; background: #174c3c; color: #fff; font-size: 31rpx;
  font-weight: 700; display: flex; align-items: center; justify-content: center;
}
.primary-button[disabled] { background: #bdc8c3; color: #fff; }
.secondary-button {
  min-height: 88rpx; border-radius: 22rpx; background: #fff0eb; color: #b64531; font-size: 28rpx;
  font-weight: 700; display: flex; align-items: center; justify-content: center;
}
.tag { display: inline-flex; align-items: center; min-height: 46rpx; padding: 0 18rpx; border-radius: 999rpx; background: #edf4f0; color: #285c4d; font-size: 23rpx; }
.safe-bottom { padding-bottom: calc(24rpx + env(safe-area-inset-bottom)); }

@media (min-width: 768px) {
  .page-shell { width: 750px; margin-left: auto; margin-right: auto; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { transition-duration: .01ms !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
</style>
