# 0011 — Rust 实战已交付

课程覆盖:完整 80 行 Rust 代码,parse 一段 JS 跑 semantic 找未使用变量。包含 Cargo.toml 依赖、main.rs、白话翻译、扩展变体(打印 AST、支持 TS、从文件读)、常见坑(use of moved value、API 版本不匹配、Atom vs String)。

**关键依赖版本**:oxc 是 0.x,API 频繁变,代码要对齐 docs.rs 最新文档。

**Implications**:
- 用户应能跑通 `cargo run` 输出 unused 变量
- 下一课(决策框架)是收尾——把所有工具放回决策表
- 用户提交的真实 compile error 是后续课程的好抓手——记下来
