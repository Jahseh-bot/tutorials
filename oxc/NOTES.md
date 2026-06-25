# NOTES.md — 用户偏好与上下文

## 用户画像(已确认)
- JS/TS 主力,Rust 入门(能读,写不熟)
- 已在用 oxlint、oxfmt
- 目标:在项目里落地 oxc,深度到读源码
- 中等深度:使用 + 读源码,不做内核贡献

## 教学风格(已确立,随会话迭代)
- **语言混用**:用户提问用中文,代码、术语、文件名保持英文——技术名词不强译
- **Rust 友好**:涉及 Rust 代码时,默认补一行"白话翻译",不假设熟悉生命周期、trait bound
- **行动导向**:每节课结尾必须有"打开终端/编辑器"的可执行动作
- **对照 babel/esbuild**:用户熟悉的工具是参照系,新概念尽量用旧概念类比
- **每节课给一个"这节课带走的三件事"** —— 强制提炼,便于复盘

## 课程结构(已交付)
12 节课 + 4 份参考文档,完整覆盖 oxc 生态:
- 1 全景图
- 2–3 oxlint 基础 + 进阶
- 4 oxfmt
- 5 Rolldown + Vite 8
- 6 AST 深潜
- 7 parser 源码
- 8 semantic 源码
- 9 transformer + codegen
- 10 minifier
- 11 Rust 实战
- 12 决策框架

参考:`reference/oxlint-rules.html`、`reference/oxfmt-prettier-diff.html`、`reference/oxc-crates.html`、`reference/ast-nodes.html`

## 待确认
- 用户的项目主要语言:React/Next.js?Vue?纯 TS 库? (影响 oxlint rules 推荐)
- 是否在使用 Vite/Next——影响 rolldown 选型
- 是否使用过 Rolldown 之外的 Rust 工具链(swc、biome)
- 用户是否真的跑了 11 课的 Cargo 项目练习(有踩坑记录更利于后续)

## 后续会话方向
- 跑完 11 课的 Cargo 项目后,基于真实 compile error 调试
- 真实迁一个项目(从 ESLint 到 oxlint),记录 3 个最有价值的踩坑
- 如果用户想深挖:Rolldown + Vite 8 在 monorepo 下的实践
- 如果用户想退出主线:在 oxc Discord 找一个"我刚刚 PR 了一条规则"的实践案例
