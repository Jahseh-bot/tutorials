# 0010 — minifier 已交付

课程覆盖:minifier 三件套(DCE / 常量折叠 / mangling)、oxc-minifier 状态矩阵(80% 场景可用,极限压缩需 Terser)、怎么用(在 Rolldown 里默认 / 独立 CLI / Rust 内嵌)、什么时候不要切(极限压缩、CJS、动态 property access)。

**关键诚实点**:oxc-minifier 还在补"第二次 compress pass"——这是 esbuild 的策略,跑两遍 fold 能多压 5–10%。对体积极其敏感的场景,继续 Terser。

**Implications**:
- 用户应能判断"自己的项目能不能用 oxc-minifier"
- 下一课(Rust 实战)是动手课——把前 4 课的理论在 Cargo 项目里跑一遍
- 如果用户决定不切 minifier,需要在第 12 课决策表里强调"minify 用 esbuild 兜底"
