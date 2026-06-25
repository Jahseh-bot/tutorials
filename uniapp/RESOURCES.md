# uniapp 跨端开发 Resources

## Knowledge(权威文档与教程)

- [uniapp 官方文档](https://uniapp.dcloud.net.cn/)
  唯一权威来源,2026-03-10 更新。涵盖 API 手册、组件、跨端条件编译、manifest.json/pages.json 全部规范。**查任何 API 行为都先看这里**。Use for: 所有 uniapp 知识的主索引。
- [uni-app 跨端注意事项(官方)](https://uniapp.dcloud.net.cn/matter.html)
  专门讲跨端差异的官方章节。Use for: lesson 6-8(各端差异)的核心引用。
- [条件编译官方文档](https://uniapp.dcloud.net.cn/tutorial/platform.html)
  `#ifdef MP-WEIXIN / APP-PLUS / H5` 等预处理指令的完整列表。Use for: lesson 5(条件编译)。
- [uni-helper GitHub 组织](https://github.com/uni-helper)
  社区维护的高质量工具集——`vitesse-uni-app` 模板、`create-uni` CLI、`uni-use` 组合式工具集、`uni-network` 网络层、`vite-plugin-uni-pages` 文件路由。**是 CLI + Vite 路线的最佳实践源头**。Use for: lesson 3(scaffold)、lesson 9(网络层)、lesson 12(工程化)。
- [uni-helper/awesome-uni-app](https://github.com/uni-helper/awesome-uni-app)
  社区维护的资源列表,涵盖组件库、工具链、学习资料。Use for: 验证生态覆盖。
- [uni-ui 官方组件库](https://uniapp.dcloud.net.cn/component/uniui/uni-ui.html)
  DCloud 官方 UI 库,跨全端,符合 `uni_modules` / `easycom` 规范。Use for: lesson 10(UI 库选型)。
- [uni_modules 规范说明](https://uniapp.dcloud.net.cn/plugin/uni_modules.html)
  第三方模块的发布与使用规范,生态的核心契约。Use for: lesson 11(第三方库兼容)。
- [uni-app x(下一代)](https://uniapp.dcloud.net.cn/uni-app-x/)
  UTS 语言 + 原生渲染,纯原生 App 方案,2026 年生态正在成形。Use for: lesson 12(选型与未来方向)顺带提及。

## Wisdom(社区与实战)

- [DCloud 论坛 ask](https://ask.dcloud.net.cn/)
  官方问答社区,问题回答率高,适合跨端疑难杂症(尤其 App 原生层)。
- [uniapp 知识星球 / 掘金 / 思否 uniapp 标签]
  中文实战文章聚集地,搜索具体问题(比如"nvue 渲染"、"h5 history 模式")能很快找到踩坑记录。
- [GitHub: dcloudio/uni-app issues](https://github.com/dcloudio/uni-app/issues)
  编译器/运行时的 Bug 跟踪,确认问题是否官方已知。

## 待补
- 性能优化(打包体积、启动速度、setData 优化)的系统化中文资料——**目前以官方"性能优化"章节 + 团队博客为主,缺一本权威指南**。
- nvue 原生渲染的深入资料(原生 UI 组件、原生模块扩展),目前最系统的是 DCloud 论坛实战帖,缺教程。
- harmonyos 适配的最新进展——HOS Next 是 2025 后的新平台,需在 lesson 8 端点一次。
