# NestJS Resources

## Knowledge

### 一手来源（必读）

- [NestJS Official Documentation — docs.nestjs.com](https://docs.nestjs.com)
  官方文档。**第一手来源**，每章都从概念 → API → 示例。课程中所有 API 用法都应在此处确认。Use for: 任何 NestJS 概念的最终参考。

- [NestJS GitHub Repository — github.com/nestjs/nest](https://github.com/nestjs/nest)
  源码仓库。Use for: 看不懂文档时直接看源码实现；追踪 issue 里的最佳实践讨论。

- [NestJS Sample Projects — github.com/nestjs/nest/tree/master/sample](https://github.com/nestjs/nest/tree/master/sample)
  官方提供的 30+ 范例项目，覆盖 REST、GraphQL、gRPC Microservices、WebSocket、TypeORM、Mongoose 等。Use for: 参考结构、做项目时复制起点。

### 推荐书籍

- [_NestJS in Action_ — Jay Bell (Manning, 2024)](https://www.manning.com/books/nestjs-in-action)
  Maning 出版的 NestJS 专著。讲解模块系统、DI、微服务、测试。Use for: 系统性阅读，特别是测试和企业级实践。

- [_Practical Nest.js_ — Midas Touch Publications](https://www.amazon.com/Practical-Nest-js-Developers-Backend-Applications-ebook/dp/B0BHPQ8P7X)
  偏实战，覆盖控制器、ORM、认证、GraphQL。

### 推荐视频 / 系列

- [Academind — NestJS Complete Course (YouTube)](https://www.youtube.com/results?search_query=academind+nestjs)
  Maximilian Schwarzmüller 讲解，体系完整、入门友好。Use for: 第一遍系统看，配合官方文档。

- [Codewithmosh — NestJS Course](https://codewithmosh.com/p/the-complete-nestjs-course)
  Mosh Hamedani 的付费课程，质量高、节奏紧凑。Use for: 视频化学习的备选。

### 数据库 / ORM

- [TypeORM — typeorm.io](https://typeorm.io)
  NestJS “默认搭配” 的 ORM，文档完善。Use for: 关系型数据库迁移、Repository 模式。
- [Prisma — prisma.io](https://www.prisma.io)
  Schema-first、TypeScript 友好、迁移工具强。Use for: 新项目评估、与 TypeORM 对比。
- [MikroORM — mikro-orm.io](https://mikro-orm.io)
  Unit-of-Work 模式、TypeScript-first。Use for: 复杂领域建模、聚合根场景。

### 认证 / 授权

- [Passport.js — passportjs.org](https://www.passportjs.org)
  NestJS 通过 `@nestjs/passport` 集成。Use for: 理解 Strategy 模式，写自定义策略。
- [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
  认证安全最佳实践。Use for: 写认证逻辑前的安全检查清单。

### 企业级实践

- [BullMQ — bullmq.io](https://docs.bullmq.io)
  Redis 上的任务队列，NestJS 推荐方案。Use for: 异步任务、定时任务、重试 / 死信。
- [@nestjs/microservices 文档](https://docs.nestjs.com/microservices/basics)
  官方微服务章节。Use for: TCP / Redis / NATS / Kafka 传输。
- [@nestjs/swagger / OpenAPI](https://docs.nestjs.com/openapi/introduction)
  API 文档自动生成。Use for: 给前端 / 第三方提供契约。
- [Prometheus + Grafana 监控方案](https://prometheus.io/docs/visualization/grafana/)
  Use for: 指标采集与可视化。

## Wisdom（社区）

- [NestJS Discord — discord.gg/nestjs](https://discord.gg/G7Qhenhy)
  官方 Discord，有 maintainer 在线。Use for: 卡住时求助、跟踪 RFC 讨论。
- [r/node — reddit.com/r/node](https://www.reddit.com/r/node/)
  NestJS 话题出现频繁。Use for: 看生产环境讨论、最佳实践辩论。
- [NestJS 中文社区（CNode / 掘金）](https://juejin.cn/tag/NestJS)
  中文实践文章。Use for: 看国内团队踩坑经验。
- [GitHub Discussions — nestjs/nest](https://github.com/nestjs/nest/discussions)
  RFC、设计讨论。Use for: 理解框架演进方向。

## Gaps（已知信息缺口）
- 国内大厂（阿里 / 字节）NestJS 落地的深度实践 —— 主要在企业内网，公开案例少。需在课程中保持谨慎，不假设特定云厂商。
- 中文 NestJS 进阶书稀缺 —— 主流资源是英文的。课程内容用中文写，但术语保留英文。
