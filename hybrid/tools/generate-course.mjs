import { mkdirSync, writeFileSync } from "node:fs";

const root = new URL("..", import.meta.url);
const write = (path, content) => writeFileSync(new URL(path, root), content);

mkdirSync(new URL("lessons", root), { recursive: true });
mkdirSync(new URL("reference", root), { recursive: true });

const html = String.raw;

const sources = {
  rnIntro: ["React Native: Introduction", "https://reactnative.dev/docs/getting-started"],
  rnCore: ["React Native: Core Components", "https://reactnative.dev/docs/intro-react-native-components"],
  rnSetup: ["React Native: Get Started", "https://reactnative.dev/docs/environment-setup"],
  rnStyle: ["React Native: Style", "https://reactnative.dev/docs/style"],
  rnFlex: ["React Native: Layout with Flexbox", "https://reactnative.dev/docs/flexbox"],
  rnTextInput: ["React Native: TextInput", "https://reactnative.dev/docs/textinput"],
  rnPlatform: ["React Native: Platform-Specific Code", "https://reactnative.dev/docs/platform-specific-code"],
  expoDocs: ["Expo Documentation", "https://docs.expo.dev/"],
  expoFirst: ["Expo: Create your first app", "https://docs.expo.dev/tutorial/create-your-first-app/"],
  expoRouter: ["Expo Router", "https://docs.expo.dev/router/introduction/"],
  flutterUi: ["Flutter: Building user interfaces", "https://docs.flutter.dev/ui"],
  flutterArchitecture: ["Flutter: Architectural overview", "https://docs.flutter.dev/resources/architectural-overview"],
  flutterLayout: ["Flutter: Layouts", "https://docs.flutter.dev/ui/layout"],
  flutterInteractivity: ["Flutter: Interactivity", "https://docs.flutter.dev/ui/interactivity"],
  flutterNavigation: ["Flutter: Navigation basics", "https://docs.flutter.dev/cookbook/navigation/navigation-basics"],
  flutterArchitectureGuide: ["Flutter: App architecture", "https://docs.flutter.dev/app-architecture"],
  flutterPlatform: ["Flutter: Platform channels", "https://docs.flutter.dev/platform-integration/platform-channels"],
  tauriStart: ["Tauri: What is Tauri?", "https://v2.tauri.app/start/"],
  tauriCreate: ["Tauri: Create a Project", "https://v2.tauri.app/start/create-project/"],
  tauriArchitecture: ["Tauri: Architecture", "https://v2.tauri.app/concept/architecture/"],
  tauriProcess: ["Tauri: Process Model", "https://v2.tauri.app/concept/process-model/"],
  tauriRust: ["Tauri: Calling Rust from the Frontend", "https://v2.tauri.app/develop/calling-rust/"],
  tauriPermissions: ["Tauri: Permissions", "https://v2.tauri.app/security/permissions/"],
  tauriPlugins: ["Tauri: Plugins", "https://v2.tauri.app/plugin/"],
  tauriDistribute: ["Tauri: Distribute", "https://v2.tauri.app/distribute/"],
  electronFirst: ["Electron: Building your First App", "https://www.electronjs.org/docs/latest/tutorial/tutorial-first-app"],
  electronProcess: ["Electron: Process Model", "https://www.electronjs.org/docs/latest/tutorial/process-model"],
  electronIpc: ["Electron: IPC", "https://www.electronjs.org/docs/latest/tutorial/ipc"],
  electronContext: ["Electron: Context Isolation", "https://www.electronjs.org/docs/latest/tutorial/context-isolation"],
  electronSecurity: ["Electron: Security", "https://www.electronjs.org/docs/latest/tutorial/security"],
  electronPackage: ["Electron: Application Packaging", "https://www.electronjs.org/docs/latest/tutorial/application-distribution"],
};

const lessonCss = html`
  :root {
    color-scheme: light;
    --ink: #18212a;
    --muted: #5a6570;
    --line: #d7dee5;
    --paper: #fffdf8;
    --surface: #ffffff;
    --soft: #edf6f4;
    --accent: #0f766e;
    --accent-2: #8b5e34;
    --bad: #9f2d20;
    --good: #146c43;
    --code: #f4f7f8;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    background: var(--paper);
    color: var(--ink);
    font: 16px/1.6 ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  }
  main { max-width: 960px; margin: 0 auto; padding: 44px 22px 72px; }
  header { border-bottom: 1px solid var(--line); padding-bottom: 22px; margin-bottom: 28px; }
  nav { margin-bottom: 20px; font-size: 14px; color: var(--muted); }
  h1 { margin: 0 0 10px; font-size: 34px; line-height: 1.12; letter-spacing: 0; }
  h2 { margin: 34px 0 12px; font-size: 22px; line-height: 1.25; letter-spacing: 0; }
  h3 { margin: 0 0 10px; font-size: 16px; line-height: 1.3; }
  p { margin: 0 0 14px; }
  a { color: var(--accent); }
  .lede { max-width: 760px; color: var(--muted); font-size: 18px; }
  .meta { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 16px; color: var(--muted); font-size: 14px; }
  .pill { border: 1px solid var(--line); background: var(--surface); padding: 4px 9px; border-radius: 999px; }
  .grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 16px; margin: 18px 0; }
  .panel { background: var(--surface); border: 1px solid var(--line); border-radius: 8px; padding: 16px; }
  .flow { display: grid; gap: 10px; margin: 16px 0; }
  .step { display: grid; grid-template-columns: 96px 1fr; gap: 14px; align-items: start; padding: 12px 0; border-bottom: 1px solid var(--line); }
  .step:last-child { border-bottom: 0; }
  .label { color: var(--accent); font-weight: 750; }
  pre { overflow-x: auto; margin: 0; padding: 14px; border-radius: 7px; background: var(--code); font: 13px/1.5 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
  code { background: var(--code); padding: 2px 5px; border-radius: 4px; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: .94em; }
  table { width: 100%; border-collapse: collapse; background: var(--surface); border: 1px solid var(--line); margin-top: 16px; }
  th, td { text-align: left; vertical-align: top; padding: 12px 14px; border-bottom: 1px solid var(--line); }
  th { background: var(--soft); color: #254d48; font-size: 13px; text-transform: uppercase; letter-spacing: .04em; }
  tr:last-child td { border-bottom: 0; }
  .quiz { margin-top: 18px; background: var(--surface); border: 1px solid var(--line); border-radius: 8px; padding: 18px; }
  .choices { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin-top: 12px; }
  button { min-height: 44px; border: 1px solid var(--line); background: #fff; color: var(--ink); border-radius: 8px; padding: 10px 12px; font: inherit; text-align: left; cursor: pointer; }
  button:hover { border-color: var(--accent); }
  button:focus-visible { outline: 3px solid #94d5cc; outline-offset: 2px; }
  .feedback { min-height: 28px; margin-top: 12px; font-weight: 650; }
  .feedback.good { color: var(--good); }
  .feedback.bad { color: var(--bad); }
  .callout { margin-top: 22px; padding: 16px 18px; border-left: 4px solid var(--accent); background: var(--soft); }
  .sources { margin-top: 38px; padding-top: 22px; border-top: 1px solid var(--line); color: var(--muted); font-size: 14px; }
  .next { display: flex; justify-content: space-between; gap: 12px; margin-top: 26px; font-size: 14px; }
  @media (max-width: 720px) {
    main { padding: 32px 16px 56px; }
    h1 { font-size: 28px; }
    .grid, .choices { grid-template-columns: 1fr; }
    .step { grid-template-columns: 1fr; }
    .next { flex-direction: column; }
  }
  @media print {
    body { background: white; }
    main { padding: 24px; }
    nav, button, .next { display: none; }
    .quiz, .panel { break-inside: avoid; }
    a { color: black; text-decoration: none; }
  }
`;

