# 今天吃什么

一款通过“食材 × 烹饪方式”帮助用户快速决定今天吃什么的跨端饮食决策 MVP。

项目由我负责需求定义、功能取舍、体验判断与验收，并使用 AI Agent 协助完成产品文档、结构化菜谱数据、界面实现和测试。它不是一个单纯的代码生成演示，而是一次从模糊想法到可运行产品的完整 Agent 协作实践。

> 当前为求职作品集版本，无需申请微信小程序资质即可通过 H5 在本地体验。同一份源码也可以构建为微信小程序，并为后续 App 化保留迁移空间。

## 产品解决什么问题

“今天吃什么”通常不是没有选择，而是选择太多。这个 MVP 把决策过程拆成几个直观模块：

1. 选择早餐、午餐、晚餐或加餐；
2. 选择一种或多种想吃的食材；
3. 选择炒、爆炒、红烧、清蒸、煎、炖煮或水煮；
4. 查看同时包含这些标签的菜品；
5. 阅读卡片式分步食谱，并加入今日菜单。

## 页面预览

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/home.png" width="230" alt="首页"><br><sub>首页与今日安排</sub></td>
    <td align="center"><img src="docs/screenshots/discover.png" width="230" alt="模块化选菜"><br><sub>食材与做法模块</sub></td>
    <td align="center"><img src="docs/screenshots/results.png" width="230" alt="匹配结果"><br><sub>菜品匹配结果</sub></td>
    <td align="center"><img src="docs/screenshots/recipe.png" width="230" alt="菜谱详情"><br><sub>卡片式分步食谱</sub></td>
  </tr>
</table>

## MVP 已实现

- 早餐、午餐、晚餐和加餐四种用餐场景
- 食材多选与烹饪方式单选
- 基于标签交集的实时菜品匹配
- 菜品列表、食材分组和分步烹饪卡片
- 今日菜单的添加、移除与本地持久化
- 20 道结构化家常菜示例数据
- H5 与微信小程序双端构建
- 移动端、横屏和窄屏基础视觉检查

## 技术栈

- uni-app
- Vue 3
- TypeScript
- Vite
- 本地 JSON 数据与 `uni.setStorageSync` 持久化

当前没有后端依赖。菜谱读取集中在 `client/src/services/recipes.ts`，后续切换云数据库或 API 时不需要重写页面。

## 快速运行

环境要求：Node.js 18+、pnpm。

```bash
cd client
pnpm install
pnpm run dev:h5
```

类型检查与构建：

```bash
pnpm run type-check
pnpm run build:h5
pnpm run build:mp-weixin
```

微信小程序构建结果位于 `client/dist/build/mp-weixin`。如果需要发布，请先在 `client/src/manifest.json` 中填写自己的微信小程序 AppID；公开仓库中不包含 AppID、密钥或用户数据。

## 项目结构

```text
today-eat-app/
├─ client/                 # uni-app 应用源码
│  └─ src/
│     ├─ components/       # 可复用菜品卡片
│     ├─ data/             # 菜谱、食材与做法数据
│     ├─ pages/            # 首页、选菜、结果、菜谱和菜单
│     ├─ services/         # 匹配逻辑与本地餐单服务
│     └─ types/            # TypeScript 类型
├─ design-system/          # 设计系统过程文档
├─ docs/
│  ├─ screenshots/         # 作品集截图
│  ├─ AGENT_WORKFLOW.md    # Agent 协作方式与边界
│  └─ PRODUCT.md           # MVP 产品说明
├─ .gitignore
└─ README.md
```

## 我在项目中的角色

我完成了产品机会判断、MVP 范围控制、交互流程确认、视觉方向选择、菜谱范围确认和最终验收。Agent 主要承担资料整理、文档起草、数据结构化、跨端编码、构建检查与视觉 QA。

详细协作过程见 [Agent 协作记录](docs/AGENT_WORKFLOW.md)，产品边界见 [MVP 产品说明](docs/PRODUCT.md)。

## 下一步规划

- 收藏、历史记录与个人口味偏好
- 拍照记录与社区分享
- 根据人数自动换算用量
- 云端菜谱库、搜索和内容管理
- 基于行为与时段的个性化推荐

## 项目状态

这是一个用于验证核心价值和展示产品开发过程的 MVP，不是已上线的商业产品。示例菜谱仅用于功能演示，来源信息保留在数据字段中，内容经过重新组织，不应替代专业营养或食品安全建议。

