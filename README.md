# Web Design Lab

一个持续更新的前端展示模板集合，用于收录具有明确视觉方向、完整响应式布局和可体验交互的网页作品。

这里的每个项目都被视为独立的界面实验，而不是同一套设计系统的重复换肤。仓库会逐步加入不同主题、行业与交互方式的展示模板；目前首先发布的是 AERENNE Fashion。

## 当前展示

| 项目 | 类型 | 视觉方向 | 在线预览 |
| --- | --- | --- | --- |
| AERENNE Fashion | 时装品牌概念站 | 冷峻编辑感、结构主义排版、沉浸式滚动叙事 | [打开网站](https://cudeilo67ka.github.io/web-design-lab/) |

## AERENNE Fashion

AERENNE 是一个虚构独立时装屋的概念网站。页面围绕服装结构、材料张力与身体运动展开，通过全屏影像、错位排版、横向滚动叙事和细节动效建立完整的品牌体验。

主要体验包括：

- 响应式桌面与移动端导航
- 可切换的系列单品展示
- 材料与工艺叙事区块
- 基于滚动进度的横向章节
- 带加载、空状态和错误状态的 Archive 对话框
- 带校验、提交反馈和本地状态保存的订阅表单演示
- `prefers-reduced-motion` 动效降级支持

> 本项目为前端概念展示。品牌、产品、档案及订阅交互均为演示内容，未连接真实商业服务或后端接口。

## 技术栈

- React 19
- TypeScript
- Vite
- Framer Motion
- Lucide React
- Fontsource
- GitHub Actions / GitHub Pages

## 本地运行

```bash
npm install
npm run dev
```

生产构建：

```bash
npm run build
npm run preview
```

## 后续计划

更多具有不同内容主题、版式系统与交互模型的前端展示模板将在此补充。
