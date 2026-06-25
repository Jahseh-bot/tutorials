# Shelf / 进阶 React 四件套 资源

> ⚠️ 本文件创建于 2026-06-24。范围聚焦 **React + Zustand + Tailwind CSS + shadcn/ui + React Router v7**。Web 抓取被沙箱拦截,链接基于已知稳定地址和核心维护者整理,带用途注解。建议在每个 lesson 之前花 2 分钟刷一遍对应章节确认版本与 API 变化。

## Knowledge

### React 核心
- [React 官方文档 — react.dev](https://react.dev)
  唯一权威来源,React 19 起所有 API 都在这里。Lesson 涉及 React 19 特性时,必看 `Learn` 和 `Reference` 两栏。
- [Dan Abramov — overreacted.io](https://overreacted.io)
  React 核心团队前成员,关于 React 哲学、设计取舍、"为什么这样设计"的深度文章。
- [react.dev — Thinking in React](https://react.dev/learn/thinking-in-react)
  组件拆分决策的标准起点。

### Hooks 进阶
- [react.dev — useSyncExternalStore](https://react.dev/reference/react/useSyncExternalStore)
  Lesson 03 主题:订阅外部 store 的正确方式,避免 tearing。
- [react.dev — useImperativeHandle](https://react.dev/reference/react/useImperativeHandle)
  Lesson 03:向父组件暴露 imperative API 的口子。
- [react.dev — Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks)
  自定义 hook 设计的基础规范。

### 组件设计模式
- [Kent C. Dodds — Advanced React Patterns](https://kentcdodds.com/blog/advanced-react-patterns)
  Compound Components / Control Props / Prop Collections / State Reducer 的原始出处。
- [compound-components 模式 — Kent C. Dodds](https://kentcdodds.com/blog/compound-components-with-react-16-3)
  Lesson 04 主题。
- [Headless UI 模式 — Merrick Christensen](https://www.merrickchristensen.com/articles/headless-user-interface-components)
  把行为与样式解耦的"无样式组件"理念,shadcn/ui 的根基。

### 并发 / Suspense / React 19
- [react.dev — useTransition](https://react.dev/reference/react/useTransition) / [useDeferredValue](https://react.dev/reference/react/useDeferredValue)
  Lesson 12 主题:标记 transition vs 延迟派生值。
- [react.dev — useOptimistic](https://react.dev/reference/react/useOptimistic) / [useActionState](https://react.dev/reference/react/useActionState) / [useFormStatus](https://react.dev/reference/react/useFormStatus)
  React 19 Actions 体系三件套,Lesson 13–14。
- [react.dev — Suspense](https://react.dev/reference/react/Suspense)
  流式渲染与数据等待的基础。

### 性能优化
- [react.dev — memo](https://react.dev/reference/react/memo) / [useMemo](https://react.dev/reference/react/useMemo) / [useCallback](https://react.dev/reference/react/useCallback)
  Lesson 15 主题,关键要理解"何时不该用"。
- [react.dev — Profiler](https://react.dev/reference/react/Profiler)
  Lesson 16 主题,渲染调优的官方工具。
- [@tanstack/react-virtual](https://tanstack.com/virtual/latest)
  Lesson 17 主题,虚拟列表的事实标准。
- [Vite — Code Splitting](https://vite.dev/guide/features.html#dynamic-import)
  Lesson 17 主题,`React.lazy` + `Suspense` 的工程实现。

### 底层原理(可选进阶)
- [Lin Clark — A Cartoon Intro to Fiber](https://www.youtube.com/watch?v=ZCuYPiUIONs)
  Fiber 架构最直观的可视化讲解。
- [react.dev — Reconciliation](https://react.dev/reference/react-reconciliation)
  diff 算法与 key 设计的官方说明。
- [Build your own React — Rodrigo Pombo](https://pomb.us/build-your-own-react/)
  从 0 写一个迷你 React,理解原理的最佳实战。
- [Lane 优先级模型 — react source code walkthrough](https://github.com/facebook/react)
  想直接读源码的入口。

### Zustand
- [Zustand 仓库](https://github.com/pmndrs/zustand)
  README 即文档,v5 起推荐 `useShallow` 选择器。
- [Zustand v4→v5 Migration](https://github.com/pmndrs/zustand/blob/main/docs/guides/migrating-to-v5.md)
  breaking changes 摘要(默认严格相等、middleware 顺序等)。
- [Daishi Kato(zustand 作者)— 博客](https://blog.dai-shi.dev/)
  zustand / jotai / valtio 一系列设计原帖。

### React Router v7
- [React Router 官方文档](https://reactrouter.com)
  v7 统一了 declarative / data 模式,文档侧重点偏 data router。
- [React Router — Data Router 概念](https://reactrouter.com/en/main/route/route)
  loader / action / fetcher / defer / Await 的入口。
- [React Router — Splat Routes](https://reactrouter.com/en/main/route/route#splats)
  Lesson 02 多级路由会用到。

### Tailwind CSS
- [Tailwind 官方文档](https://tailwindcss.com/docs)
  v4 起 CSS-first 配置(`@theme`、`@import "tailwindcss"`),API 有变化。
- [Tailwind v4 升级指南](https://tailwindcss.com/docs/upgrade-guide)
  v3→v4 的核心变更(postcss 插件、配置文件、JIT 引擎)。
- [Tailwind Play](https://play.tailwindcss.com/)
  在线 Playground,排版 CSS 时边看边调。
- [shadcn — Tailwind CSS 变量](https://ui.shadcn.com/docs/theming)
  shadcn 主题体系用 CSS 变量驱动,见 Lesson 08。

### shadcn/ui
- [shadcn/ui 官方文档](https://ui.shadcn.com)
  "不是组件库"的核心理念 + 全部组件源码可复制。
- [shadcn/ui — 主题系统](https://ui.shadcn.com/docs/theming)
  CSS 变量 + `cva` 模式的入口。
- [Radix UI Primitives](https://www.radix-ui.com/primitives)
  shadcn 组件的无样式可访问性底层。
- [class-variance-authority(cva)](https://cva.style/docs)
  Lesson 09 主题:shadcn 组件的 variant 模式。
- [tailwind-merge](https://github.com/dcastil/tailwind-merge)
  Lesson 09 主题:避免冲突的 `cn()` 工具。
- [shadcn — 组件代码](https://ui.shadcn.com/docs/components)
  直接看每个组件的实现源码,比文档更准。

### Vite + TypeScript 工具链
- [Vite 官方文档](https://vite.dev)
  Lesson 01 项目脚手架。
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
  严格模式配置与 utility types。
- [ESLint](https://eslint.org/docs/latest) / [Prettier](https://prettier.io/docs/en/index.html)
  Lesson 01 项目脚手架。
- [Conventional Commits](https://www.conventionalcommits.org)
  后续可能的"周报"工作流会用到。

## Wisdom(社区)
- [r/reactjs](https://reddit.com/r/reactjs)
  综合讨论,质量参差,**用搜索找具体问题**比订阅好。
- [Reactiflux Discord](https://discord.gg/reactiflux)
  最大的 React 实时社区,#help 频道响应快。
- [Kent C. Dodds 博客](https://kentcdodds.com/blog)
  组件设计模式与测试实践的教父级内容。
- [Mark Erikson 博客(Redux Toolkit 维护者)](https://blog.isquaredsoftware.com)
  即使不用 Redux,他关于状态管理、可视化的文章质量极高。
- [ui.shadcn.com — 项目 showcase](https://ui.shadcn.com/showcase)
  看真实产品怎么用 shadcn/ui,Tailwind 风格做参考。
- [Tailwind CSS Discord](https://discord.gg/tailwindcss)
  Tailwind 官方 Discord。

## Gaps(本次抓不到,需要你 / 后续 session 补)
- React 19.x 在 2026 年的具体 minor 版本号与 breaking changes(届时以 `react.dev/blog` 为准)。
- Tailwind v4 的当前 minor、plugin 生态稳定性。
- shadcn/ui 的 CLI 与 2026 年最新组件新增情况(偶尔会加入新组件)。
- React Router v7 与 TanStack Router 2026 年的对比趋势。
- 中文社区里高质量的 React 进阶专栏(目前可信度参差,先不列)。