# Taro Course Pack Design

## Goal

Generate a complete self-contained Taro learning pack for a learner who wants to build WeChat mini programs, already knows React and TypeScript, and has prior mini program experience through uniapp.

The deliverable is educational material only. It must not create a runnable Taro project, install dependencies, or run a build.

## Audience And Assumptions

- The learner can already read React function components, hooks, JSX, and TypeScript.
- The learner has used uniapp for mini program development, so comparisons to `pages.json`, `.vue` pages, and mini program concepts are useful.
- The learner wants both demo-style practice and systematic explanation.
- The primary target is WeChat mini programs. Other Taro targets are mentioned only when they clarify a concept.

## Deliverables

- `index.html`
  A course landing page with the full learning path, links to every lesson and reference page, and a suggested study order.
- `lessons/0001-*.html` through `lessons/0012-*.html`
  Twelve short, standalone lessons. Each lesson teaches one bounded skill, includes cited official resources, uses a small virtual mini program demo where useful, and ends with retrieval practice or an immediate feedback exercise.
- `reference/*.html`
  A compact set of printable reference sheets for recurring knowledge: project structure, configuration, components and APIs, routing, state, build/debug, and uniapp-to-Taro mapping.
- `learning-records/*.md`
  Records that establish the learner's starting point and the scope covered by this generated course pack.
- Existing `MISSION.md`, `RESOURCES.md`, and `NOTES.md`
  Keep the current mission and notes, updating only if needed to reflect the complete-course request.

## Course Structure

1. Taro mini program mental model
   Explain the boundary between React, mini program host capabilities, and Taro adaptation.
2. Project structure and entry files
   Teach `src/app.ts`, `src/app.config.ts`, `src/pages/**`, styles, config files, and output directory concepts.
3. Global app config and page config
   Teach `pages`, `window`, `tabBar`, and page-level `definePageConfig`.
4. React pages and Taro components
   Teach `@tarojs/components`, event naming, controlled state, and practical component composition.
5. Styles, units, and assets
   Teach SCSS/CSS placement, `rpx`/responsive layout, class names, and static assets.
6. Lifecycle and page hooks
   Teach app/page lifecycle concepts and React hooks used in Taro pages.
7. Routing and parameter passing
   Teach `Taro.navigateTo`, `redirectTo`, `switchTab`, query parameters, and route constraints.
8. Taro APIs for request, feedback, and storage
   Teach `Taro.request`, loading/toast/modal feedback, storage, and API error handling shape.
9. Forms and events
   Teach input handling, form submission, event detail payloads, validation, and user feedback.
10. Global state and cross-page data
    Teach when to use component state, context/store, storage, and route parameters.
11. Subpackages, env, and build config
    Teach subpackage motivation, `subPackages`, environment values, and build-mode thinking.
12. Debugging, release, and uniapp migration checklist
    Teach common debugging workflow, WeChat DevTools handoff, release checks, and migration traps.

## Reference Sheets

- `reference/0001-taro-mini-program-map.html`
  Existing high-level map, retained and linked from the index.
- `reference/0002-project-structure.html`
  File and directory responsibilities.
- `reference/0003-config-cheatsheet.html`
  App config and page config quick reference.
- `reference/0004-components-and-apis.html`
  Common components, events, and Taro API patterns.
- `reference/0005-routing-state-data.html`
  Routing, parameter passing, page state, storage, and shared state decision guide.
- `reference/0006-debug-build-release.html`
  Development commands, output, debugging, package limits, release checklist, and uniapp migration reminders.

## Lesson Format

Each lesson is one standalone HTML file with:

- A clear title and stated skill outcome.
- A short concept section grounded in official Taro documentation.
- A virtual demo slice using consistent example names and small code blocks.
- A retrieval exercise, quiz, decision table, or lightweight in-browser interaction.
- Links to relevant reference pages and official docs.
- A reminder that the learner can ask follow-up questions.

The lessons should be concise enough to complete in roughly 5-10 minutes each.

## Design And UX

- Use clean printable HTML with restrained typography, high contrast, and stable responsive layout.
- Avoid marketing-style hero pages. The index should act as a practical study dashboard.
- Keep repeated cards shallow; no nested card-heavy layouts.
- Keep buttons, quiz options, and code blocks readable on mobile.
- Use no external runtime dependencies so every HTML file opens directly from disk.

## Data Flow

The learning pack is static:

- Links connect `index.html`, lesson files, and reference files by relative paths.
- Quiz state lives only in the browser page via inline JavaScript.
- No local storage is required for the generated lessons.
- No network calls are made by the lessons themselves, except user-clicked external documentation links.

## Error Handling

Because the output is static HTML, error handling means:

- Relative links must be valid.
- Quiz scripts must degrade safely; if JavaScript fails, the written lesson content still remains useful.
- Code examples must be framed as snippets, not commands already executed in this workspace.
- External documentation links should point to official Taro docs or curated community resources already listed in `RESOURCES.md`.

## Verification

After generation:

- List all expected files with `rg --files`.
- Search for required links, lesson numbers, and reference numbers.
- Check that `index.html` links to every lesson and reference.
- Check that no generated content implies a Taro project was created.
- Open `index.html` in the browser if permitted.

## Out Of Scope

- Creating or scaffolding an actual Taro project.
- Installing npm, pnpm, or Taro dependencies.
- Running `dev:weapp`, `build:weapp`, or WeChat DevTools.
- Teaching React, TypeScript, or JavaScript fundamentals.
- Deep compiler internals, custom plugin development, or non-mini-program target mastery.
