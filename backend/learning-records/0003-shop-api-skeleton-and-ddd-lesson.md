# shop-api 骨架 + Lesson 0009 交付

用户在第 2 轮要求两件事：(2) 一个可运行的 shop-api 项目骨架；(3) 一节关于微服务 / DDD 的进阶课。

**交付**：
- shop-api/：37 个文件，可运行，覆盖全部 8 课模式演示
- Lesson 0009：模块化单体与 DDD 限界上下文

**关键设计决策**：
- shop-api 选用 @nestjs/bullmq 而非自定义 QueueService，与 OrderProcessor 的 @Processor 装饰器一致
- Lesson 0009 强调"模块化单体是默认正确选择"，避免用户过早被微服务过度推销
- 整个项目骨架的目录结构本身就是模块化单体的演示

**Implications**：
- 用户后续学习中，每个 Lesson 的自检练习都可以直接落到 shop-api 的具体文件上做修改
- 用户若遇到"这个边界该不该拆"的真实问题，Lesson 0009 提供决策框架
- shop-api 的 seed 数据故意给了 admin / user 两个账号，便于测试 RBAC