# Mission 锁定与基线评估

User 锁定的学习目标：从“会用 NestJS 写 demo”跨越到“能交付生产可运行后端服务”，重点方向为**核心框架、数据库/ORM、认证/授权、企业级工程实践**。节奏为周末 3-5 小时集中学习。已记录到 [[MISSION.md]]。

基线水平（用户自报 + 我推断）：了解 NestJS Module / Controller / Provider 基础，能用 `@Injectable` 写 Service、用 `@Controller` 写路由；可能尚未系统学过 Custom Provider、Scope、循环依赖处理、Dynamic Module、IoC 容器原理、Request Lifecycle。TypeORM / Prisma 都有耳闻但未深入。Auth 可能是 `passport-jwt` 照着文档抄过。

**Implications**:
- 第一阶段（课程 0001-0005 区间）应围绕“核心框架深化”——DI、Lifecycle、Pipe/Guard/Interceptor、Dynamic Module、配置/异常 —— 把底层机制吃透。
- 后续再进入数据层（TypeORM 深度 + Prisma 对比）、认证（JWT + RBAC）、企业级（缓存、队列、监控、测试、部署）。
- 课程粒度应是“深度专题”，每课 30-60 分钟阅读 + 30-60 分钟动手，符合周末节奏。
- 跳过 Node.js / TypeScript / HTTP 基础，节省时间。
