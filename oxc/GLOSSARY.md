# oxc 生态 Glossary

oxc 及其生态的核心术语。**用词统一是教学的第一要务**——每次出现这些词,都用这里的定义。

## 顶层项目

**oxc (Oxidation Compiler)**:
用 Rust 写的高性能 JavaScript/TypeScript 工具集合。名字双关:oxidation(氧化,生成 rust) + Rust 里的 ox- 前缀。
_Avoid_: 单独说 "oxc" 容易和 oxlint/oxfmt 混淆,需要时写 "oxc 仓库 / oxc 项目"

**VoidZero**:
oxc、Rolldown、Vite、Vitest 背后的公司。oxc 在生态里的"母公司"。2025 年与 Cloudflare 达成收购。
_Avoid_: "oxc 团队"(应该说 VoidZero / oxc maintainers)

**Rolldown**:
Vite 8+ 默认的 Rust bundler,内部用 oxc 做 parse/transform/minify。是 oxc 在生产环境最大的消费方。

## oxc 提供的工具(用户直接用)

**oxlint**:
oxc 的 linter,ESLint 兼容 API,50–100× 速度。`npx oxlint` 直接跑。
_Avoid_: "oxc linter"

**oxfmt**:
oxc 的 formatter,Prettier 兼容,30× 速度。`npx oxfmt` 直接跑。
_Avoid_: "oxc formatter"

**oxc-language-server**:
LSP 实现,给 VS Code / Neovim 等 IDE 用。

**Rolldown**:
见上。它是 Vite 8+ 默认的 bundler,直接对标 esbuild。

## oxc 提供的核心 crate(给 Rust 开发者用)

**oxc-parser**:
oxc 的 JS/TS 解析器,递归下降,支持 ES2024+ 和 TypeScript。3× swc,通过 Test262 stage4。

**oxc-ast**:
oxc 的 AST 数据结构定义。**核心抽象**——所有上层工具都消费它。

**oxc-semantic**:
在 AST 之上做作用域分析、符号表、死代码检测。oxc 把"作用域绑定"从 parser 拆到这里,所以 parser 跑得很快。

**oxc-transformer**:
把 TS / JSX / 现代 JS 转成目标版本 JS。Rolldown 用来把 TSX 编译成 JS。

**oxc-minifier**:
代码压缩(死代码消除、常量折叠、变量名混淆)。**Alpha 阶段**。

**oxc-resolver**:
Node 兼容的模块解析器(CJS + ESM)。28× enhanced-resolve。独立发布,被 swc-node / knip / Nova 等使用。

**oxc-codegen**:
把 AST 反向生成回源码,带 sourcemap 和注释保留。transformer 和 minifier 之后的最后一步。

**oxc-allocator**:
Arena 分配器,所有 AST 节点从这里分配。是 oxc 快的核心之一。

**oxc-span**:
源码位置追踪(Span / SourceType)。

**oxc-syntax**:
JS/TS 语言定义(token、关键字、feature flag)。

**oxc-diagnostics**:
错误 / 警告 / LSP 诊断的统一基础设施。

**oxc-cfg**:
控制流图(Control Flow Graph),用于死代码检测。

**oxc-ast-visit**:
生成的 Visit / VisitMut trait,写 transform / lint 规则时用。

**oxc-mangler**:
变量名混淆(oxc-minifier 的子模块)。

## 通用术语

**AST (Abstract Syntax Tree)**:
抽象语法树。源码的树形表示,是 oxc 整套架构的核心数据结构。oxc 用 arena allocator 分配,所有节点引用都是借用。

**Arena Allocator**:
一块大块内存,所有 AST 节点一次性分配、一次性释放。比 Rc/Arc 引用计数快 10–50%。

**SourceType**:
一个枚举,标记源码类型:JS/TS、JSX/TSX、Module/Script、ESM/CJS。oxc-parser 的输入参数之一。

**Span**:
源码中一段范围,byte 偏移(不是 char)。每个 AST 节点自带,用于错误信息、sourcemap、formatter。

**Symbol / SymbolTable**:
oxc-semantic 里的"名字实体"。每个 BindingIdentifier 对应一个 Symbol,记录声明位置、引用次数、flags。

**Scope / ScopeTree**:
嵌套作用域树。oxc-semantic 维护。读变量时从当前 scope 向 parent 找。

**CFG (Control Flow Graph)**:
控制流图。检测死代码、unreachable code。

**Identifier 三分**:
- `BindingIdentifier`:声明(写)
- `IdentifierReference`:引用(读)
- `IdentifierName`:属性名/标签(不进入作用域)
oxc 和 estree 最大的区别。

**Visitor / VisitMut**:
写 transform / lint 规则的模式。实现 trait,只覆盖关心的节点,编译器生成其它默认实现。

**codegen**:
AST → 字符串。每个节点实现 `Gen` trait,递归打印。

**DCE (Dead Code Elimination)**:
死代码消除。minifier 的核心工作之一。

**Mangling**:
变量名 / 参数名混淆。

**JSX 经典 vs 自动模式**:
- 经典:`<Foo />` → `React.createElement(Foo, ...)`(需要 import React)
- 自动:`<Foo />` → `jsx(Foo, ...)`(不需要 import React,React 17+ 官方推荐)
oxc 默认走自动。

## 测试与规范

**Test262**:
ECMAScript 官方测试套件,几万条用例。oxc-parser 通过 stage4。
_Avoid_: "ECMAScript 测试"——用 Test262 这个标准名

**Conformance Suite**:
泛指"通过 xxx 测试集"这件事。oxc 同时跑 Babel / TypeScript 的合规测试。

## 生态位术语

**drop-in 替代**:
不需改代码就能换的工具。oxfmt 对 Prettier 是 drop-in 替代(90%+ 项目)。

**feature parity**:
功能对等。Rolldown 追求与 esbuild 的 feature parity。

**lifetime 注解**:
Rust 概念。oxc 的 `&'a T` 借用,生命期贯穿整个文件。读 oxc 源码时会反复看到。

**Visit / VisitMut trait**:
生成的 trait。`Visit` 只读(写 lint 用),`VisitMut` 读写(写 transform 用)。
