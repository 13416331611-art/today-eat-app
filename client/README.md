# 今天吃什么 MVP 客户端

这是项目的 uni-app 客户端目录。完整的产品背景、页面截图和 Agent 协作说明请查看[仓库首页](../README.md)。

基于 uni-app、Vue 3 和 TypeScript 的跨端项目。当前同一份源码可以构建为 H5、微信小程序，后续也可以继续扩展 App 端。

## 已实现

- 按早餐、午餐、晚餐、加餐安排菜品
- 多选食材模块与单选做法模块
- 实时计算匹配菜品数量
- 菜品结果列表与卡片式菜谱详情
- 本地保存今日菜单，支持添加和移除
- 已接入 20 道 MVP 菜谱

## 运行

```bash
pnpm install
pnpm run dev:h5
pnpm run dev:mp-weixin
```

正式构建：

```bash
pnpm run build:h5
pnpm run build:mp-weixin
```

微信开发者工具导入目录：`dist/build/mp-weixin`。

正式发布前，需要在 `src/manifest.json` 的 `mp-weixin.appid` 填入小程序 AppID。

## 数据位置

- `src/data/recipes.json`：完整菜谱
- `src/data/ingredients.json`：食材字典
- `src/data/methods.json`：做法字典

当前数据采用本地 JSON，后续接入云数据库时，只需替换 `src/services/recipes.ts` 的数据来源，页面无需整体重写。
