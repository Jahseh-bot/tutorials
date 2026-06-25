# 前端架构师 - 资源库

## Knowledge（高信噪比学习资源）

### 必读书籍（地基类）

- [《A Philosophy of Software Design》中文译本《软件设计的哲学》](https://book.douban.com/subject/30218022/)
  John Ousterhout（斯坦福教授/Tcl/Tk 作者）关于"复杂度的本质"与"深模块设计"的经典。Use for: 第 1 课 "复杂度治理"的核心思想来源，也是面试高频题源头。

- [《Software Engineering at Google》中文译本《谷歌软件工程》](https://book.douban.com/subject/35470065/)
  Google 内部工程实践集大成。Use for: 了解大厂工程化全貌（Code Review、测试、CI/CD、依赖管理、版本控制），强烈推荐至少读"项目规模扩大后的工程化"部分。

- [《Clean Architecture》中文译本《整洁架构之道》](https://book.douban.com/subject/30333919/)
  Bob 大叔的架构思想集。Use for: 架构分层、依赖倒置、组件设计原则。与前端场景结合要批判性阅读（前端不是后端，落地方式不同）。

- [《Building Micro-Frontends》中文译本《构建微前端》](https://book.douban.com/subject/35465334/)
  Luca Mezzalira（AWS 首席架构师）系统讲微前端。Use for: 微前端决策与落地，是 P7 架构师面试必问话题。

### 持续追踪的"思维源"

- [Martin Fowler 官网](https://martinfowler.com/)
  架构师必读网站。Use for: 微服务、领域驱动设计、重构、架构决策记录（ADR）。英文为主但思想密度极高，建议每周读 1-2 篇。

- [John Ousterhout 公开课：A Philosophy of Software Design](https://web.stanford.edu/~ouster/cs190-winter20/lectures.html)
  斯坦福 CS190 公开课，与书配套。Use for: 比看书更直观，但每节 1 小时时间成本高，可选听。

- [字节前端 - BYTED FDU 知乎专栏](https://www.zhihu.com/column/bytedance-fe)
  字节前端架构团队技术输出。Use for: 大厂前端架构实战，特别是微前端、构建、性能优化专题。

- [美团技术团队](https://tech.meituan.com/)
  美团技术博客。Use for: 工程化、稳定性、监控、大前端架构相关实战文章，质量稳定。

- [腾讯 AlloyTeam 博客](http://www.alloyteam.com/)
  腾讯前端老牌团队博客。Use for: 性能优化、移动端、跨端的深度文章。

- [阿里云前端团队 - D2 大会](https://github.com/d2forum/d2forum.github.io)
  D2 是国内前端工程化最有影响力的大会之一。Use for: 看大厂前端最新的工程化趋势和实战方案。

### 关键参考文章（按议题分）

- [《前端架构师的成长之路》- 字节跳动技术博客](https://juejin.cn/post/6844904137990602759)
  字节对前端架构师能力模型的文章。Use for: 建立整体能力图谱认知。

- [《微前端在美团点评的实践》](https://tech.meituan.com/2020/02/27/meituan-micro-frontends-practice.html)
  美团微前端落地实战。Use for: 微前端真实场景的 trade-off 案例。

- [《如何推动前端团队的基础设施建设》- 黄子毅](https://zhuanlan.zhihu.com/p/...)
  小公司基建推动的经验。Use for: 跟你的"白手起家"场景最匹配的内容。

- [《Designing very large (JavaScript) applications》- Malte Ubl](https://www.youtube.com/watch?v=...)
  Vercel CTO 讲大型 JS 应用设计。Use for: 跳出"小项目"思维，看真正工业级应用如何组织。

- [《Patterns.dev》- Lydia Hallie / Addy Osmani](https://www.patterns.dev/)
  现代前端模式（rendering patterns, data flow patterns）。Use for: 当你想搞清楚 SSR/SSG/ISR/RSC 的本质时。

- [《The Twelve-Factor App》](https://12factor.net/)
  后端的应用十二要素。Use for: 了解工程化基线原则，前端 SaaS 化也适用。

### 邮件/资讯订阅（碎片时间输入）

- [Frontend Focus](https://frontendfoc.us/)
  英文周刊，全球前端技术动态。Use for: 保持视野，每周 5 分钟扫一遍。

- [JavaScript Weekly](https://javascriptweekly.com/)
  JavaScript 生态最权威周刊。Use for: 新工具/库/范式的发现。

- [前端早茶](https://github.com/ascoders/weekly)
  国内前端高质量周报。Use for: 中文圈精选内容聚合。

## Wisdom（社区 - 真实交互）

- [掘金 - 前端架构标签](https://juejin.cn/tag/%E5%89%8D%E7%AB%AF%E6%9E%B6%E6%9E%84)
  中文前端技术分享社区。Use for: 看一线工程师的实战方案，写文章建立技术品牌。

- [思否 SegmentFault](https://segmentfault.com/)
  中文技术问答社区。Use for: 提问 / 看"踩坑"类问题。

- [GitHub Topics: frontend-architecture](https://github.com/topics/frontend-architecture)
  开源项目参考。Use for: 看真实项目的架构设计（vite、nuxt、next 都是学习样本）。

- [r/Frontend](https://www.reddit.com/r/frontend/) / [r/reactjs](https://www.reddit.com/r/reactjs/)
  英文社区。Use for: 跟国际同行对齐认知，看海外技术趋势。

- [InfoQ - 前端频道](https://www.infoq.cn/topic/frontend)
  国内技术媒体。Use for: 大厂架构师访谈 / 案例报道。

## Gaps（待补齐的资源）

- ❓ **小公司前端基建从 0 到 1 的完整 case study**——大部分文章都默认读者在大厂有现成基建，纯"白手起家"内容偏少。如发现好的，请补充。
- ❓ **架构师面试题库与参考答案**——市面上鱼龙混杂，缺少权威题库。需在 P7 面试准备阶段专门搜集。
- ❓ **TypeScript 高级类型在大型项目中的最佳实践**——会单独作为一个学习子方向，需要补充专门资源。
- ❓ **设计系统 / 组件库的工业级案例**——Ant Design、Material UI 源码是必看的，但缺少"为什么这样设计"的拆解。
