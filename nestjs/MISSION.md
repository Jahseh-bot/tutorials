# Mission: NestJS 后端工程师（生产级）

## Why
工作项目即将（已）使用 NestJS，目标是能够独立设计与交付**生产可运行**的 NestJS 后端服务 —— 包括数据库建模、认证授权、企业级工程实践（测试、部署、监控、消息队列等），从“能写 demo”跨越到“能上生产”。完成后能在团队中承担 NestJS 后端的主程或核心贡献角色。

## Success looks like
- 能独立设计模块边界、Provider 关系与作用域，正确使用 DI 而不踩坑（循环依赖、多例等）
- 能从零搭建带 TypeORM / Prisma 的 NestJS 项目，包含迁移、事务、Repository 模式
- 能实现生产级认证：JWT + Refresh Token、RBAC / ABAC、Passport 策略、自定义 Guard
- 掌握企业级实践中的至少三项：Redis 缓存、消息队列（Bull/BullMQ）、WebSocket / Microservices、Swagger / OpenAPI、E2E 测试、Prometheus 监控、Docker / K8s 部署
- 能在代码评审中解释“为什么这样写” —— 不只是会用 API，而是理解 NestJS 内部机制（IoC 容器、请求管道、拦截器 / 过滤器 / 守卫的执行顺序）

## Constraints
- 节奏：**周末集中 3-5 小时**，适合做深度专题
- 当前水平：**了解 NestJS 基础**（看过文档、做过小 demo）
- 不需要从零教 Node.js / TypeScript / HTTP 基础
- 公司数据库 / 部署环境尚未确定 —— 课程需覆盖主流选项与对比，让用户在选型时能做出判断
- 语言：用户用中文交流，文档和代码注释可以用英文

## Out of scope
- 纯前端（React / Vue 等）
- 基础 Node.js 运行时、TypeScript 语法（默认掌握）
- 其它后端框架（Spring / Django / FastAPI）的深度对比（只做高层选型）
- 运维基础设施深度（Linux 内核、网络等）—— 部署章节只覆盖 NestJS 相关
