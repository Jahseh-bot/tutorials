# NestJS 生产工程师课程路线图

> 总目标：能从零设计并交付生产可运行的 NestJS 后端服务。
> 当前起点：了解 NestJS 基础，能写 demo。
> 节奏：周末集中 3-5 小时，每课 = 30-60 分钟阅读 + 30-60 分钟动手。

## 课程结构

共 6 个阶段，18 课（0001 已生成，0002-0018 在本批次生成）。

### Phase 1 · 核心框架深入（4 课）
- **0001** · 依赖注入深入（IoC / Custom Provider / Scope / 循环依赖）  ✓
- **0002** · 请求生命周期：Middleware → Guard → Interceptor → Pipe → Controller
- **0003** · Pipe 与 DTO 校验（class-validator、ValidationPipe、Transformation）
- **0004** · Interceptor 与 Exception Filter（日志、响应映射、异常标准化）

### Phase 2 · 架构（2 课）
- **0005** · 配置与环境变量（@nestjs/config、Joi/Zod 校验、secrets、多环境）
- **0006** · 模块架构与 Dynamic Module（Feature Module、Shared Module、forRoot/forFeature）

### Phase 3 · 数据层（3 课）
- **0007** · TypeORM 深入（Entity、Relation、Eager/Lazy Loading、Repository 模式）
- **0008** · 迁移、事务与并发（Migration、QueryRunner、Unit of Work、Optimistic Locking）
- **0009** · Prisma 与 TypeORM 对比（Schema-first、迁移工具链、生产实践）

### Phase 4 · 认证与授权（3 课）
- **0010** · JWT 生产模式（Access + Refresh 轮换、Passport、@nestjs/jwt、安全存储）
- **0011** · 授权（RBAC、@CASL、ABAC 模式、Reflector 进阶）
- **0012** · OAuth2 与第三方登录（Authorization Code Flow、State、PKCE、Social）

### Phase 5 · 企业级组件（3 课）
- **0013** · 缓存（Redis、@nestjs/cache-manager、Cache Interceptor、失效策略）
- **0014** · 消息队列（BullMQ、Producer/Consumer、Retry/DLQ、Scheduler）
- **0015** · 微服务（TCP/Redis/NATS/gRPC、Message Pattern、Hybrid App）

### Phase 6 · 质量与运维（3 课）
- **0016** · API 文档（Swagger/OpenAPI、Decorator、Versioning、契约测试）
- **0017** · 测试（Unit、Integration、E2E、Testcontainers、Mocking）
- **0018** · 可观测性 + 部署（日志聚合、Prometheus、Health Check、Docker、Graceful Shutdown）

## 学完后的能力检查清单

每阶段结束时回头自检，能做到就打勾，做不到就回去重读对应课。

- [ ] 能说出 NestJS IoC 容器启动时做了什么，DI 与 Provider 关系的边界
- [ ] 能在白板画出请求生命周期，并解释为什么某个逻辑要放 Guard 而非 Interceptor
- [ ] 能用 class-validator 写出生产级 DTO，包括嵌套、分组、自定义校验
- [ ] 能独立设计 Feature Module 边界，识别何时该拆 Shared Module、何时该 Dynamic Module
- [ ] 能在 TypeORM / Prisma 中任选一个搭起从 Entity → Migration → Repository → Service 的链路
- [ ] 能解释事务、隔离级别、乐观锁 vs 悲观锁的取舍
- [ ] 能实现 Access + Refresh 双 token 的 JWT 体系，包含轮换、撤销与安全存储
- [ ] 能用 @CASL 实现基于属性的细粒度授权
- [ ] 能接入 OAuth2 第三方登录并安全处理 state、PKCE
- [ ] 能用 Redis 实现装饰器式缓存，并能解释缓存击穿 / 雪崩 / 一致性
- [ ] 能用 BullMQ 实现异步任务，理解 retry / DLQ / delayed job / repeatable job 的区别
- [ ] 能搭起 NestJS Microservices，并解释 Message Pattern 与事件溯源的区别
- [ ] 能用 Swagger 自动生成 API 文档，能用版本管理 API
- [ ] 能写单测、集测、E2E 测试，并用 Testcontainers 跑真实数据库
- [ ] 能用 Docker 多阶段构建 NestJS 镜像，能配置 graceful shutdown
- [ ] 能用 Prometheus + Grafana 监控关键指标，能写 Health Check

## 每周节奏建议

| 周末 | 课次 | 时长估算 |
|------|------|----------|
| W1   | 0001 → 0002 | 6-8h |
| W2   | 0003 → 0004 | 6-8h |
| W3   | 0005 → 0006 | 5-6h |
| W4   | 0007 → 0008 | 7-9h（数据层重）|
| W5   | 0009 → 0010 | 6-8h |
| W6   | 0011 → 0012 | 6-8h（认证重）|
| W7   | 0013 → 0014 | 6-7h |
| W8   | 0015 → 0016 | 5-6h |
| W9   | 0017        | 5-6h（测试重）|
| W10  | 0018        | 5-6h（部署重）|

约 10 个周末完成整个路线图。每个 Phase 结束做一次"能力检查清单"自检。
