# 课程体系设计决策

User 在第一节课确认了基础与目标后，要求"一次性生成完"完整课程。这是个一站式请求。

## 设计取舍

**18 课、6 个 Phase** —— 既覆盖用户选定的四个方向（核心 / 数据库 / 认证 / 企业级），又加了"质量与运维"作为第 6 Phase（生产级必备），不增加课程总数。

**每课定位**：周末 3-5 小时集中学习场景下，每课 = 30-60 分钟阅读 + 30-60 分钟动手。这是个 sweet spot —— 比 5 分钟扫盲能讲透机制，比整本手册可完成。

**课之间的依赖关系是软性的**：用户可以跳读，但建议按 Phase 顺序。每个 Phase 内部前课是后课的前置（如 0001 DI → 0002 Lifecycle → 0003 Pipes）。

## 课程设计原则

1. **"为什么这样设计"优先于"API 怎么用"**：每课强调内部机制（IoC 容器、@Injectable metadata、query runner、auth rotation）而非 API 罗列。
2. **每课配 3 道测验 + 2-3 个动手练习**：动手练习全部以"改你现有项目"为底，避免另起 demo。
3. **避免前置知识重复**：默认用户了解 TypeScript、Node.js、HTTP，不讲这些基础。
4. **配 4 份 reference cheatsheet + 1 份总览**：cheatsheet 跨课可查，总览 [[CURRICULUM.md]] 列出每周末节奏。

## 风格选择

- 中文教学，代码与英文术语保留原文
- 测验答案精炼到 1-2 词，符合 [[LEARNING-RECORD-FORMAT]] 中"每题同样长度"的建议
- HTML 用 Tufte 风格、单一断点留白

## 已知限制

- 课程内容基于 NestJS 当前主流版本（v10）的稳定 API。Node 20+、TypeScript 5+ 默认。
- 部分第三方库版本号未硬编码，建议在生产时用 `npm outdated` 检查。
- 没覆盖到的偏门主题：WebSocket、gRPC 深入、Serverless 部署。这些按需补充。
