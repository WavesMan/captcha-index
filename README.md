# 红温挑战（Vue 3 + Vite）

一个娱乐向人机验证挑战平台，纯静态部署，支持 PC 与移动端触控，通过 Cookie 管理用户状态，并提供红温指数评估、ICP 备案号展示与顶部导航跳链的可选配置。

## 功能特性
- 多挑战类型：闪烁迷宫、颜色陷阱、精准点击、平衡拖拽、节奏点击、记忆序列、数学陷阱、模式识别
- 状态持久化：Cookie 持久化用户昵称与挑战进度；SessionStorage 保存当前挑战临时状态
- 红温指数：基于尝试/失败/速度/完成度的综合评分，支持 dialog 查询
- ICP 展示：读取环境变量按需展示ICP备案/公网安备号（页面底部不遮挡）
- 顶部导航：读取环境变量生成最多 5 个外部跳链，适配静态 Pages 环境

## 技术栈
- Vue 3、Pinia、Vue Router、Vite、Tailwind CSS

## 目录结构
```
src/
├── components/
│   ├── core/
│   │   ├── NavBar.vue           # 顶部导航（环境变量）
│   │   └── IcpBadge.vue         # ICP 备案展示（环境变量）
│   ├── user/
│   │   └── RedWarmIndex.vue     # 红温指数 dialog
│   ├── challenges/              # 挑战组件库
│   │   ├── FlickerMaze.vue
│   │   ├── ColorTrap.vue
│   │   ├── PrecisionClick.vue
│   │   ├── BalanceDrag.vue
│   │   ├── RhythmTap.vue
│   │   ├── MemorySequence.vue
│   │   ├── MathTrap.vue
│   │   └── PatternRecognition.vue
│   └── ChallengeCard.vue
├── stores/
│   ├── user.js                  # Cookie 持久化用户与进度（含成功/失败计数）
│   └── challenge.js             # 当前挑战与计时（含 SessionStorage 临时状态）
├── views/
│   ├── Home.vue                 # 首页挑战列表与红温入口
│   └── Challenge.vue            # 挑战容器与异步组件加载
├── router/
│   └── index.js
├── utils/
│   └── index.js                 # 设备工具、红温指数算法
├── App.vue                      # 顶部导航 + 内容 + 底部备案
└── style.css
```

## 环境变量配置

### ICP 备案与公网安备（可选）
- `VITE_ICP_NUMBER`：ICP备案号（例如：`粤ICP备12345678号`）
- `VITE_ICP_LINK`：ICP备案跳转链接（默认：`https://beian.miit.gov.cn/`）
- `VITE_MPS_NUMBER`：公网安备号（例如：`粤公网安备12345678号`）
- `VITE_MPS_LINK`：公网安备跳转链接（默认生成含 `recordcode` 的政府门户链接）

组件入口：`src/components/core/IcpBadge.vue`

### 顶部导航跳链（最多 5 个，可选）
- 使用自增编号读取标题与链接（统一使用 `TITTLE` 作为标题键）：
  - `VITE_URL1_TITTLE`
  - `VITE_URL1`
  - 依次递增到 `VITE_URL5_TITTLE` 与 `VITE_URL5`

组件入口：`src/components/core/NavBar.vue`

### 红温指数
算法入口：`src/utils/index.js` 的 `computeRedWarmIndex(challenges)`，根据挑战难度、尝试次数、失败率、最佳用时与完成度计算 0–100 分综合指数。

调用位置：
- 首页弹窗按钮：`src/views/Home.vue:12`
- 弹窗组件：`src/components/user/RedWarmIndex.vue`

## 开发与运行

安装依赖并启动开发服务器：
```
pnpm install
pnpm dev
```

访问 `http://localhost:3000/`，在首页进行挑战或点击“查看红温指数”。

## 部署
- 适用于 Vercel / Netlify / GitHub Pages 等静态托管服务
- 在平台 Pages 环境变量面板配置上述 `VITE_*` 变量后构建发布即可

## 设计与交互说明
- 统一使用 Tailwind CSS 设计，移动端优先
- 顶部导航与底部备案均为布局内元素，不遮挡主体内容
- 挑战组件使用 `defineAsyncComponent` 懒加载，计时由 `challenge` store 基于 `requestAnimationFrame` 驱动

## 代码引用
- 挑战容器与动态映射：`src/views/Challenge.vue:37`
- 计时逻辑与临时状态：`src/stores/challenge.js:1`
- 用户 Cookie 持久化：`src/stores/user.js:48`
- 红温指数算法：`src/utils/index.js:21`
- 顶部导航（环境变量）：`src/components/core/NavBar.vue:1`
- ICP 备案展示（环境变量）：`src/components/core/IcpBadge.vue:1`
