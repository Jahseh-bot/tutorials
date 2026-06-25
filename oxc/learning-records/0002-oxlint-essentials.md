# 0002 — oxlint 基础已交付

课程覆盖了:三类安装姿势、`.oxlintrc.json` 配置结构、六个 categories(正确性、怀疑、性能、风格、限制、实验)、内置 plugin 系统、`--fix` 与 fix-dry-run、嵌套配置、ignore 机制、CI 输出格式(--format=github)。

**用户的实操触发器**:在自己项目里跑 `oxlint --init` → 试 `oxlint --fix-dry-run` → 对比 ESLint。

**Implications**:
- 用户应已能写出"项目级 oxlint 配置"
- 下一课(进阶)需要基于真实 diff 展开:哪些 plugin 没覆盖、type-aware 是否值得开
- 如果用户反馈 ESLint 比 oxlint 慢 < 5×,说明项目太小,后续选型建议调整
