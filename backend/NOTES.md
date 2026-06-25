# Working Notes

## 用户画像
- 前端：React + Vue + Nuxt 多框架经验（Angular-like 的 DI / 模块化概念应该很自然）
- 后端：写过 Node.js CRUD，懂 SQL 基础
- 目标：现有公司需要，**企业级**标准，时间节奏按公司产出
- 语言：坚持 Node.js + TypeScript，不换栈

## 教学策略
- 每节课只交付一个"具体可感知的胜利"（tangible win）
- 优先选企业主流方案：NestJS + Prisma + PostgreSQL + Redis + Docker
- 课程之间互相引用（HTML anchor），构建知识网络而非孤立知识点
- 引用真实生产场景作为案例（电商订单、用户权限、文件上传等），避免 hello world
- 每节课末尾引导用户提问 / 反馈，建立交互反馈环

## 风格偏好
- 用户用中文沟通 → 默认中文授课，技术专有名词保留英文
- 用户对学习深度尚无明确信号，先按"中级深度"设计

## 教学交付记录
- 2026-06-25：用户首次提问"成为企业级全栈需要学什么"。通过 AskUserQuestion 锁定 4 项关键信息（前端栈 / 动机 / 后端基础 / 语言偏好）。
- 2026-06-25：用户在 Lesson 0001 完成后要求"一次性生成完"，一次性产出 0001–0008 共 8 节课 + 术语表 + index 入口。
- 2026-06-25：用户要求 (2) shop-api 完整项目骨架 + (3) 进阶课 0009 DDD。
  - shop-api 包含：完整可运行的 NestJS 项目，37 个源文件，覆盖所有 8 节课的模式演示
  - Lesson 0009：模块化单体与 DDD 限界上下文，作为可选的架构进阶内容

## shop-api 骨架文件清单
- 配置层：package.json / tsconfig.json / nest-cli.json / .env.example / .gitignore / .dockerignore
- 部署层：Dockerfile（多阶段）/ docker-compose.yml（Postgres + Redis）/ .github/workflows/ci.yml
- 数据层：prisma/schema.prisma / prisma/seed.ts
- 入口：src/main.ts / src/app.module.ts
- 通用：config（zod 校验）/ filters（统一错误格式）/ middlewares（traceId）/ guards（JWT + Roles）/ decorators（Roles / CurrentUser）/ dto（Pagination）/ cache（Cache Aside）/ metrics（Prometheus）/ interceptors（自动埋点）
- 业务模块：auth（JWT 双 token）/ user（基础 CRUD）/ product（带缓存演示）/ order（带事务 + BullMQ 演示）

## 后续工作建议
- 等用户实际动手做 Lesson 自检练习后，根据他在某一层的真实薄弱点加餐
- 当用户公司项目能复用课程框架（shop-api 演变为真实业务）时，转向"项目实战"模式
- 进阶选修：GraphQL / WebSocket / SSE / 事件溯源 / CQRS
- 团队类话题：Code Review 标准、技术债管理、向后兼容演进策略