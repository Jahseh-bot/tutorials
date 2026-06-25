# 0005 — Rolldown + Vite 8 已交付

课程覆盖:Rolldown 是什么(Rollup API + esbuild 速度 + oxc 引擎)、三种使用姿势(嵌入 Vite 8、独立 CLI、Rust 内嵌)、Vite 8 迁移清单(尤其 esbuild 插件不可用)、何时不要用(CJS 主导、esbuild 插件强依赖、细致 tree-shaking、Babel 插件生态)、典型组合。

**关键性能数据**:19k 模块 Rolldown 1.61s vs esbuild 1.70s vs rspack 4.07s vs Rollup+esbuild 40.10s。

**Implications**:
- 用户应能跑一次 `vite build` 看是否已经默认 Rolldown
- 下一课(AST 深潜)进入源码层——用户需有"bundler 概念"基础
- 如果用户反馈"esbuild 插件"是其迁移阻力,需重新设计第 12 课的决策表
