# 0003 — oxlint 进阶已交付

课程覆盖:type-aware 模式(基于 oxc 自家 TS 类型推断,非 tsc)、JS 插件系统的 API 与能力边界、ESLint 三步迁移法、oxlint 故意不做的特性(动态 plugin 加载、processor、超集语言规则)。

**关键设计决策**:JS 插件不支持 scope/symbol(2026 初仍缺失),所以 10% 的"项目特定且需要作用域分析"的规则需要等 API 开放或用 Rust。

**Implications**:
- 用户应能写一条"项目里禁用某个 API"的 JS 规则
- 下一课(oxfmt)需要用户先反馈"oxlint 跑完时间对比"再展开
- 如果用户已迁完 oxlint,oxfmt 的迁移路径是"几乎无成本"
