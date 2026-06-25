# NestJS Glossary

NestJS 核心术语的精确定义。所有课程、解释、练习都应使用此处的词汇。术语按“掌握后再加入”的原则维护。

## 框架核心

**Module**:
用 `@Module()` 装饰的类，是 NestJS 组织的最小单元。Module 把 controllers、providers、imports / exports 组织起来形成功能边界。
_Avoid_: 命名空间、包

**Provider**:
可以被 IoC 容器注入的“服务” —— Service、Repository、Factory、Helper 都可以是 Provider。通过 `@Injectable()` 装饰。
_Avoid_: Service（范围过窄）、Bean

**Controller**:
用 `@Controller()` 装饰的类，负责接收 HTTP / RPC 请求并返回响应。**只做请求 / 响应映射，业务逻辑放 Service**。
_Avoid_: Route handler

**Dependency Injection (DI)**:
由 NestJS IoC 容器在实例化时自动注入 Provider 依赖。构造器参数即声明依赖，无需手动 new。
_Avoid_: 反转控制（IoC）太宽泛，本工作区统一用 DI

**Decorator**:
以 `@` 开头的函数，用于给类 / 方法 / 参数附加元数据。NestJS 大量依赖装饰器声明路由、模块、参数注入。
_Avoid_: 注解（Java 用语）

**Pipe**:
在 Controller 方法**参数**进入业务逻辑前进行转换或验证的机制。如 `ValidationPipe` 把字符串转 DTO 并校验。
_Avoid_: 中间件（中间件作用于 Request 层级，Pipe 作用于参数）

**Guard**:
在请求**进入业务逻辑前**做权限判断。返回 `true` / `false` / 抛异常。
_Avoid_: 中间件（Guard 可以访问 DI 容器，中间件不可以）

**Interceptor**:
在方法执行**前后**插入 AOP 风格逻辑。可用于：日志、缓存、响应映射、异常映射、超时。
_Avoid_: Middleware / AOP（太宽泛）

**Filter**:
捕获**异常**并转换为标准响应。如 `HttpExceptionFilter` 把内部异常转为 HTTP 状态码 + JSON。
_Avoid_: error handler（前端用词）

**Middleware**:
Express 风格的中间件，在请求**进入路由前**执行。无 DI 容器访问。
_Avoid_: Guard / Interceptor

**Request Lifecycle**:
一个 HTTP 请求在 NestJS 中经过的固定顺序：Middleware → Guards → Interceptors (pre) → Pipes → Controller → Service → Interceptors (post) → Filters (异常时)。
_Avoid_: 调用栈（这是 NestJS 抽象层）

## 进阶概念

**Dynamic Module**:
用 `forRoot()` / `forFeature()` 模式返回的模块，可在运行时接收配置。NestJS 第三方模块（TypeORM、ConfigModule）的主流写法。

**Custom Provider**:
非类的 Provider。包括：`useValue`（常量）、`useFactory`（工厂函数）、`useClass`（动态类）、`useExisting`（别名）。用于注入 mock、配置对象、抽象 token。

**Scope**:
Provider 的生命周期范围。默认 `DEFAULT`（单例），可设 `REQUEST`（每次请求新建）、`TRANSIENT`（每次注入新建）。

**Circular Dependency**:
两个 Provider 互相依赖。NestJS 只支持**构造器注入**层面的循环，需用 `forwardRef()` 包裹。

**Circular dependency in modules**:
模块互相 import。需要至少一个用 `forwardRef` 来打破。

**Metadata Reflection**:
NestJS 通过 TypeScript 的 `emitDecoratorMetadata` 拿到参数类型，从而实现参数注入。这是为什么装饰器能工作的底层原因。

**IoC Container**:
NestJS 内部管理 Provider 实例的容器。默认单例（`DEFAULT` scope），存在 `Reflector`、依赖图等元数据。
_Avoid_: Spring 容器（虽然类似，但不要混用术语）

## 数据层

**Repository Pattern**:
把数据访问封装在 Repository 类中，对外暴露面向业务的方法（`findActiveUsers()`）而不是裸 `find()`。

**Active Record vs Data Mapper**:
TypeORM 的两种模式。Active Record 在 Model 类上加静态方法，Data Mapper 通过 Repository 访问。**生产项目推荐 Data Mapper**。

**Migration**:
数据库 schema 的版本化变更。TypeORM / Prisma 都提供 CLI 生成与应用迁移。

**Unit of Work**:
把多个数据修改放在一个事务里，要么全成功要么全回滚。MikroORM 默认采用，TypeORM 需手动 `QueryRunner` + `transaction`。

## 认证 / 授权

**Authentication (Authn)**:
验证“你是谁” —— 登录、token 校验。

**Authorization (Authz)**:
验证“你能干什么” —— 角色、权限、资源所有权。

**RBAC (Role-Based Access Control)**:
按角色授权。`Admin` / `Editor` / `Viewer` 看到不同资源。

**ABAC (Attribute-Based Access Control)**:
按属性（资源、用户、时间、环境）授权。比 RBAC 灵活，复杂度高。

**JWT (JSON Web Token)**:
无状态令牌，由 header / payload / signature 三部分组成。生产中**必须配 Refresh Token** 与短 Access Token 过期时间。

**Refresh Token**:
长生命周期令牌，仅用于换新的 Access Token。**必须**安全存储（httpOnly cookie 或服务端 session）。

**Passport Strategy**:
Passport.js 抽象的“验证策略” —— local、jwt、oauth2 都被实现为 Strategy。NestJS 的 `@nestjs/passport` 把它集成进 DI。
