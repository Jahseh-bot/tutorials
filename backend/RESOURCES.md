# 全栈工程师（Node.js 后端）Resources

## Knowledge

### 方法论与全局标准
- [Node.js Best Practices (goldbergyoni/nodebestpractices)](https://github.com/goldbergyoni/nodebestpractices)
  10万+ star 的企业级 Node.js 实践清单。每条都标注成熟度。**使用场景**：Code Review 标准、生产 checklist、设计决策依据。Lesson 0006、0008 引用。
- [12 Factor App](https://12factor.net)
  后端服务方法论经典。**使用场景**：配置、日志、构建发布、进程模型。Lesson 0008 引用。

### 框架与运行时
- [NestJS 官方文档](https://docs.nestjs.com)
  唯一权威 NestJS 资料。**使用场景**：框架语法查询、模块设计参考。Lesson 0002 主要参考。
- [@nestjs/swagger 文档](https://docs.nestjs.com/openapi/introduction)
  OpenAPI 自动生成。Lesson 0004 引用。
- [Node.js 官方文档](https://nodejs.org/en/docs)
  事件循环、Stream、Child Process 等核心机制查询。

### 数据层
- [Prisma 官方文档](https://www.prisma.io/docs)
  TypeScript-first ORM 的标杆。**使用场景**：Schema 定义、migration、关联查询、事务。Lesson 0003 主要参考。
- [PostgreSQL 官方文档](https://www.postgresql.org/docs)
  当选型 PostgreSQL 时必备。
- [EXPLAIN 使用指南](https://www.postgresql.org/docs/current/using-explain.html)
  Lesson 0003 索引优化引用。

### API 设计
- [Microsoft REST API Design Best Practices](https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design)
  REST 设计的事实标准之一。Lesson 0004 主要参考。
- [RFC 7807 - Problem Details for HTTP APIs](https://datatracker.ietf.org/doc/html/rfc7807)
  错误响应规范。Lesson 0004 主要参考。
- [OpenAPI Specification](https://swagger.io/specification/)
  Lesson 0004 引用。

### 安全
- [OWASP Node.js Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Nodejs_Security_Cheat_Sheet.html)
  Lesson 0005 主要参考。
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
  Web 应用安全十大威胁。每位工程师每年至少读一遍。
- [RFC 7519 - JSON Web Token](https://datatracker.ietf.org/doc/html/rfc7519)
  JWT 规范。Lesson 0005 引用。
- [helmet 文档](https://helmetjs.github.io/)
  安全响应头一键添加。Lesson 0005 引用。

### 可观测性
- [prom-client (Prometheus 客户端)](https://github.com/siimon/prom-client)
  Lesson 0006 引用。
- [pino 文档](https://getpino.io/)
  Node.js 最快的 JSON logger。Lesson 0006 引用。
- [Google SRE Book - Monitoring Distributed Systems](https://sre.google/sre-book/monitoring-distributed-systems/)
  可观测性理论锚点。

### 缓存与队列
- [BullMQ 官方文档](https://docs.bullmq.io)
  Lesson 0007 主要参考。
- [Redis Patterns](https://redis.io/docs/latest/develop/use/patterns/)
  缓存模式权威指南。Lesson 0007 引用。

### 部署与运维
- [Docker Dockerfile 最佳实践](https://docs.docker.com/develop/develop-images/dockerfile_best-practices/)
  Lesson 0008 主要参考。
- [Kubernetes Pod Lifecycle](https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/)
  理解 Pod 生命周期、探针机制。

### 深度理论
- [Designing Data-Intensive Applications (Martin Kleppmann)](https://dataintensive.net)
  数据系统领域的"圣经"。**使用场景**：理解事务、索引、副本、一致性的本质。Lesson 0003、0007 引用。

### 架构与领域驱动设计（Lesson 0009）
- [Eric Evans - Domain-Driven Design (蓝皮书)](https://www.domainlanguage.com/ddd/)
  DDD 奠基之作。重点读 Part II（战略设计）和 Part III（战术设计）的聚合根、限界上下文。
- [Vaughn Vernon - Implementing Domain-Driven Design](https://vaughnvernon.co/?page_id=168)
  更现代的实操版。Code 示例丰富。
- [Simon Brown - Modular Monoliths](https://simonbrown.jeanphilippe-ancel.com/books/Software-Architecture-for-Developers/)
  模块化单体模式的方法论。C4 模型作者写就。
- [Sam Newman - Building Microservices](https://samnewman.io/books/building_microservices_2nd_edition/)
  微服务的标准参考。第 1 章的"什么时候应该用微服务"值得反复读。

## Wisdom (Communities)

- [r/node](https://reddit.com/r/node)
  Node.js 主流英文社区。**使用场景**：架构讨论、库选型争议、生产踩坑经验。
- [NestJS Discord](https://discord.gg/nestjs)
  NestJS 官方社区，核心维护者在线。**使用场景**：框架问题、设计模式求助。
- [Prisma Discord](https://discord.gg/prisma)
  Prisma 官方社区。**使用场景**：schema 设计、迁移、性能调优。
- [DDD/CQRS/ES 中文社区](https://github.com/ddd-by-examples)
  GitHub 上 DDD-by-examples 仓库，含完整 Node.js/TypeScript DDD 示例代码
- 国内：Node.js 生态关注「Node Weekly」「字节前端 / 淘系前端」技术公众号，常有 NestJS / 企业级 Node.js 实战文章

## Gaps

- 缺乏一个**企业级 Node.js 项目骨架模板**作为学习起点（已补：`shop-api/`）
- 中文圈对 NestJS 的"为什么这样设计"讲解较少，多数停留在 API 翻译层面，需要补充英文资料
- 可观测性的 Grafana 仪表盘模板、Prometheus alert 规则这类"开箱即用"资源较少

## Gaps

- 缺乏一个**企业级 Node.js 项目骨架模板**作为学习起点（建议用户在 Lesson 0002 之后搭一个 shop-api 项目贯穿全程）
- 中文圈对 NestJS 的"为什么这样设计"讲解较少，多数停留在 API 翻译层面，需要补充英文资料
- 可观测性的 Grafana 仪表盘模板、Prometheus alert 规则这类"开箱即用"资源较少