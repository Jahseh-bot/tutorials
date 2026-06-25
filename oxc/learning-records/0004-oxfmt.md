# 0004 — oxfmt 已交付

课程覆盖:oxfmt 与 Prettier 的关系(字段同名、默认输出字节级一致)、多支持的特性(import 排序、package.json 排序)、故意不支持的(HTML/CSS/Vue/MD 完整支持矩阵)、三步迁移法、混用策略。

**关键数字**:3MB 代码库 Prettier 1.2s vs Biome 120ms vs oxfmt 40ms(30× 提升)。

**Implications**:
- 用户应能在自己的项目跑 `npx oxfmt --check` 看到差异
- 下一课(Rolldown)需要用户决策:Vite 7 升 8 还是留在 esbuild
- 如果用户反馈 oxfmt 输出有"意外差异",可能是 `quoteProps: "consistent"` 行为,查官方迁移 FAQ
