# NOTES — 工作笔记

## 用户偏好
- **中文**讲解,代码 / commit / 标识符英文。
- **资深**:不重复 Hooks 基础,直接进入原理、设计模式、生态最佳实践。
- **范围明确**:**只学 React + Zustand + Tailwind CSS + shadcn/ui 这一套**;不引入 TanStack Query / RHF / Zod / Next.js / React Hook Form 等其他库(2026-06-24 用户主动缩范围,见 LR 0002)。
- **项目驱动**:lesson 落到 Shelf(个人书单追踪器)的真实代码上。

## 教学原则
- 每个 lesson 严格做**一件事**,控制在 25–45 分钟。
- 模式:**先原理(为什么)→ 再最佳实践(怎么做)→ 再反模式(不要怎么做)→ 自测题**。
- 引用全部走外部权威链接(官方文档 / 核心维护者博客 / 高质量技术文章),不引营销文。
- 用户说"已经会 X" → 立即记入 learning-records,不再重讲。
- 用户答错 / 误解 → 写 learning-record 标 `Status: superseded by LR-NNNN` 而不是直接删。

## 范围变更记录
- **2026-06-18**:启动,初版范围覆盖"架构 / 性能 / SSR-RSC / 跨端",LightTrack 为主线。
- **2026-06-24**:用户主动撤回 4 节课,缩到 "React + Zustand + Tailwind CSS + shadcn/ui",构建改 Vite,主线项目改 Shelf。详见 `learning-records/0002-scope-change.md`。