# shop-api

教学配套项目骨架。覆盖 8 节课的所有模式演示，是每节自检练习的起点。

## 启动

```bash
# 1. 复制环境变量模板
cp .env.example .env

# 2. 起 Postgres + Redis
docker-compose up -d postgres redis

# 3. 安装依赖
npm install

# 4. 数据库初始化
npx prisma migrate dev --name init
npx prisma db seed

# 5. 启动开发服务
npm run start:dev
```

访问：
- API: http://localhost:3000
- API 文档: http://localhost:3000/docs
- 健康检查: http://localhost:3000/health/live
- 指标: http://localhost:3000/metrics

## 文件 → 课程对应表

| 课程 | 对应文件 |
|---|---|
| 0002 NestJS | `src/{auth,user,product,order}/*.module.ts` 四层结构 |
| 0003 Prisma | `prisma/schema.prisma` + `src/prisma/prisma.service.ts` + `src/order/order.service.ts` 事务 |
| 0004 API | `src/common/filters/global-exception.filter.ts` + `src/common/dto/pagination.dto.ts` |
| 0005 安全 | `src/auth/*` + `src/common/guards/*` + `src/common/decorators/roles.decorator.ts` |
| 0006 可观测性 | `src/common/middlewares/request-context.middleware.ts` + `src/health/*` + `/metrics` |
| 0007 缓存/队列 | `src/product/product.service.ts` (cache aside) + `src/order/processors/order.processor.ts` (BullMQ) |
| 0008 生产交付 | `Dockerfile` + `docker-compose.yml` + `.github/workflows/ci.yml` + `src/main.ts` 优雅停机 |

## 演示账号

启动后 seed 会创建：
- `admin@shop.dev` / `admin123`（管理员角色）
- `user@shop.dev` / `user123`（普通用户）

## 目录结构

```
shop-api/
├── prisma/                Schema + 种子数据
├── src/
│   ├── common/            通用：配置、过滤器、中间件、守卫、装饰器、DTO
│   ├── prisma/            Prisma 服务单例
│   ├── health/            健康检查
│   ├── auth/              登录、token 颁发
│   ├── user/              用户管理
│   ├── product/           商品（含缓存示例）
│   └── order/             订单（含事务 + 队列示例）
├── Dockerfile             多阶段构建
├── docker-compose.yml     本地起 Postgres + Redis
└── .github/workflows/     CI
```

## 不在范围内

- 测试（每节课练习时再补，避免骨架膨胀）
- 微服务拆分（Lesson 0009 讲解）
- 部署 manifest（生产部署由 Lesson 0008 引出，骨架只覆盖容器化）