# 0008 — semantic 源码导读已交付

课程覆盖:oxc-semantic 三个数据结构(ScopeTree / SymbolTable / CFG)、SemanticBuilder 入口、scope/symbol 怎么建、为什么 parser 拆出来做 semantic(让 parser 极快)、写 lint 规则时怎么用 semantic(`no-unused-vars` 例子)。

**关键设计决策**:scope 解析故意从 parser 拆出来,parser 只关心语法形态,语义分析按需跑。Hover 场景不跑 semantic,bundler/lint 跑。

**Implications**:
- 用户应能解释"no-unused-vars 怎么工作"——是遍历 SymbolTable 找 references == 0
- 下一课(transformer)是 AST 改写,基于"AST 已建好"的前提
- 如果用户反馈"我看到 Symbol.flags 里有 Read 标志,为什么还需要 references 计数"——这是个 ZPD 触发点
