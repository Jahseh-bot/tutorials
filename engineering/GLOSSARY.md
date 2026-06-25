# GLOSSARY.md - 前端架构师术语表

> 教学过程中所有概念会逐步沉淀到这里。**只记录用户已经理解并能正确使用的术语**。每个术语的定义要严格遵守"是什么"，不是"怎么用"。

## 架构思维（Architecture Thinking）

**Complexity（复杂度）**:
软件系统中导致理解和修改困难的任何东西。分为**本质复杂度**（业务本身的固有难度，无法消除）和**偶然复杂度**（由实现方式引入，可以降低）。
_Avoid_: 难度、复杂性

**Essential Complexity（本质复杂度）**:
来自业务问题本身的复杂度，与实现方式无关。例如"订单系统需要支持满减、折扣、优惠券叠加"是本质复杂度——业务就是这样。
_Avoid_: 业务复杂度

**Accidental Complexity（偶然复杂度）**:
由实现选择引入的、不属于业务本身的复杂度。例如"用 redux + saga 实现一个简单的开关按钮"——这个复杂度是工具强加的，不是业务要求的。
_Avoid_: 技术债（部分重叠，但技术债更强调"本可避免"）

**Deep Module（深模块）**:
以简单接口提供强大功能的模块。John Ousterhout 提出的核心概念——好的接口应该"以小博大"。例如 Unix 的 `ls` 命令，参数简单但能力极强。
_Avoid_: 厚模块（厚≠深，深是"功能多但接口小"）

**Shallow Module（浅模块）**:
接口与实现复杂度相当的模块。特征是"为了做一点点事需要传很多参数 / 暴露很多 API"。例：一个 100 行的 utility 类，导出 30 个函数。
_Avoid_: 浅层

**Strategic Programming（战略式编程）**:
把 10-20% 的时间投资在"让系统更整洁"上。短期看是"慢"，长期看是"快"——让未来每个任务的成本下降。Ousterhout 第 3 章核心概念。
_Avoid_: 过度设计（战略 ≠ 过度设计，前者为真实需求投资，后者在为"可能"的需求增加抽象层）

**Tactical Programming（战术式编程）**:
一切以"尽快完成任务"为导向的编程方式。每个改动都只解决眼前问题，不做任何"为未来"的投资。短期快、长期腐烂。
_Avoid_: 快速开发（中性词，战术式是贬义）

**Pull Complexity Downwards（复杂度下沉）**:
把复杂度从"调用方"转移到"模块内部"的设计原则。三个层次：藏默认值、藏组合逻辑、藏边缘情况。判断标准：调用方数量越多越值得下沉。
_Avoid_: 封装（封装是手段，复杂度下沉是目的）

**YAGNI（You Aren't Gonna Need It）**:
"你不会需要它"——一个反过度设计的原则。业务方说"以后可能要支持 XX"时不应该提前实现。Kent Beck / XP 原则之一。

## 模块化（Modularity）

**Coupling（耦合）**:
模块之间必须共享的信息量。共享越少，耦合越低。注意：import 数量是表面信号，真正决定耦合度的是"必须共享多少信息"。

**Cohesion（内聚）**:
模块内部所有代码是不是为了同一个目的而存在。注意：按"主题"分类（如所有 date 函数放一起）不是真正的高内聚——它们应该按"目的"分类（订单逻辑、用户逻辑、报表逻辑）。

**Better Together or Better Apart（聚合还是拆开）**:
Ousterhout 提出的模块化决策问题。问"放在一起或拆开，哪个让系统更简单"，不是问"两段代码像不像"。

**Prop Drilling（属性钻孔）**:
A 组件需要某个数据，路径是 A ← B(传) ← C(传) ← D(传) ← E(原始数据)。超过 2 层就该用 Context / 状态管理 / 组合模式解决。

**Code Smell（代码异味）**:
Kent Beck 提出的概念。代码中预示着更深问题的表面症状。异味本身不是 bug，是一种"如果不管未来会变 bug"的征兆。

**God Component（上帝组件）**:
前端最常见的异味。一个组件 800+ 行，承担数据获取、业务逻辑、UI 渲染、表单校验、权限判断、错误处理等所有事情。

**Strangler Fig Pattern（绞杀者模式）**:
Martin Fowler 提出的渐进式迁移模式。新系统像藤蔓一样逐步"绞杀"旧系统，而不是一次性重写。核心机制：proxy 路由 + 增量迁移 + 旧系统逐步退役。

**State Locality（状态局部性）**:
状态应该放在"离使用它最近的地方"。能放组件内不放全局，能放 Context 不放 Redux，能放 URL 不放 store，能放 server 不放 client。

## 决策与文档（Decision & Documentation）

**ADR（Architecture Decision Record，架构决策记录）**:
Michael Nygard 提出的轻量级文档。4 段式：状态 + 上下文 + 决策 + 后果。核心价值是"强迫写下为什么"和"诚实写负面后果"。

**RFC（Request For Comments）**:
起源是 IETF 的协议制定流程。决策前公开征求意见的文档流程。和 ADR 的区别：RFC 是决策**前**写，ADR 是决策**后**写。RFC 可改，ADR 不可改。

**Blameless Postmortem（不追责复盘）**:
Google SRE 的核心文化。事故复盘对事不对人，问"系统为什么允许这个错误"而不是"谁写的 bug"。

## 构建工具（Build Tools）