const lessons = [
  {
    id: "0001-react-native-core-components",
    stage: "React Native",
    title: "React Native 的第一层迁移：从 DOM 到 Native Components",
    time: "8 分钟",
    lede: "你已经会 React 和 TypeScript，所以第一步不是重新学组件，而是改掉一个默认假设：RN 里的 JSX 不是浏览器 DOM，而是在描述平台原生视图。",
    goal: "看到 RN JSX 时，能判断它最终是在描述哪个平台视图，而不是把它当成 HTML。",
    concepts: [
      ["View", "通用容器，接近 Web 里的 div，但没有完整 DOM 与 CSS cascade。"],
      ["Text", "文本必须放进 Text；裸文本不能直接挂在 View 下。"],
      ["Image", "图片组件，资源声明、尺寸和移动端加载策略比 Web 更显性。"],
      ["TextInput", "输入组件，键盘、焦点、平台输入法会进入组件设计。"],
    ],
    codeA: ["Web 写法", html`<div className="card">
  <p>Deploy preview</p>
  <img src="/rocket.png" />
  <input placeholder="Version" />
</div>`],
    codeB: ["RN 写法", html`<View style={styles.card}>
  <Text>Deploy preview</Text>
  <Image source={rocket} />
  <TextInput placeholder="Version" />
</View>`],
    rule: "看到 RN 代码时，先问“这个 JSX 最后会变成哪个平台视图？”不要先问“它像哪个 HTML 标签？”",
    quiz: {
      prompt: "在 RN 里显示一段文本，应该优先用哪个组件？",
      answer: "Text",
      choices: ["View", "Text", "Node", "HTML"],
      good: "正确。RN 的文本内容应该放在 Text 组件里。",
      bad: "再想一下：RN 不是 DOM，显示文本有专门组件。",
    },
    sources: [sources.rnCore, sources.rnIntro],
  },
  {
    id: "0002-react-native-expo-project",
    stage: "React Native",
    title: "用 Expo 进入 RN：先搭项目，不先碰原生工程",
    time: "7 分钟",
    lede: "React Native 官方现在建议新项目从框架开始，Expo 是最常见入口。对前端开发者来说，它的价值是把路由、构建、原生能力和预览流程先收拢起来。",
    goal: "能说清楚为什么新 RN 项目通常先从 Expo 开始，以及项目里哪些东西不是普通 Vite Web 项目。",
    concepts: [
      ["Expo Framework", "提供项目脚手架、开发工具、通用原生模块和构建服务入口。"],
      ["Expo Router", "基于文件的路由，把移动端页面组织成可导航结构。"],
      ["Native runtime", "你写 TS，但运行目标是原生 App、模拟器、真机或 Web。"],
      ["EAS", "Expo Application Services，负责构建、提交、更新等发布链路。"],
    ],
    codeA: ["创建项目", html`npx create-expo-app@latest
cd your-app
npx expo start`],
    codeB: ["路由心智", html`app/
  _layout.tsx
  index.tsx
  settings.tsx

// 文件结构不是装饰，它就是导航图。`],
    rule: "RN 初学阶段不要急着管理 iOS/Android 原生目录。先把屏幕、路由、状态和设备预览跑通。",
    quiz: {
      prompt: "新 RN 项目里，哪个入口最适合先降低原生工程成本？",
      answer: "Expo",
      choices: ["Expo", "Vite", "Rust", "Dart"],
      good: "正确。Expo 把常见原生能力和工程流程先整合起来。",
      bad: "再想一下：这里问的是 RN 生态里的项目框架入口。",
    },
    sources: [sources.rnSetup, sources.expoDocs, sources.expoFirst, sources.expoRouter],
  },
  {
    id: "0003-react-native-layout-style-input",
    stage: "React Native",
    title: "RN 布局和样式：像 CSS，但默认值会让你踩坑",
    time: "9 分钟",
    lede: "RN 的样式写在 JavaScript 里，很多属性名像 CSS，但不是把浏览器 CSS 搬进 App。Flexbox 默认列方向，这是前端开发者最容易漏掉的第一件事。",
    goal: "能把一个简单表单区块写成 RN 结构，并知道 style、Flexbox、TextInput 的边界。",
    concepts: [
      ["style prop", "核心组件通过 style prop 接收样式对象或样式数组。"],
      ["camelCase", "样式属性写 backgroundColor，不写 background-color。"],
      ["column default", "RN Flexbox 默认 flexDirection 是 column，不是 Web 默认 row。"],
      ["TextInput", "输入框是原生输入控件，键盘类型、焦点和受控值需要显式处理。"],
    ],
    codeA: ["组件结构", html`<View style={styles.form}>
  <Text style={styles.label}>Email</Text>
  <TextInput
    value={email}
    onChangeText={setEmail}
    keyboardType="email-address"
  />
</View>`],
    codeB: ["样式对象", html`const styles = StyleSheet.create({
  form: { gap: 8, padding: 16 },
  label: { fontWeight: "600" },
});`],
    rule: "迁移 Web 组件时，先保留组件状态和 props 思维，重新审视布局默认值、单位、输入法和安全区域。",
    quiz: {
      prompt: "RN Flexbox 默认主轴方向是哪一个？",
      answer: "Down",
      choices: ["Down", "Side", "Grid", "Flow"],
      good: "正确。可以把 Down 理解为 column，从上到下。",
      bad: "再想一下：RN 的默认方向不是 Web 里常见的横向直觉。",
    },
    sources: [sources.rnStyle, sources.rnFlex, sources.rnTextInput],
  },
  {
    id: "0004-react-native-platform-boundaries",
    stage: "React Native",
    title: "RN 平台边界：什么时候写一份，什么时候分平台",
    time: "8 分钟",
    lede: "跨端不是永远一份代码。RN 的价值在于共享业务和大部分 UI，但当平台交互、权限、视觉惯例不同，你要主动切边界。",
    goal: "能判断一个需求该共享组件、用 Platform 分支，还是进入原生模块层。",
    concepts: [
      ["shared screen", "业务逻辑和大部分 UI 可以保持一份。"],
      ["Platform.select", "小差异可用平台分支处理，比如间距、文案、能力开关。"],
      ["file suffix", "较大差异可用 .ios.tsx / .android.tsx 拆文件。"],
      ["native module", "系统能力超出 JS 层时，再考虑原生扩展或社区模块。"],
    ],
    codeA: ["小分支", html`const paddingTop = Platform.select({
  ios: 16,
  android: 8,
  default: 12,
});`],
    codeB: ["文件分支", html`CameraButton.ios.tsx
CameraButton.android.tsx

// 同名导入，按平台解析。`],
    rule: "先共享业务意图，再隔离平台差异。不要为了“一份代码”牺牲用户熟悉的平台行为。",
    quiz: {
      prompt: "小的平台差异优先放在哪里处理？",
      answer: "Code",
      choices: ["Code", "Fork", "Rust", "Dart"],
      good: "正确。小差异先在代码分支里处理，别过早拆工程。",
      bad: "再想一下：题目问的是小差异，不是完整原生能力。",
    },
    sources: [sources.rnPlatform],
  },
  {
    id: "0005-flutter-widget-model",
    stage: "Flutter",
    title: "Flutter 第一模型：Widget 不是 DOM，也不是 RN 原生视图",
    time: "8 分钟",
    lede: "从 RN 进入 Flutter，最大的切换不是语法，而是渲染模型。Flutter 用 Dart 写 widget 树，然后由 Flutter 自己控制渲染，而不是把组件映射为系统原生控件。",
    goal: "能用 React 经验理解 Flutter 的 widget、build、state to UI。",
    concepts: [
      ["Widget", "不可变的 UI 描述对象，类似组件配置。"],
      ["build()", "把当前状态转换为 UI 树，应该快速且没有副作用。"],
      ["MaterialApp", "常见应用根容器，承载主题、路由和页面结构。"],
      ["Scaffold", "常见页面骨架，管理 AppBar、body、浮动按钮等区域。"],
    ],
    codeA: ["React 心智", html`function App() {
  return <Screen title="Inbox" />;
}`],
    codeB: ["Flutter 心智", html`class App extends StatelessWidget {
  const App({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(home: InboxScreen());
  }
}`],
    rule: "Flutter 里先问“这个 widget 如何组合成树？”再问“它画出来像哪个平台控件？”",
    quiz: {
      prompt: "Flutter UI 的核心组合单元是什么？",
      answer: "Widget",
      choices: ["Widget", "Bridge", "Canvas", "Router"],
      good: "正确。Flutter 的 UI 由 widget 树组合出来。",
      bad: "再想一下：Flutter 文档把它作为 UI 的基本构件。",
    },
    sources: [sources.flutterUi, sources.flutterArchitecture],
  },
  {
    id: "0006-flutter-layout-state-navigation",
    stage: "Flutter",
    title: "Flutter 屏幕三件套：Layout、State、Navigation",
    time: "9 分钟",
    lede: "Flutter 的学习曲线集中在三件事：用 widget 组合布局，用状态触发重建，用 Navigator 在屏幕间切换。你已有 React 状态思维，差异在 Dart 和 widget 约束模型。",
    goal: "能读懂一个 Flutter 页面如何布局、响应点击、导航到下一页。",
    concepts: [
      ["Column / Row", "纵向和横向布局容器。"],
      ["StatefulWidget", "需要内部可变状态时使用。"],
      ["setState", "更新状态并请求 framework 重新构建相关 UI。"],
      ["Navigator", "管理页面栈，push 新页面，pop 返回。"],
    ],
    codeA: ["状态更新", html`setState(() {
  count += 1;
});`],
    codeB: ["页面导航", html`Navigator.push(
  context,
  MaterialPageRoute(builder: (_) => const DetailsPage()),
);`],
    rule: "把 Flutter 的 setState 当成最小练习工具，不要一开始就跳到复杂状态库。",
    quiz: {
      prompt: "Flutter 里把新页面压入页面栈通常用什么？",
      answer: "push",
      choices: ["push", "open", "link", "send"],
      good: "正确。Navigator.push 会把新页面放入栈顶。",
      bad: "再想一下：它是导航栈动作，不是 Web link。",
    },
    sources: [sources.flutterLayout, sources.flutterInteractivity, sources.flutterNavigation],
  },
  {
    id: "0007-flutter-architecture-platform",
    stage: "Flutter",
    title: "Flutter 架构边界：什么时候留在 Dart，什么时候进平台通道",
    time: "8 分钟",
    lede: "Flutter 可以覆盖多平台 UI，但平台能力不是凭空来的。普通业务留在 Dart，平台特有能力通过插件或 platform channels 和原生侧通信。",
    goal: "能把 Flutter App 分成 UI、业务状态、数据层、平台能力四个区域。",
    concepts: [
      ["UI layer", "页面、widget、用户交互和展示状态。"],
      ["Data layer", "网络、缓存、持久化、仓储和外部服务。"],
      ["Plugin", "封装平台能力，优先复用成熟插件。"],
      ["Platform channel", "Dart 与宿主平台代码之间的消息通道。"],
    ],
    codeA: ["分层问题", html`Widget -> ViewModel/Controller -> Repository -> API/Storage`],
    codeB: ["平台通道问题", html`Dart method call
  -> platform channel
  -> Kotlin / Swift / C++ implementation`],
    rule: "不要把平台能力散落在 UI 里。先找插件，再封装通道，最后才把平台差异暴露给页面。",
    quiz: {
      prompt: "Flutter 调用宿主平台能力的边界常叫做什么？",
      answer: "Channel",
      choices: ["Channel", "Context", "Builder", "Adapter"],
      good: "正确。Platform channel 是 Dart 和平台侧通信的核心概念。",
      bad: "再想一下：题目问的是跨过 Dart 和原生侧的通信边界。",
    },
    sources: [sources.flutterArchitectureGuide, sources.flutterPlatform],
  },
  {
    id: "0008-tauri-webview-rust-model",
    stage: "Tauri",
    title: "Tauri 第一模型：Web 前端加 Rust 后端，不是小号 Electron",
    time: "8 分钟",
    lede: "Tauri 对你最友好的地方是可以继续用 React/Vue/Vite 做 UI；真正不同的是桌面能力在 Rust 和系统 WebView 边界后面，而不是把 Chromium 和 Node 整包带上。",
    goal: "能画出 Tauri 的三块：前端 WebView、Rust 后端、系统能力。",
    concepts: [
      ["WebView", "UI 由系统 WebView 渲染，前端可用 React、Vue、Svelte 等。"],
      ["Rust core", "应用后端、命令、窗口、插件和打包能力主要在 Rust 侧。"],
      ["Message passing", "前端和 Rust 通过消息边界通信。"],
      ["Small binary", "Tauri 不随应用打包完整浏览器运行时，依赖系统 WebView。"],
    ],
    codeA: ["前端侧", html`import { invoke } from "@tauri-apps/api/core";

const result = await invoke("greet", { name: "Ada" });`],
    codeB: ["Rust 侧", html`#[tauri::command]
fn greet(name: &str) -> String {
  format!("Hello, {name}")
}`],
    rule: "Tauri 适合把 Web UI 迁移到桌面，但系统能力必须经过明确的 Rust/API 边界。",
    quiz: {
      prompt: "Tauri 默认后端核心主要使用哪门语言？",
      answer: "Rust",
      choices: ["Rust", "Node", "Dart", "Java"],
      good: "正确。Tauri 的核心后端和命令通常在 Rust 侧。",
      bad: "再想一下：Tauri 的差异点不是 Node 主进程。",
    },
    sources: [sources.tauriStart, sources.tauriArchitecture, sources.tauriRust],
  },
  {
    id: "0009-tauri-commands-permissions-plugins",
    stage: "Tauri",
    title: "Tauri 能力边界：Commands、Permissions、Plugins",
    time: "9 分钟",
    lede: "桌面 App 的危险点是权限过大。Tauri v2 把能力暴露得更显性：前端调用命令，命令或插件背后要经过权限和 capability 配置。",
    goal: "能设计一个前端调用本地文件能力的安全边界，而不是把系统能力随手暴露给 WebView。",
    concepts: [
      ["Command", "你自己暴露给前端调用的 Rust 函数。"],
      ["Permission", "控制某类能力可被使用的权限声明。"],
      ["Capability", "把权限分配给具体窗口或平台范围。"],
      ["Plugin", "可复用系统能力封装，通常包含 Rust、JS API 和权限。"],
    ],
    codeA: ["调用命令", html`const saved = await invoke("save_note", {
  title,
  body,
});`],
    codeB: ["设计检查", html`前端需要什么？
命令允许什么？
权限配置给哪个窗口？
失败时返回什么？`],
    rule: "每暴露一个本地能力，都要问：谁能调用、能传什么、失败如何处理、是否需要权限收窄。",
    quiz: {
      prompt: "Tauri 中复用系统能力的常见封装叫什么？",
      answer: "Plugin",
      choices: ["Plugin", "Bridge", "Widget", "Router"],
      good: "正确。插件通常封装 Rust 能力、JS API 和权限。",
      bad: "再想一下：它是 Tauri 生态里复用能力的单位。",
    },
    sources: [sources.tauriPermissions, sources.tauriPlugins, sources.tauriRust],
  },
  {
    id: "0010-tauri-project-distribution",
    stage: "Tauri",
    title: "Tauri 工程和发布：Vite 项目怎样变桌面 App",
    time: "8 分钟",
    lede: "从你的 Vite 背景看 Tauri，最实用的路径是：保留前端构建，把 src-tauri 当成桌面壳、权限、命令和打包配置所在的位置。",
    goal: "能读懂 Tauri 项目目录，知道开发命令和发布命令负责什么。",
    concepts: [
      ["create-tauri-app", "官方脚手架，可选择 React、Vue、Svelte 等前端模板。"],
      ["src-tauri", "Rust、配置、权限、图标、打包等桌面应用核心目录。"],
      ["dev URL", "开发期 Tauri 加载前端 dev server，例如 Vite 5173。"],
      ["bundle", "发布期构建平台安装包或应用包。"],
    ],
    codeA: ["新项目", html`npm create tauri-app@latest
cd tauri-app
npm install
npm run tauri dev`],
    codeB: ["已有 Vite 项目", html`npm install -D @tauri-apps/cli@latest
npx tauri init
npx tauri dev`],
    rule: "Tauri 不是替代 Vite，而是把 Vite 产物放进桌面应用生命周期。",
    quiz: {
      prompt: "Tauri 项目里桌面侧核心目录通常叫什么？",
      answer: "tauri",
      choices: ["tauri", "views", "store", "route"],
      good: "正确。本题指 src-tauri 这个桌面侧核心目录。",
      bad: "再想一下：Tauri 初始化会创建一个带 tauri 名称的桌面侧目录。",
    },
    sources: [sources.tauriCreate, sources.tauriDistribute],
  },
  {
    id: "0011-electron-process-model",
    stage: "Electron",
    title: "Electron 第一模型：Main 管应用，Renderer 画页面",
    time: "8 分钟",
    lede: "Electron 对 Web 开发者很亲切，因为 UI 就是 Chromium 页面。但它不是普通网页：主进程负责窗口、生命周期和系统能力，渲染进程负责页面内容。",
    goal: "能解释 Electron main process、renderer process、BrowserWindow 的责任分工。",
    concepts: [
      ["Main process", "应用入口，Node.js 环境，管理生命周期、窗口和原生能力。"],
      ["Renderer process", "每个窗口里的网页环境，负责渲染 UI。"],
      ["BrowserWindow", "由主进程创建的桌面窗口，加载本地或远程页面。"],
      ["Lifecycle", "不同平台关闭窗口、激活应用的行为需要代码处理。"],
    ],
    codeA: ["主进程", html`const { app, BrowserWindow } = require("electron/main");

function createWindow() {
  const win = new BrowserWindow({ width: 900, height: 700 });
  win.loadFile("index.html");
}`],
    codeB: ["生命周期", html`app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});`],
    rule: "Electron 的关键不是“能写 Web UI”，而是严格区分主进程权力和渲染进程页面。",
    quiz: {
      prompt: "Electron 里创建窗口的主要对象是什么？",
      answer: "Window",
      choices: ["Window", "Router", "Widget", "Bridge"],
      good: "正确。本题指 BrowserWindow 负责创建和管理窗口。",
      bad: "再想一下：它是 Electron 主进程里用来创建窗口的类。",
    },
    sources: [sources.electronFirst, sources.electronProcess],
  },
  {
    id: "0012-electron-ipc-security-packaging",
    stage: "Electron",
    title: "Electron 安全边界：IPC、Preload、Context Isolation",
    time: "9 分钟",
    lede: "Electron 的力量来自 Chromium 加 Node.js，风险也来自这里。现代 Electron 应用应该让渲染进程保持低权限，通过 preload 暴露极小 API，再用 IPC 找主进程做事。",
    goal: "能设计一个安全的 renderer -> preload -> main 调用链。",
    concepts: [
      ["IPC channel", "主进程和渲染进程通过命名 channel 传消息。"],
      ["preload script", "在隔离环境中把受控 API 暴露给页面。"],
      ["contextBridge", "把有限 API 安全地挂到 window 上。"],
      ["CSP", "限制页面可加载和执行的资源，降低注入风险。"],
    ],
    codeA: ["preload 暴露 API", html`contextBridge.exposeInMainWorld("desktop", {
  openFile: () => ipcRenderer.invoke("dialog:openFile"),
});`],
    codeB: ["main 处理能力", html`ipcMain.handle("dialog:openFile", async () => {
  const result = await dialog.showOpenDialog();
  return result.filePaths[0] ?? null;
});`],
    rule: "不要把整个 ipcRenderer 或 Node API 暴露给页面。暴露业务语义明确的小函数。",
    quiz: {
      prompt: "Electron 中跨进程通信通常缩写为什么？",
      answer: "IPC",
      choices: ["IPC", "API", "DOM", "CSS"],
      good: "正确。IPC 是 Electron 架构里的核心边界。",
      bad: "再想一下：题目问的是 Inter-Process Communication 的缩写。",
    },
    sources: [sources.electronIpc, sources.electronContext, sources.electronSecurity, sources.electronPackage],
  },
  {
    id: "0013-runtime-decision-capstone",
    stage: "Synthesis",
    title: "收束判断：四个跨端方案怎么选",
    time: "10 分钟",
    lede: "学完四条线后，选择不该靠喜好，而该靠目标平台、UI 模型、团队语言、平台能力、发布链路和长期维护成本。",
    goal: "能用一张判断表为一个真实需求选择 RN、Flutter、Tauri 或 Electron。",
    concepts: [
      ["React Native", "移动端优先，React/TS 团队，想靠近原生体验。"],
      ["Flutter", "移动和多端 UI 一致性优先，接受 Dart 和自绘渲染。"],
      ["Tauri", "桌面 Web UI 加轻量本地能力，愿意引入 Rust 边界。"],
      ["Electron", "桌面 Web 能力完整、Chromium 一致性强，体积和安全治理要承担。"],
    ],
    codeA: ["选择流程", html`目标是移动端？
  是 -> RN / Flutter
  否 -> Tauri / Electron

UI 必须像 Web 且依赖 Chromium？
  是 -> Electron
  否 -> Tauri`],
    codeB: ["Capstone", html`做一个“跨端笔记 App”：
1. RN 做移动端列表和编辑页
2. Flutter 复刻同一交互
3. Tauri 做桌面文件保存
4. Electron 做桌面 IPC 版本`],
    rule: "跨端能力的核心不是“全平台一份代码”，而是“共享该共享的，隔离该隔离的”。",
    quiz: {
      prompt: "如果目标是轻量桌面 WebView 加 Rust 后端，优先选哪个？",
      answer: "Tauri",
      choices: ["Tauri", "Swift", "React", "Redis"],
      good: "正确。这个需求正落在 Tauri 的优势区。",
      bad: "再想一下：题目里已经给出 WebView 加 Rust 后端。",
    },
    sources: [sources.rnSetup, sources.flutterArchitecture, sources.tauriStart, sources.electronProcess],
  },
];

