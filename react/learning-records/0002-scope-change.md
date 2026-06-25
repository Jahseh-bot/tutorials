# 范围变更:从 LightTrack 缩到 Shelf

学员在 Lesson 0001–0004 完成后,主动撤回初版课程,明确新范围:**只学 React + Zustand + Tailwind CSS + shadcn/ui 这一套**。

## 决策摘要(2026-06-24)
- **构建**:Vite + React SPA(**移除** Next.js)
- **路由**:React Router v7(Data Router 模式)
- **状态**:Zustand(**移除** TanStack Query / 服务端数据层)
- **样式**:Tailwind CSS + shadcn/ui
- **辅助**:移除 Zod / React Hook Form / Server Actions / RSC
- **主线项目**:LightTrack(类 Linear)→ **Shelf**(个人书单追踪器)
- **React 进阶覆盖**:Hooks 模式 / 组件设计模式 / 并发与 React 19 / 性能优化 / **底层原理(可选)**

## Why
学员没有给出撤回理由,但从"撤回 4 节课+主动收窄"的力度判断:初版覆盖太广(全栈 / SSR / 跨端 / 数据层),与"想系统学 React + 这四件套"的真实目标偏离。后续 lesson 应聚焦"四件套 + React 深度"。

## How to apply
- **不再提** Next.js App Router / Server Components / Server Actions / RSC 边界 / TanStack Query / Zod / React Hook Form / 全栈 / SSR 数据获取。
- **可以提**纯客户端场景下的服务端交互(例如 `fetch` + Zustand),但<strong>不要</strong>把任何 lesson 写成"这是 Server Action"或"用 TanStack Query"。
- **底层原理 lesson** 是可选——学员勾选了但带"(可选)"标签,意味着可以深入但允许简化。
- 新 lesson 都以 Shelf(书单追踪器)为落地项目;feature-based 目录结构仍然适用,但删除 RSC / API route 相关的复杂度。
- 学员是资深,Lesson 01 可以直接讲 Vite + TS strict + ESLint 配置,不必铺垫"为什么用 TypeScript"。