# 0004 · Phase 3 完成：构建与基础设施

**Date**: 2026-06-25
**Type**: learning-record
**Related Mission**: 资深前端架构师成长

## 学到什么

Phase 3（8 课，0017-0024）讲的是"工程化"——从"写代码"到"建系统"。

### 核心能力跃迁

1. **构建工具的演进史**：Webpack → Vite → Rspack → Turbopack，理解"为什么有这么多打包器"。
2. **Monorepo 工具链**：Pnpm Workspace（依赖管理）+ Turborepo（任务编排）+ Changesets（版本管理）。
3. **微前端的 3 种方案**：基座模式（qiankun）vs 模块联邦（Module Federation）vs 纯路由分发。**没有银弹**。
4. **CI/CD 的工程化思维**：Pipeline 设计 + 灰度发布 + 蓝绿部署 + Strangler Fig 迁移。

### 关键反直觉

- **Vite 不是"取代 Webpack"**：开发用 esbuild（快），生产用 Rollup（稳）。不是非此即彼。
- **Monorepo 不等于"放一起"**：需要配套工具链（任务编排、版本管理、依赖提升）才有用。
- **微前端解决的是组织问题，不是技术问题**：当团队太大、协调成本超过技术债时才用。
- **CI 不只是"自动跑测试"**：是从代码提交到生产上线的完整链路，含质量门禁、灰度、回滚。

## 与用户的关系

用户在小公司做"带团队/做技术决策"，Phase 3 直接对症：
- "应该选 Vite 还是 Webpack？" → 选型方法论 + 渐进迁移
- "要不要上 Monorepo？" → 看团队规模，不是技术越新越好
- "前端需要 CI/CD 吗？" → 100% 需要，是工程化的基座

## 接下来的策略

Phase 4 关注"质量"——代码上线后怎么不出事。是从"开发能力"到"运维能力"的扩展。

提醒用户：学完 Phase 3 后，**给自己项目配一次完整的 CI 流程**（lint + test + build + size-limit）。从 0 到 1 比想象中简单，但大多数人没迈出第一步。

---
_Avoid_: 追新（Turbo/Rspack/新框架不是"升级"，要按 ROI 评估）
