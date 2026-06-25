# 0012 — 决策框架已交付(完结)

课程覆盖:oxc / swc / esbuild / Biome 四个工具的定位对比、四个决策树(bundler / lint / format / transformer)、四种推荐组合、硬性淘汰标准。

**关键决策原则**:
- 选 oxc = 选"性能 + 一致性"
- 不能选 oxc 的硬约束:CJS 主导、esbuild 插件强依赖、细致 tree-shaking、Babel 插件生态
- 多数大项目走"组合 C":oxlint + oxfmt + 留 ESLint 给特殊规则 + Rolldown

**Implications(完结)**:
- 用户已能独立决策:用 oxc 哪个工具、留在哪个工具
- 后续如果用户回到这门课,会带着"我要做的具体项目"来问
- 学习记录到此结束。MISSION 可以视为完成
