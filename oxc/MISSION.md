# Mission: oxc 生态

## Why
在你的项目里把 JS/TS 工具链(babel / eslint / prettier / webpack)替换为 oxc 系的 oxlint / oxfmt / rolldown,获得 10–100× 的速度提升,同时保留熟悉的工作流。当你熟悉之后,能阅读 oxc 源码判断行为、定位问题,并能写小型 Rust 程序直接调用 `oxc_parser` / `oxc_ast`。

## Success looks like
- 能在 30 分钟内为一个真实项目接入 oxlint + oxfmt,并做 ESLint/Prettier 迁移
- 能判断什么场景下 oxc 是正确选择、什么场景下还应留在 swc/babel(esbuild)
- 能在 IDE 里读懂 `oxc_parser` / `oxc_semantic` / `oxc_ast` 的关键 Rust 代码路径
- 能用 Cargo 新建一个 Rust 小程序,调用 `oxc_parser` 解析一段 JS 并打印 AST
- 能解释 oxc 整套架构从源码到产物的数据流(parser → ast → semantic → transformer → minifier → codegen)

## Constraints
- JS/TS 是主力语言,前端工具链天天在用
- Rust 入门级,能读但写不熟——所有 Rust 示例都要"读完能在脑子里跑一遍"
- 学习深度:使用 + 读源码,不做内核贡献
- 已经有 oxlint/oxfmt 使用经验(跳过"这是什么"层级)

## Out of scope
- 不深入 ECMAScript 规范细节(语法表用到了再查)
- 不写自定义 oxc Rust lint 规则(用 JS plugin 系统代替)
- 不深究 rolldown 内部打包算法(只把它当作 oxc 的一个消费方)
- 不参与 VoidZero 商业战略讨论
