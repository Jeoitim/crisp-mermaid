<div align="center">
  <img src="./public/icons/crisp-mermaid.svg" width="84" height="84" alt="Crisp Mermaid logo" />
  <h1>Crisp Mermaid</h1>
  <p><strong>简洁清爽的 Mermaid 主题包与在线编辑器 —— 柔底描边、双色模式、开箱即用。</strong></p>

  <p>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-0ea5e9.svg" alt="License: MIT" /></a>
    <a href="https://github.com/Jeoitim/zhipu-mermaid-theme/actions/workflows/deploy-pages.yml"><img src="https://github.com/Jeoitim/zhipu-mermaid-theme/actions/workflows/deploy-pages.yml/badge.svg" alt="Deploy demo to GitHub Pages" /></a>
  </p>

  <p>
    <a href="README.md">English</a> ·
    <a href="https://jeoitim.github.io/zhipu-mermaid-theme/">打开在线编辑器</a> ·
    <a href="https://jeoitim.github.io/zhipu-mermaid-theme/demo/?lang=zh">更多样式（Gallery）</a>
  </p>
</div>

---

**Crisp Mermaid**（`crisp-mermaid`）集成了可独立复用的 Mermaid 主题包与轻量的浏览器在线编辑器。柔和色块、利落的 `1.5px` 描边、舒展的排版与协调的亮/暗双色配色，让图表开箱即干净易读。

## 效果预览

<table>
  <tr>
    <td align="center" width="50%">
      <strong>浅色模式</strong><br />
      <img src="./docs/assets/editor-preview.png" alt="Crisp Mermaid 浅色模式编辑器预览" width="100%" />
    </td>
    <td align="center" width="50%">
      <strong>暗色模式</strong><br />
      <img src="./docs/assets/dark-mode-showcase.png" alt="Crisp Mermaid 暗色模式与甘特图预览" width="100%" />
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <strong>响应式竖版 Timeline</strong><br />
      <img src="./docs/assets/timeline-vertical.png" alt="Crisp Mermaid 竖版 Timeline" width="240" />
    </td>
    <td align="center" width="50%">
      <strong>优化版 Gantt 甘特图</strong><br />
      <img src="./docs/assets/gantt-showcase.png" alt="Crisp Mermaid 优化版 Gantt 甘特图" width="100%" />
    </td>
  </tr>
</table>

<p align="center">
  更多图表样式可前往 <a href="https://jeoitim.github.io/zhipu-mermaid-theme/demo/?lang=zh"><strong>Gallery</strong></a> 查看。
</p>

## 特性亮点

- **清爽图表主题**：柔和底色搭配清晰描边、友好中文排版与协调的亮/暗双色模式，覆盖常用 Mermaid 图表。
- **响应式 Timeline 渲染**：无需 `TD` 指令即可自动切换移动端竖版卡片；桌面端按容器宽度自动测宽折行（兼容中文逐字换行）；支持冒号归一化、`:` 多事件续行，以及多行标题与 section 的动态间距计算。
- **Gantt 甘特图增强**：统一圆角任务条、优化内外间距与网格线层次、补齐亮/暗模式下 `done` / `active` / `crit` 的文字对比度、自动隐藏越界的今日参考线，并升级至 Mermaid `12.4.1`（支持 `%startdate`、`%enddate`、`%duration` 占位符）。
- **极简在线编辑器**：内置 CodeMirror 6 语法高亮、原生右键菜单、首行类型自动识别与 16 类常用示例。
- **交互式画布**：支持滚轮/双指缩放、拖拽平移、一键适应画布、全屏预览、可调分栏及仅对 Timeline 生效的渲染宽度调节。
- **纯本地导出与分享**：支持浏览器本地导出 SVG、PNG（自动 2× 或自定义宽度）及 `.mmd` 源码，复制 SVG/源码与生成编码分享链接。

## 支持的图表

Timeline、Flowchart、Sequence、Class、State、ER、Gantt、Pie、Journey、Git Graph、Mindmap、Quadrant、XY Chart、Requirement、Kanban 与 Block。

## 快速上手

```bash
pnpm install
pnpm dev
```

开发服务器会自动选用空闲随机端口，避免本地端口冲突。运行 `pnpm build` 可同时构建独立主题库（`dist/crisp-mermaid.js`）与 GitHub Pages 站点（`dist-demo/`）。

## 作为独立主题包使用

```js
import mermaid from "mermaid";
import {
  initializeCrispMermaid,
  renderCrispMermaid,
} from "crisp-mermaid"; // 或 "./src/crisp-mermaid-theme.js"

initializeCrispMermaid(mermaid);

await renderCrispMermaid(mermaid, container, source, {
  layout: "auto",
  width: 480,
  mode: "light", // "light" | "dark"
});
```

- `width` 仅用于判断 Timeline 采用桌面横向还是移动竖版布局，不会改变其他图表的渲染尺寸。
- 传入 `mode: "dark"` 时，会在输出 SVG 上标记 `data-crisp-mode="dark"`，独立引入主题包时无需在 `<html>` 上设置 `data-theme="dark"` 即可生效。
- 为兼容早期调用方，旧版 `zhipu*` 导出（如 `initializeZhipuMermaid`、`renderZhipuMermaid`）仍作为别名保留。

## 目录结构

```text
crisp-mermaid/
├── .github/workflows/deploy-pages.yml
├── demo/
│   └── index.html
├── docs/assets/
│   ├── editor-preview.png
│   ├── timeline-vertical.png
│   ├── gantt-showcase.png
│   └── dark-mode-showcase.png
├── public/icons/
│   └── crisp-mermaid.svg
├── scripts/
│   └── vite-random-port.mjs
├── src/
│   ├── crisp-mermaid-theme.js
│   ├── gallery-i18n.js
│   ├── gallery.css
│   ├── gallery.js
│   ├── language.js
│   ├── main.js
│   └── style.css
├── index.html
├── package.json
├── pnpm-lock.yaml
├── vite.config.js
└── vite.lib.config.js
```

## 许可证

项目采用 [MIT 许可证](LICENSE)。第三方依赖声明见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

## 鸣谢与说明

基于 [Mermaid](https://mermaid.js.org/)（`12.4.1`）构建，编辑器交互参考 Mermaid Live Editor。本项目最初源自一次独立的 clean-room 主题重构实验，现已演进为独立的简洁 Mermaid 主题包与在线编辑器 **Crisp Mermaid**。