**Bundle（打包）**:
构建工具的产物——把多个源文件合并成浏览器可加载的少量文件。Vite 和 Rspack 都属于"打包器"，但实现方式不同。

**Module Federation（模块联邦）**:
Webpack 5 引入的特性。允许不同构建产物在运行时共享模块。是微前端的"运行时方案"。

**Monorepo**:
单一仓库管理多个项目的代码组织方式。常用工具：Pnpm Workspace（轻量）、Turborepo（构建编排）、Nx（完整工程化平台）。对比 Polyrepo（多仓）。

**Tree Shaking**:
构建工具消除未使用代码的能力。基于 ES Module 的静态分析，要求代码必须用 `import/export`（不能用 `require`）。

## 性能与质量（Performance & Quality）

**Web Vitals**:
Google 定义的网页用户体验核心指标。三大指标：LCP（最大内容渲染，< 2.5s）、INP（交互到下一帧，< 200ms）、CLS（累积布局偏移，< 0.1）。

**RUM（Real User Monitoring）**:
真实用户监控。采集真实用户在真实环境下的性能/错误/行为数据。和合成测试（Lighthouse）相对——前者真实但有噪音，后者稳定但脱离现实。

**Synthetic Test（合成测试）**:
用模拟器跑性能测试，如 Lighthouse。优点：稳定、可复现；缺点：不能代表真实用户的设备和网络环境。

**SourceMap**:
源代码与编译后代码的映射文件。**绝不能和代码一起发到生产环境**——会暴露源码。应该上传到监控平台（Sentry 等）专门用于反解错误堆栈。

**Breadcrumb（面包屑）**:
Sentry 等错误监控工具的概念。错误发生前的用户行为轨迹（点了什么、跳了哪里、调用了哪些 API）。定位错误的"前置上下文"。

**Virtual Scrolling（虚拟滚动）**:
只渲染视口可见的 DOM 节点 + 少量缓冲，用空 div 撑起总高度。10 万行数据只渲染 11 个节点。库：react-window（轻量）、react-virtuoso（功能全）、virtua（最新）。

**Performance Budget（性能预算）**:
为关键指标设定上限（bundle 大小、Web Vitals 等），超过则 fail CI。3 步建立：测基线 → 加 20% → 逐步收紧 → 纳入 CI。

**Observability（可观测性）**:
通过系统对外输出的数据，能完整推断系统内部状态的能力。区别于"监控"——监控告诉你"有错误"，可观测性告诉你"为什么有错误"。

**Three Pillars of Observability（可观测性三支柱）**:
Logs（离散事件）、Metrics（可聚合数值）、Traces（请求链路）。三支柱共同回答"系统为什么这样"。

**Memory Leak（内存泄漏）**:
不再使用的对象因仍被引用而无法被 GC 回收。5 大来源：事件监听器、定时器、闭包、全局变量、第三方 SDK。

**Heap Snapshot**:
Chrome DevTools 的内存排查工具。记录某一时刻堆中的所有对象和引用链。对比两个时刻的快照可发现"只增不减"的对象。

**Feature Flag（特性开关）**:
远程配置开关，控制某个功能对哪些用户可见。用于灰度发布（A/B 测试）、Kill Switch（紧急回滚）、金丝雀发布（1% → 100%）。

**Canary Release（金丝雀发布）**:
先用 1%-5% 的小流量验证新版本，无问题后逐步推全。命名来自煤矿工人用金丝雀检测有毒气体。

**Kill Switch（紧急开关）**:
Feature Flag 的一种特殊用法——用于在事故时一键关闭某个功能。架构师必备的"逃生通道"。

## 团队与流程（Team & Process）

**CODEOWNERS**:
GitHub/GitLab 支持的文件，声明每个目录/文件的代码 OWNER。修改该路径会自动指定 OWNER 评审。原则：至少 2 人负责，避免单点风险。

**On-call（值班）**:
5 人以上团队的必备机制：每周 1 人值班处理告警。配套：值班手册 SOP、补偿机制、避免"全靠某一个人"。

**Technical Debt（技术债）**:
Ward Cunningham 1992 年提出。为短期利益而做的次优设计，像金融债一样有"利息"。3 类：故意债（明知）、不知情债（事后发现）、腐烂债（环境变化导致）。

**STAR 框架**:
面试/晋升答辩的讲故事框架。Situation（背景）/ Task（任务）/ Action（行动）/ Result（结果，必须量化）。

**Pyramid Principle（金字塔原理）**:
Barbara Minto 提出的结构化写作方法。先 1 句结论，再 3 个支撑，再展开。技术写作最重要的框架。

**DORA Metrics**:
DevOps Research and Assessment 定义的 4 个指标。部署频率 / Lead Time / MTTR（平均恢复时间）/ Change Failure Rate（变更失败率）。衡量工程能力的客观标尺。

**Pyramid of Engineering Influence（工程影响力金字塔）**:
从下到上：个人 → 团队 → 跨团队 → 公司。P7+ 必须达到"跨团队"或更高。技术能力不是唯一维度，影响力是 P7 跃迁的关键。

## 总结

**资深前端架构师 = 6 项能力的乘积**:
技术深度 × 技术广度 × 工程能力 × 业务理解 × 推动能力 × 写作表达 = 架构师能力。
不是任何一项特别突出，而是 6 项都不弱（至少 4 分/5 分）。

_Avoid_: "全栈工程师"（前端架构师不等于全栈，关键是"架构"两个字）
