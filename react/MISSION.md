# Mission: 进阶 React + 现代前端四件套

## Why
把 React 用熟到能**独立设计、评审、交付生产级 SPA**:深度掌握 Hooks 与组件设计模式,熟练运用并发与 React 19 特性做正确的性能与交互决策,并能围绕 Zustand / Tailwind CSS / shadcn/ui / React Router v7 搭出可维护、可演进、可调优的前端应用。

## Success looks like
- 在不查文档的情况下,能讲清楚并**正确使用**这些 React 进阶原语:`useTransition` / `useDeferredValue` / `useOptimistic` / `useActionState` / `useFormStatus` / `useSyncExternalStore` / `useImperativeHandle`,并能在 Code Review 中识别误用。
- 能识别并避开常见的性能反模式:无意义的 `memo`、错误的依赖数组、错误的 `key` 设计、context 通胀、stale closure、组件层数过深。
- 能用 **Compound Components / Control Props / Headless 组件** 等模式设计可复用、可扩展的组件库雏形。
- 能在 **Zustand** 体系下做出正确的状态归属决策(全局 store / 局部 state / 派生 state / 持久化 / SSR),能用 `useShallow`、`slices`、`middleware` 写出可扩展的 store。
- 能用 **Tailwind CSS** 的设计 token、`cva`(class-variance-authority)、`cn` 工具组织大型项目的样式系统,并处理 dark mode 与响应式。
- 能用 **shadcn/ui** 体系:理解它"不是组件库,而是 Radix + Tailwind 的复制粘贴模式",能在团队中扩展组件、定义主题、保持一致性。
- 能用 **React Router v7** 的 Data Router 模式(`loader` / `action` / `fetcher`)做声明式数据流。
- 可选:理解 Fiber 架构、Reconciliation、并发调度、Commit 阶段的运行机制。

## 主线项目
**Shelf** — 一个个人书单追踪器(类似 Goodreads-lite)。
- 为什么选这个:同时承载路由(多视图)、状态(书目 CRUD、筛选、主题、草稿)、UI 库(Dialog、Form、Command、Toast)、性能(列表虚拟化、乐观更新)、持久化(localStorage)的真实场景。规模适中,可演进。
- 演进路线(随 lesson 推进):脚手架 → 路由与多页面 → Hooks 进阶 → 组件设计模式 → Zustand → Tailwind 体系 → shadcn/ui → React 19 / 并发 → 性能调优 → 底层原理(可选)。

## Constraints
- **构建**:Vite + React 19 + TypeScript strict。**不引入 Next.js**(纯 SPA 范围)。
- **路由**:React Router v7(Data Router 模式)。
- **样式**:Tailwind CSS v4 + shadcn/ui(基于 Radix UI Primitives)。
- **状态**:Zustand v5(含 middleware)。不引入 Redux Toolkit / Jotai / Recoil。
- **教学语言**:中文讲解,代码 / commit / 标识符英文。
- **节奏**:每课 25–45 分钟可完成 + 答完自测题。
- **不重新发明**:Hooks 基础(`useState`/`useEffect`/`useContext`/`useRef`/`useReducer` 的入门用法)、JSX、组件组合、Props 默认你已经掌握。

## Out of scope
- Next.js / Remix / Astro / SSR / RSC / Server Actions(纯 SPA 范围)。
- React Native / 跨端复用。
- 服务端数据层(TanStack Query / Apollo / SWR)与 REST/GraphQL 协议本身。
- 数据库 / ORM / 后端实现。
- Webpack / Turbopack / Vite 插件开发(只关心怎么用,不重复造)。
- CSS-in-JS 方案(Emotion / styled-components):与 Tailwind 不重叠,不展开。
- 测试(Vitest / RTL / Playwright):可作为后续工作区。