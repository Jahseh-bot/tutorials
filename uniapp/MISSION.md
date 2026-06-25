# Mission: uniapp 跨端开发

## Why
技能栈扩展：掌握"一套代码、多端发布"的工程范式,理解跨端框架为前端开发者填平了哪些鸿沟、又留下了哪些陷阱。目标是从 Vue3 工程师变成 uniapp 工程师——能独立判断在什么场景下选 uniapp、能在多端项目里定位问题、能在生态里挑出合适的库。

## Success looks like
- 能在不查文档的情况下,口头讲清 uniapp 编译器的工作链路(Vue SFC → 各端产物)
- 看到一段 uniapp 代码,能立刻指出"这行在小程序/H5/App 端分别会怎么跑、有没有兼容性问题"
- 面对一个新项目,能 5 分钟内选定工程脚手架、UI 库、网络层、状态管理方案
- 遇到跨端 bug 时,知道该查 `manifest.json` / `pages.json` / 条件编译 / 原生层 哪一层
- 能跟同事讲清"为什么 uniapp 的 `view` 不直接用 `div`","为什么 H5 上有些 API 没有"

## Constraints
- 节奏: 1-2 周速成,密集课程,偏实战
- 背景: Vue3 熟练,工程化熟练——不再花时间讲 Vue/组合式 API/打包基础
- 范围: **全部端都要**——微信小程序 / H5 / App (iOS+Android),但小程序会是重点
- 不依赖 HBuilderX(尽量走 CLI + Vite + VSCode,贴合学员习惯)
- 不讲 uniCloud / uni-id / uniPay 等 BaaS 部分(脱离跨端主题)

## Out of scope
- Vue 基础语法、组合式 API 入门
- 小程序原生开发(微信/支付宝各自的 WXML/WXSS)
- iOS/Android 原生开发(Java/Swift/Objective-C)
- uniCloud / uniPay / uni-id 等后端服务
- Taro / React Native / Flutter 等其他跨端方案的深度对比(仅在选型时一笔带过)
- H5 端 SEO/服务端渲染的深度方案(SSG/Next 范畴)
