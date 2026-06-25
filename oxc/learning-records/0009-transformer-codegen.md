# 0009 — transformer + codegen 已交付

课程覆盖:transformer 三件套(TS 擦除、JSX 编译、语法降级)、TS enum 怎么转、JSX 经典 vs 自动模式、codegen(每个节点实现 `Gen` trait 递归打印)、sourcemap 生成、整体 pipeline。

**关键代码路径**:
- `crates/oxc_transformer/src/lib.rs::Transformer::build` 按顺序跑各 pass
- `crates/oxc_codegen/src/gen.rs::BinaryExpression::gen` 是 codegen 节点打印的最小例子
- 每个 pass 实现 `VisitMut`,只覆盖关心的节点

**Implications**:
- 用户应能打开 `crates/oxc_transformer/src/typescript/enum.rs` 看 TS enum 怎么转成 JS 对象
- 下一课(minifier)是 transformer 之后的"压缩"——DCE / 常量折叠 / mangling
- minifier Alpha 的状态需要诚实告知,不要让用户预期"完整 terser 替代"
