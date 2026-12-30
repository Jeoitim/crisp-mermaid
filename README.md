<div align="center">
  <img src="./public/icons/crisp-mermaid.svg" width="84" height="84" alt="Crisp Mermaid logo" />
  <h1>Crisp Mermaid</h1>
  <p><strong>A clean Mermaid theme package and minimalist live editor — sharp strokes, soft palettes, zero clutter.</strong></p>

  <p>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-0ea5e9.svg" alt="License: MIT" /></a>
    <a href="https://github.com/Jeoitim/zhipu-mermaid-theme/actions/workflows/deploy-pages.yml"><img src="https://github.com/Jeoitim/zhipu-mermaid-theme/actions/workflows/deploy-pages.yml/badge.svg" alt="Deploy demo to GitHub Pages" /></a>
  </p>

  <p>
    <a href="README.zh.md">中文</a> ·
    <a href="https://jeoitim.github.io/zhipu-mermaid-theme/">Open Live Editor</a> ·
    <a href="https://jeoitim.github.io/zhipu-mermaid-theme/demo/?lang=en">More Styles (Gallery)</a>
  </p>
</div>

---

**Crisp Mermaid** (`crisp-mermaid`) pairs a standalone Mermaid theme library with a lightweight browser editor. Soft fills, crisp `1.5px` strokes, balanced spacing, and matched light/dark palettes keep every diagram clean and easy to read right out of the box.

## Preview

<table>
  <tr>
    <td align="center" width="50%">
      <strong>Light Mode</strong><br />
      <img src="./docs/assets/editor-preview.png" alt="Crisp Mermaid light mode editor preview" width="100%" />
    </td>
    <td align="center" width="50%">
      <strong>Dark Mode</strong><br />
      <img src="./docs/assets/dark-mode-showcase.png" alt="Crisp Mermaid dark mode editor with Gantt chart" width="100%" />
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <strong>Responsive Vertical Timeline</strong><br />
      <img src="./docs/assets/timeline-vertical.png" alt="Crisp Mermaid vertical Timeline" width="240" />
    </td>
    <td align="center" width="50%">
      <strong>Enhanced Gantt Chart</strong><br />
      <img src="./docs/assets/gantt-showcase.png" alt="Crisp Mermaid enhanced Gantt chart" width="100%" />
    </td>
  </tr>
</table>

<p align="center">
  More diagram styles are available in the <a href="https://jeoitim.github.io/zhipu-mermaid-theme/demo/?lang=en"><strong>Gallery</strong></a>.
</p>

## Features

- **Clean Diagram Theme**: Soft pastel fills, sharp borders, CJK-friendly typography, and matched light & dark palettes across common Mermaid diagram types.
- **Responsive Timeline Renderer**: Switches to vertical cards on narrow widths without needing `TD`, wraps long desktop labels, normalizes extra colons, supports multi-event `:` continuations, and dynamically spaces multi-line titles and sections.
- **Enhanced Gantt Charts**: Rounded task bars, balanced spacing, softened grid lines, clear `done` / `active` / `crit` text contrast in both light and dark modes, automatic cleanup of out-of-range today markers, and Mermaid `12.4.1` support (including `%startdate`, `%enddate`, and `%duration` placeholders).
- **Minimalist Live Editor**: CodeMirror 6 with syntax highlighting, native context menus, automatic diagram detection, and 16 built-in examples.
- **Interactive Canvas**: Pan and zoom with wheel, pinch, or toolbar, fit-to-canvas, fullscreen preview, resizable split panes, and a Timeline-only render-width control.
- **Local-First Exports & Sharing**: Export SVG, PNG (2× auto or custom width), and `.mmd` source, copy SVG/source, or generate shareable source-encoded links entirely in your browser.

## Supported Diagrams

Timeline, Flowchart, Sequence, Class, State, ER, Gantt, Pie, Journey, Git Graph, Mindmap, Quadrant, XY Chart, Requirement, Kanban, and Block.

## Quick Start

```bash
pnpm install
pnpm dev
```

The dev server picks a random free local port to avoid collisions. Run `pnpm build` to build both the standalone theme library (`dist/crisp-mermaid.js`) and the GitHub Pages app (`dist-demo/`).

## Standalone Theme Package Usage

```js
import mermaid from "mermaid";
import {
  initializeCrispMermaid,
  renderCrispMermaid,
} from "crisp-mermaid"; // or "./src/crisp-mermaid-theme.js"

initializeCrispMermaid(mermaid);

await renderCrispMermaid(mermaid, container, source, {
  layout: "auto",
  width: 480,
  mode: "light", // "light" | "dark"
});
```

- `width` determines when Timeline switches between desktop horizontal and mobile vertical layouts; it does not resize other diagram types.
- `mode: "dark"` applies dark palette styling directly to the rendered SVG (`data-crisp-mode="dark"`), so standalone usage works even without setting `data-theme="dark"` on `<html>`.
- Earlier `zhipu*` exports (`initializeZhipuMermaid`, `renderZhipuMermaid`, etc.) remain exported as aliases for backward compatibility.

## Project Structure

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

## License

Released under the [MIT License](LICENSE). Third-party notices are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Credits

Built with [Mermaid](https://mermaid.js.org/) (`12.4.1`). Editor interactions draw inspiration from Mermaid Live Editor. This project began as an independent clean-room theme reconstruction experiment and has since evolved into Crisp Mermaid, a standalone theme package and minimalist live editor.
