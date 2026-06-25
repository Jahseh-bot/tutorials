# oxc 生态 Resources

> 资源按"知识(Knowledge)/ 智慧(Wisdom = 社区)"分组。每条都标注用途,而不是空链接。

## Knowledge — 官方与一手资料

- [oxc 官网 https://oxc.rs](https://oxc.rs/)
  项目门面。展示性能数据、用户案例、playground 入口。**入门第一站**。

- [oxc GitHub README (oxc-project/oxc)](https://github.com/oxc-project/oxc)
  monorepo 全貌、crates/ 与 apps/ 目录说明、release 节奏。**地图**。

- [oxc ARCHITECTURE.md](https://github.com/oxc-project/oxc/blob/main/ARCHITECTURE.md)
  仓库根的架构文档,讲清楚 Foundation/Core/Application 三层、数据流、为什么快。**读源码前的必读**。

- [oxc 官方文档站](https://oxc.rs/docs/guide/introduction.html)
  按工具分(Oxlint / Oxfmt / Parser / Transformer / Minifier / Resolver),每个工具都有 quickstart + configuration + migration + reference 四件套。**手册**。

- [oxc 文档:Learn → Parser in Rust](https://oxc.rs/docs/learn/parser_in_rust/intro.html)
  六节系列(Lexer / AST / Parser / Errors / Semantic / Architecture),Boshen 本人写。**Rust 友好的解析器入门**。

- [oxc Playground](https://playground.oxc.rs/)
  浏览器里跑 parser/transformer,看 AST。**快速实验**。

- [rolldown 官网](https://rolldown.rs/)
  Rolldown 的 benchmark 与文档。oxc 在生产环境最重要的消费方。**了解上下游**。

- [VoidZero](https://voidzero.dev/)
  oxc / rolldown / vite / vitest 背后的公司。**了解产业上下文**。

- [oxc Learn: Architecture 系列](https://oxc.rs/docs/learn/parser_in_rust/architecture.html)
  详细讲 AST、parser、linter、test 基础设施的架构设计。

- [oxc Learn: ECMAScript](https://oxc.rs/docs/learn/parser_in_rust/ecmascript.html)
  讲 ECMAScript 规范如何映射到 oxc 的实现。

## Knowledge — 决策与对比

- [oxc 官方:与 esbuild 性能对比](https://oxc.rs/docs/guide/benchmark.html)
  parser、transformer、minifier、resolver 的实测数据。
- [Rolldown 性能 benchmark](https://rolldown.rs/)
  Rolldown vs esbuild / rspack / Rollup 的最新数据。
- [oxc GitHub:benches/](https://github.com/oxc-project/oxc/tree/main/benches)
  跑得动的 benchmark 代码,可本地复现。

## Knowledge — napi 集成

- [napi/parser on npm](https://www.npmjs.com/package/oxc-parser)
  Node.js 绑定,JS 工具里能用的最快 parser。
- [napi/transform on npm](https://www.npmjs.com/package/oxc-transform)
  Node.js 绑定,做 TS/JSX 转换。
- [napi/minify on npm](https://www.npmjs.com/package/oxc-minify)
  Node.js 绑定,做压缩。

## Knowledge — Rust API 文档

- [docs.rs/oxc_parser](https://docs.rs/oxc_parser)
  oxc-parser 的 Rust API 文档,带 example。
- [docs.rs/oxc_ast](https://docs.rs/oxc_ast)
  AST 节点定义,完整列表。
- [docs.rs/oxc_semantic](https://docs.rs/oxc_semantic)
  semantic 分析的 Rust API。
- [docs.rs/oxc_codegen](https://docs.rs/oxc_codegen)
  codegen 的 Rust API。

## Knowledge — 第三方对比与解读

- [Biome vs oxc:对比](https://biomejs.dev/blog/biome-1-7/)
  Biome 团队对 oxc 的间接比较。
- [swc vs oxc:速度测试](https://github.com/oxc-project/oxc/tree/main/benches)
  oxc 自家测试,可能偏向自家。
- [VoidZero + Cloudflare 公告](https://voidzero.dev/posts/voidzero-cloudflare)
  2025 年 VoidZero 与 Cloudflare 合并,影响生态走向。

## Gaps(已填)

- ✅ oxc 整体架构、crate 列表、数据流
- ✅ oxlint 配置实战、规则覆盖、与 ESLint 的迁移
- ✅ oxfmt 与 Prettier 的差异、未支持特性
- ✅ Rolldown + Vite 8 迁移路径
- ✅ oxc_parser / oxc_ast / oxc_semantic 的真实代码导读
- ✅ 用 Rust 写 oxc 小程序的最小例子
- ✅ oxc vs swc / esbuild / Biome 的决策框架

## Gaps(仍待补)

- ⬜ 真实生产项目迁 oxc 的"踩坑录"(建议去 Discord 找)
- ⬜ oxlint 性能调优(<code>--timing</code> 输出的真实解读)
- ⬜ Rolldown 在 Vite 8 之外的兼容性故事(Next.js / Nuxt 状态)
- ⬜ oxc 语言服务在大型 monorepo 下的表现

## Wisdom — 社区

- [oxc Discord (discord.gg/9uXCAwqQZW)](https://discord.gg/9uXCAwqQZW)
  Boshen 与核心 maintainer 在线。**问源码问题最快的地方**。
- [oxc GitHub Discussions](https://github.com/oxc-project/oxc/discussions)
  RFC、roadmap、设计讨论。**理解"为什么这样设计"**。
- [Rolldown Discord](https://discord.gg/rolldown)
  Rolldown / Vite 8 用户的活跃社区。
- [Vite Discord](https://chat.vitejs.dev/)
  Vite 生态相关问题。
- 中文社区暂未成气候,英文 Discord 是最有效的求助渠道。
