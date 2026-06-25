# 0007 — parser 源码导读已交付

课程覆盖:oxc_parser 目录结构、Parser 入口、递归下降(match 树)、Lexer 入口、错误恢复策略、TS/JSX 解析的 lazy 策略(故意不在 parser 里做类型检查/作用域)。

**关键代码路径**:
- `lib.rs::Parser::parse` → `parse_program` → `parse_statements` → `parse_statement`(match token)
- `lexer/mod.rs::next_token` 是词法器
- 错误恢复靠"记 + 继续",不挂整文件

**Implications**:
- 用户应能 clone oxc,自己看 `parse_variable_declaration` 和 `parse_function_declaration`
- 下一课(semantic)是 parser 的"补完"——把 scope 和 symbol 算出来
- 如果用户没 clone oxc 仓库,后面所有源码导读课都失去抓手——必须先确保