function link(file, text) {
  return `<a href="${file}">${text}</a>`;
}

function renderSources(items) {
  return items.map(([name, href]) => `<li><a href="${href}">${name}</a></li>`).join("\n");
}

function renderLesson(lesson, index) {
  const prev = lessons[index - 1];
  const next = lessons[index + 1];
  const concepts = lesson.concepts.map(([term, desc]) => html`
      <div class="step">
        <div class="label">${term}</div>
        <div>${desc}</div>
      </div>`).join("");
  const choices = lesson.quiz.choices.map(choice => `<button type="button" data-choice="${choice}">${choice}</button>`).join("\n");
  return html`<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${lesson.id}: ${lesson.title}</title>
  <style>${lessonCss}</style>
</head>
<body>
  <main>
    <nav>${link("../index.html", "课程目录")} / ${lesson.stage}</nav>
    <header>
      <h1>${lesson.title}</h1>
      <p class="lede">${lesson.lede}</p>
      <div class="meta">
        <span class="pill">${lesson.stage}</span>
        <span class="pill">${lesson.time}</span>
        <span class="pill">目标：${lesson.goal}</span>
      </div>
    </header>

    <section>
      <h2>1. 本节抓住什么</h2>
      <p>${lesson.goal}</p>
      <div class="flow">${concepts}</div>
    </section>

    <section>
      <h2>2. 从你已有的前端经验迁移</h2>
      <div class="grid">
        <div class="panel">
          <h3>${lesson.codeA[0]}</h3>
          <pre><code>${escapeHtml(lesson.codeA[1])}</code></pre>
        </div>
        <div class="panel">
          <h3>${lesson.codeB[0]}</h3>
          <pre><code>${escapeHtml(lesson.codeB[1])}</code></pre>
        </div>
      </div>
      <div class="callout"><strong>判断规则：</strong>${lesson.rule}</div>
    </section>

    <section>
      <h2>3. 快速检索练习</h2>
      <p>${lesson.quiz.prompt}</p>
      <div class="quiz" data-answer="${lesson.quiz.answer}" data-good="${lesson.quiz.good}" data-bad="${lesson.quiz.bad}">
        <div class="choices" role="group" aria-label="retrieval quiz">
          ${choices}
        </div>
        <div class="feedback" aria-live="polite"></div>
      </div>
    </section>

    <section>
      <h2>4. 下一步实践</h2>
      <p>把本节的判断规则写到你自己的项目笔记里，然后打开主资料读 5 分钟。遇到不清楚的地方，直接问我，我会按当前学习记录继续接下去。</p>
      <p>配套参考：${link("../reference/0001-cross-platform-runtime-map.html", "跨端运行时地图")}、${link("../reference/0004-runtime-decision-matrix.html", "选择矩阵")}。</p>
    </section>

    <div class="next">
      <span>${prev ? link(`./${prev.id}.html`, `上一节：${prev.stage}`) : ""}</span>
      <span>${next ? link(`./${next.id}.html`, `下一节：${next.stage}`) : ""}</span>
    </div>

    <footer class="sources">
      <p>主资料：</p>
      <ul>${renderSources(lesson.sources)}</ul>
    </footer>
  </main>
  <script>
    const quiz = document.querySelector(".quiz");
    const feedback = quiz.querySelector(".feedback");
    quiz.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-choice]");
      if (!button) return;
      const correct = button.dataset.choice === quiz.dataset.answer;
      feedback.className = "feedback " + (correct ? "good" : "bad");
      feedback.textContent = correct ? quiz.dataset.good : quiz.dataset.bad;
    });
  </script>
</body>
</html>`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

const refCss = html`
  :root {
    color-scheme: light;
    --ink: #172026;
    --muted: #5a6670;
    --line: #d9e0e6;
    --paper: #fffdf8;
    --band: #eef6f2;
    --accent: #0f766e;
    --code: #f4f7f8;
  }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--paper); color: var(--ink); font: 16px/1.55 ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
  main { max-width: 1040px; margin: 0 auto; padding: 48px 24px 72px; }
  nav { margin-bottom: 20px; font-size: 14px; color: var(--muted); }
  h1 { margin: 0 0 10px; font-size: 34px; line-height: 1.15; letter-spacing: 0; }
  h2 { margin: 32px 0 12px; font-size: 22px; }
  .lede { margin: 0 0 28px; max-width: 760px; color: var(--muted); font-size: 18px; }
  table { width: 100%; border-collapse: collapse; background: white; border: 1px solid var(--line); margin: 16px 0 26px; }
  th, td { text-align: left; vertical-align: top; padding: 14px 16px; border-bottom: 1px solid var(--line); }
  th { background: var(--band); font-size: 13px; text-transform: uppercase; color: #2a4b47; letter-spacing: .04em; }
  tr:last-child td { border-bottom: 0; }
  code { background: var(--code); padding: 2px 5px; border-radius: 4px; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: .94em; }
  .rule { margin-top: 28px; padding: 18px 20px; border-left: 4px solid var(--accent); background: var(--band); }
  a { color: var(--accent); }
  @media (max-width: 760px) { main { padding: 32px 16px 56px; } h1 { font-size: 28px; } }
  @media print { body { background: white; } main { padding: 24px; } nav { display: none; } a { color: black; text-decoration: none; } }
`;

const referenceFiles = {
  "reference/0001-cross-platform-runtime-map.html": html`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>跨端运行时地图</title><style>${refCss}</style></head>
<body><main><nav>${link("../index.html", "课程目录")}</nav><h1>跨端运行时地图</h1><p class="lede">同样是“跨端”，本质差异在于 UI 是谁画的、业务代码运行在哪里、以及访问平台能力时穿过什么边界。</p>
<table><thead><tr><th>技术</th><th>主要目标</th><th>UI 模型</th><th>前端能力怎么迁移</th><th>第一边界</th></tr></thead><tbody>
<tr><td><strong>React Native</strong></td><td>iOS / Android</td><td>React 组件映射到平台原生视图</td><td>React、TS、组件状态、声明式 UI</td><td>不是 DOM，没有浏览器 CSS cascade</td></tr>
<tr><td><strong>Flutter</strong></td><td>移动、桌面、Web</td><td>Dart widget 树，由 Flutter 自己渲染</td><td>声明式 UI、组合、状态驱动渲染</td><td>语言切到 Dart，UI 不依赖系统控件</td></tr>
<tr><td><strong>Tauri</strong></td><td>桌面为主，也有移动方向</td><td>系统 WebView 渲染前端，Rust 提供后端能力</td><td>Vite、React/Vue、HTML/CSS/JS</td><td>平台能力通过命令、权限、插件暴露</td></tr>
<tr><td><strong>Electron</strong></td><td>桌面应用</td><td>Chromium 渲染 Web UI，Node 主进程管理应用</td><td>完整 Web 技术栈、Node.js、构建工具</td><td>主进程和渲染进程必须隔离</td></tr>
</tbody></table><div class="rule"><strong>选择心法：</strong>移动端优先比较 RN 和 Flutter；桌面端优先比较 Tauri 和 Electron。先问 UI 和平台能力，再问团队偏好。</div></main></body></html>`,
  "reference/0002-mobile-ui-cheatsheet.html": html`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>移动端 UI 速查：RN vs Flutter</title><style>${refCss}</style></head>
<body><main><nav>${link("../index.html", "课程目录")}</nav><h1>移动端 UI 速查：RN vs Flutter</h1><p class="lede">两者都能做移动端，但 RN 借 React 组件映射原生视图，Flutter 用 Dart widget 自绘 UI。</p>
<table><thead><tr><th>问题</th><th>React Native</th><th>Flutter</th></tr></thead><tbody>
<tr><td>基本 UI 单元</td><td><code>View</code>、<code>Text</code>、<code>Image</code> 等 Core Components</td><td><code>Widget</code>，例如 <code>Text</code>、<code>Column</code>、<code>Scaffold</code></td></tr>
<tr><td>布局</td><td>Flexbox，默认 <code>column</code></td><td>widget 组合和 constraints，例如 <code>Row</code>、<code>Column</code>、<code>Expanded</code></td></tr>
<tr><td>状态入门</td><td>React state、props、hooks</td><td><code>StatefulWidget</code> 和 <code>setState</code></td></tr>
<tr><td>导航入门</td><td>Expo Router 或 React Navigation</td><td><code>Navigator</code>、routes、MaterialPageRoute</td></tr>
<tr><td>平台能力</td><td>Expo/社区模块，必要时 Native Module</td><td>插件优先，必要时 Platform Channel</td></tr>
</tbody></table><div class="rule"><strong>记忆句：</strong>RN 是 React 到 Native Views；Flutter 是 Dart widgets 到 Flutter renderer。</div></main></body></html>`,
  "reference/0003-desktop-runtime-boundaries.html": html`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>桌面运行时边界：Tauri vs Electron</title><style>${refCss}</style></head>
<body><main><nav>${link("../index.html", "课程目录")}</nav><h1>桌面运行时边界：Tauri vs Electron</h1><p class="lede">桌面跨端的核心问题是：谁渲染 UI，谁持有系统权限，前端如何穿过边界。</p>
<table><thead><tr><th>问题</th><th>Tauri</th><th>Electron</th></tr></thead><tbody>
<tr><td>UI 渲染</td><td>系统 WebView</td><td>打包 Chromium</td></tr>
<tr><td>后端/特权侧</td><td>Rust core、commands、plugins</td><td>Node.js main process</td></tr>
<tr><td>前端调用能力</td><td><code>invoke()</code> 调 Rust command，受权限控制</td><td>Renderer 经 preload/contextBridge/IPC 找 main process</td></tr>
<tr><td>体积倾向</td><td>通常更小，依赖系统 WebView</td><td>通常更大，但 Chromium 行为一致</td></tr>
<tr><td>适合场景</td><td>轻量桌面工具、本地能力明确、愿意引入 Rust</td><td>复杂 Web 桌面应用、强 Chromium 依赖、Node 生态深</td></tr>
</tbody></table><div class="rule"><strong>安全句：</strong>Web UI 不应该天然拥有系统权限；权限必须经过小而明确的 API。</div></main></body></html>`,
  "reference/0004-runtime-decision-matrix.html": html`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>跨端选择矩阵</title><style>${refCss}</style></head>
<body><main><nav>${link("../index.html", "课程目录")}</nav><h1>跨端选择矩阵</h1><p class="lede">用需求推技术，不用技术推需求。</p>
<table><thead><tr><th>需求信号</th><th>优先考虑</th><th>理由</th></tr></thead><tbody>
<tr><td>团队 React/TS 强，目标 iOS/Android</td><td>React Native</td><td>最大化迁移组件和状态经验，靠近原生 UI。</td></tr>
<tr><td>UI 高度统一，接受 Dart，移动多端优先</td><td>Flutter</td><td>自绘渲染让视觉一致性强，跨平台范围广。</td></tr>
<tr><td>已有 Vite Web App，要轻量桌面壳和本地能力</td><td>Tauri</td><td>复用 Web UI，Rust 后端和 WebView 边界清晰。</td></tr>
<tr><td>桌面 App 深依赖 Chromium/Node/Web 能力</td><td>Electron</td><td>成熟生态，Web 行为一致，但要治理体积和安全。</td></tr>
<tr><td>平台交互非常原生，差异巨大</td><td>原生或混合</td><td>跨端层可能变成成本，不要为共享而共享。</td></tr>
</tbody></table><div class="rule"><strong>最终问题：</strong>这个 App 最难的是 UI 一致性、原生体验、系统权限，还是发布维护？答案决定技术。</div></main></body></html>`,
  "reference/0005-command-map.html": html`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>命令速查</title><style>${refCss}</style></head>
<body><main><nav>${link("../index.html", "课程目录")}</nav><h1>命令速查</h1><p class="lede">这些命令用于学习时启动项目。真实项目要以官方文档和项目 package scripts 为准。</p>
<table><thead><tr><th>目标</th><th>命令</th><th>说明</th></tr></thead><tbody>
<tr><td>创建 Expo/RN 项目</td><td><code>npx create-expo-app@latest</code></td><td>官方 RN 推荐路径之一，适合前端开发者起步。</td></tr>
<tr><td>启动 Expo</td><td><code>npx expo start</code></td><td>打开开发服务，连接真机、模拟器或 Web。</td></tr>
<tr><td>创建 Tauri 项目</td><td><code>npm create tauri-app@latest</code></td><td>选择 React/Vue/Svelte 等前端模板。</td></tr>
<tr><td>启动 Tauri</td><td><code>npm run tauri dev</code></td><td>编译 Rust 并打开桌面窗口。</td></tr>
<tr><td>Electron 入门</td><td><code>npm install electron --save-dev</code></td><td>Electron 官方教程从 npm 项目和 main.js 开始。</td></tr>
<tr><td>启动 Electron</td><td><code>npm run start</code></td><td>通常脚本是 <code>electron .</code>。</td></tr>
</tbody></table><div class="rule"><strong>提醒：</strong>不要在没理解运行边界前追求脚手架速度。先知道代码跑在哪里。</div></main></body></html>`,
};

function renderIndex() {
  const lessonRows = lessons.map((lesson, i) => html`
    <tr>
      <td>${String(i + 1).padStart(2, "0")}</td>
      <td><a href="lessons/${lesson.id}.html">${lesson.title}</a></td>
      <td>${lesson.stage}</td>
      <td>${lesson.time}</td>
    </tr>`).join("");
  return html`<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>跨端开发完整学习包</title>
  <style>${refCss}
    .hero { border-bottom: 1px solid var(--line); padding-bottom: 26px; margin-bottom: 26px; }
    .route { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin: 24px 0; }
    .stage { background: white; border: 1px solid var(--line); border-radius: 8px; padding: 14px; }
    .stage strong { display: block; margin-bottom: 6px; color: var(--accent); }
    @media (max-width: 760px) { .route { grid-template-columns: 1fr; } }
  </style>
</head>
<body>
  <main>
    <section class="hero">
      <h1>跨端开发完整学习包</h1>
      <p class="lede">为已有 React、Vue、TypeScript、Vite 基础的前端开发者设计。路线按你的要求固定为：React Native -> Flutter -> Tauri -> Electron。</p>
      <div class="route">
        <div class="stage"><strong>React Native</strong>把 React 思维迁移到原生移动端。</div>
        <div class="stage"><strong>Flutter</strong>理解 Dart widget 和自绘 UI。</div>
        <div class="stage"><strong>Tauri</strong>把 Web UI 放进轻量桌面壳。</div>
        <div class="stage"><strong>Electron</strong>掌握 Chromium + Node 的桌面模型。</div>
      </div>
    </section>

    <h2>课程</h2>
    <table>
      <thead><tr><th>#</th><th>课</th><th>阶段</th><th>时长</th></tr></thead>
      <tbody>${lessonRows}</tbody>
    </table>

    <h2>速查</h2>
    <table>
      <thead><tr><th>文档</th><th>用途</th></tr></thead>
      <tbody>
        <tr><td><a href="reference/0001-cross-platform-runtime-map.html">跨端运行时地图</a></td><td>先记住四个方案的运行模型。</td></tr>
        <tr><td><a href="reference/0002-mobile-ui-cheatsheet.html">移动端 UI 速查</a></td><td>比较 RN 和 Flutter。</td></tr>
        <tr><td><a href="reference/0003-desktop-runtime-boundaries.html">桌面运行时边界</a></td><td>比较 Tauri 和 Electron。</td></tr>
        <tr><td><a href="reference/0004-runtime-decision-matrix.html">跨端选择矩阵</a></td><td>做技术选型时使用。</td></tr>
        <tr><td><a href="reference/0005-command-map.html">命令速查</a></td><td>启动学习项目时使用。</td></tr>
      </tbody>
    </table>

    <div class="rule"><strong>学习方式：</strong>每节只抓一个判断点，先做检索练习，再读官方主资料。学完后用第 13 节 capstone 做同一个笔记 App 的四种技术切片。</div>
  </main>
</body>
</html>`;
}

const resources = `# Cross-Platform App Development Resources

## Knowledge

- [React Native docs: Get Started](https://reactnative.dev/docs/environment-setup)
  Official React Native entry point. Use for: current setup, Expo guidance, and deciding when to start with a framework.
- [React Native docs: Core Components and Native Components](https://reactnative.dev/docs/intro-react-native-components)
  Official explanation of RN components backed by Android and iOS native views. Use for: the first mental model shift from DOM to native UI.
- [React Native docs: Style](https://reactnative.dev/docs/style)
  Official style model. Use for: style prop, camelCased style names, arrays, and StyleSheet.
- [React Native docs: Flexbox](https://reactnative.dev/docs/flexbox)
  Official layout guide. Use for: RN Flexbox defaults and layout differences from Web.
- [React Native docs: Platform-Specific Code](https://reactnative.dev/docs/platform-specific-code)
  Official platform split guide. Use for: Platform.select and .ios/.android file boundaries.
- [Expo docs](https://docs.expo.dev/)
  Official Expo documentation. Use for: starting RN projects, routing, previews, builds, and Expo Application Services.
- [Flutter docs: Building user interfaces](https://docs.flutter.dev/ui)
  Official Flutter UI guide. Use for: widgets, layout, interactivity, navigation, and platform integration.
- [Flutter docs: Architectural overview](https://docs.flutter.dev/resources/architectural-overview)
  Official architecture document. Use for: widgets, rendering, platform embedders, and how Flutter differs from RN.
- [Flutter docs: App architecture](https://docs.flutter.dev/app-architecture)
  Official architecture guide. Use for: UI layer, data layer, dependencies, and testing boundaries.
- [Flutter docs: Platform channels](https://docs.flutter.dev/platform-integration/platform-channels)
  Official platform integration guide. Use for: Dart to native communication.
- [Tauri v2 docs: What is Tauri?](https://v2.tauri.app/start/)
  Official Tauri overview. Use for: understanding the Rust plus WebView model and where Tauri fits in desktop/mobile app choices.
- [Tauri v2 docs: Architecture](https://v2.tauri.app/concept/architecture/)
  Official architecture document. Use for: WebView, Rust backend, plugins, JS/TS API, and WRY/TAO concepts.
- [Tauri v2 docs: Calling Rust from the Frontend](https://v2.tauri.app/develop/calling-rust/)
  Official command guide. Use for: invoke, commands, and frontend/Rust message boundaries.
- [Tauri v2 docs: Permissions](https://v2.tauri.app/security/permissions/)
  Official permission guide. Use for: capabilities, permissions, and least-privilege app design.
- [Electron docs: Building your First App](https://www.electronjs.org/docs/latest/tutorial/tutorial-first-app)
  Official Electron tutorial. Use for: npm setup, main.js, BrowserWindow, and starter lifecycle.
- [Electron docs: Process Model](https://www.electronjs.org/docs/latest/tutorial/process-model)
  Official Electron architecture document. Use for: main process, renderer process, BrowserWindow, and responsibility boundaries.
- [Electron docs: IPC](https://www.electronjs.org/docs/latest/tutorial/ipc)
  Official IPC guide. Use for: renderer to main, main to renderer, preload, and channel patterns.
- [Electron docs: Security](https://www.electronjs.org/docs/latest/tutorial/security)
  Official security guide. Use for: context isolation, CSP, avoiding broad Node exposure, and safe desktop Web UI.

## Wisdom (Communities)

- [React Native Community Discord](https://discord.gg/reactiflux)
  Broad React and React Native community. Use for: ecosystem questions, library choices, and practitioner feedback.
- [Expo Discord and Forums](https://chat.expo.dev/)
  Official Expo community. Use for: Expo Router, EAS, build issues, and Expo SDK questions.
- [Flutter Community](https://flutter.dev/community)
  Official Flutter community index. Use for: finding events, discussion spaces, and ecosystem channels.
- [Tauri Discord](https://discord.com/invite/tauri)
  Official Tauri community. Use for: Rust/WebView integration questions, plugin design, and platform packaging issues.
- [Electron Discord](https://discord.gg/electron)
  Official Electron community. Use for: process model, packaging, native desktop integration, and app security questions.

## Gaps

- Add project-specific case studies after the learner completes the capstone slice.
`;

lessons.forEach((lesson, index) => {
  write(`lessons/${lesson.id}.html`, renderLesson(lesson, index));
});

for (const [path, content] of Object.entries(referenceFiles)) {
  write(path, content);
}

write("index.html", renderIndex());
write("RESOURCES.md", resources);
