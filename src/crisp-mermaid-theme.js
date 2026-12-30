/**
 * Crisp Mermaid — A clean, balanced Mermaid theme package with enhanced
 * responsive Timeline rendering, polished Gantt charts, and coordinated
 * light & dark palettes.
 *
 * Usage:
 *   import mermaid from "mermaid";
 *   import { initializeCrispMermaid, renderCrispMermaid } from "crisp-mermaid";
 *   initializeCrispMermaid(mermaid);
 *   await renderCrispMermaid(mermaid, container, source, { mode: "light" });
 */

export const crispPalette = {
  backgrounds: ["#DBEAFE", "#DCFCE7", "#FEF3C7", "#FCE7F3", "#EDE9FE", "#CFFAFE"],
  borders: ["#3B82F6", "#22C55E", "#F59E0B", "#EC4899", "#8B5CF6", "#06B6D4"],
  text: ["#1E40AF", "#15803D", "#92400E", "#9F1239", "#6D28D9", "#0E7490"],
  title: "#0F172A",
  body: "#475569",
  grid: "#E5E7EB",
  line: "#64748B",
  connector: "#CBD5E1",
};

export const crispDarkPalette = {
  backgrounds: ["#172554", "#052E16", "#451A03", "#500724", "#2E1065", "#083344"],
  borders: ["#60A5FA", "#4ADE80", "#FBBF24", "#F472B6", "#A78BFA", "#22D3EE"],
  text: ["#BFDBFE", "#BBF7D0", "#FDE68A", "#FBCFE8", "#DDD6FE", "#A5F3FC"],
  title: "#F8FAFC",
  body: "#CBD5E1",
  grid: "#334155",
  line: "#94A3B8",
  connector: "#475569",
};

const [blueBg, greenBg, amberBg, pinkBg, violetBg, cyanBg] = crispPalette.backgrounds;
const [blue, green, amber, pink, violet, cyan] = crispPalette.borders;
const [blueText, greenText, amberText, pinkText, violetText, cyanText] = crispPalette.text;

const themeVariables = {
  primaryColor: blueBg,
  primaryBorderColor: blue,
  primaryTextColor: blueText,
  secondaryColor: violetBg,
  secondaryBorderColor: violet,
  secondaryTextColor: violetText,
  tertiaryColor: cyanBg,
  tertiaryBorderColor: cyan,
  tertiaryTextColor: cyanText,
  lineColor: crispPalette.line,
  textColor: crispPalette.title,
  titleColor: crispPalette.title,
  edgeLabelBackground: "#F1F5F9",
  fontSize: "14px",
  background: "#FFFFFF",
  mainBkg: blueBg,
  nodeBorder: blue,
  nodeTextColor: blueText,
  clusterBkg: "#F8FAFC",
  clusterBorder: crispPalette.grid,
  errorBkgColor: pinkBg,
  errorTextColor: pinkText,
  noteBkgColor: amberBg,
  noteBorderColor: amber,
  noteTextColor: amberText,

  actorBkg: blueBg,
  actorBorder: blue,
  actorTextColor: blueText,
  actorLineColor: crispPalette.connector,
  signalColor: crispPalette.line,
  signalTextColor: crispPalette.body,
  labelBoxBkgColor: violetBg,
  labelBoxBorderColor: violet,
  labelTextColor: violetText,
  loopTextColor: violetText,
  activationBkgColor: cyanBg,
  activationBorderColor: cyan,
  sequenceNumberColor: "#FFFFFF",

  sectionBkgColor: "#F8FAFC",
  altSectionBkgColor: "#FFFFFF",
  sectionBkgColor2: "#F1F5F9",
  taskBkgColor: blueBg,
  taskBorderColor: blue,
  taskTextColor: crispPalette.title,
  taskTextDarkColor: crispPalette.title,
  taskTextLightColor: crispPalette.title,
  taskTextOutsideColor: crispPalette.body,
  taskTextClickableColor: blueText,
  activeTaskBkgColor: amberBg,
  activeTaskBorderColor: amber,
  activeTaskTextColor: amberText,
  doneTaskBkgColor: greenBg,
  doneTaskBorderColor: green,
  doneTaskTextColor: greenText,
  critBkgColor: pinkBg,
  critBorderColor: pink,
  critTextColor: pinkText,
  gridColor: crispPalette.grid,
  todayLineColor: pink,
  numberSectionStyles: 2,

  git0: blue, git1: green, git2: amber, git3: pink,
  git4: violet, git5: cyan, git6: blue, git7: green,
  gitBranchLabel0: "#FFFFFF",
  gitBranchLabel1: "#14532D",
  gitBranchLabel2: "#78350F",
  gitBranchLabel3: "#FFFFFF",
  gitBranchLabel4: "#FFFFFF",
  gitBranchLabel5: "#164E63",
  gitBranchLabel6: "#FFFFFF",
  gitBranchLabel7: "#14532D",
  commitLabelColor: crispPalette.body,
  commitLabelBackground: "#F1F5F9",
  tagLabelColor: blueText,
  tagLabelBackground: blueBg,
  tagLabelBorder: blue,

  pie1: blue, pie2: green, pie3: amber, pie4: pink,
  pie5: violet, pie6: cyan, pie7: blueText, pie8: violetText,
  pieTitleTextColor: crispPalette.title,
  pieSectionTextColor: "#FFFFFF",
  pieLegendTextColor: crispPalette.body,
  pieStrokeColor: "#FFFFFF",
  pieStrokeWidth: "1px",
  pieOuterStrokeColor: "#FFFFFF",
  pieOuterStrokeWidth: "0px",

  attributeBackgroundColorOdd: "#FFFFFF",
  attributeBackgroundColorEven: "#F8FAFC",
  fillType0: blueBg, fillType1: greenBg, fillType2: amberBg, fillType3: pinkBg,
  fillType4: violetBg, fillType5: cyanBg, fillType6: blueBg, fillType7: greenBg,
  quadrant1Fill: blueBg,
  quadrant2Fill: greenBg,
  quadrant3Fill: amberBg,
  quadrant4Fill: violetBg,
  quadrant1TextFill: blueText,
  quadrant2TextFill: greenText,
  quadrant3TextFill: amberText,
  quadrant4TextFill: violetText,
  quadrantPointFill: blue,
  quadrantPointTextFill: crispPalette.title,
  quadrantXAxisTextFill: crispPalette.body,
  quadrantYAxisTextFill: crispPalette.body,
  quadrantTitleFill: crispPalette.title,
  quadrantInternalBorderStrokeFill: crispPalette.connector,
  quadrantExternalBorderStrokeFill: "#94A3B8",

  xyChart: {
    backgroundColor: "transparent",
    titleColor: crispPalette.title,
    xAxisTitleColor: crispPalette.body,
    xAxisLabelColor: crispPalette.body,
    xAxisTickColor: crispPalette.connector,
    xAxisLineColor: crispPalette.connector,
    yAxisTitleColor: crispPalette.body,
    yAxisLabelColor: crispPalette.body,
    yAxisTickColor: crispPalette.connector,
    yAxisLineColor: crispPalette.connector,
    plotColorPalette: crispPalette.borders.join(","),
  },
};

for (let index = 0; index < 24; index += 1) {
  themeVariables[`cScale${index}`] = crispPalette.backgrounds[index % 6];
  themeVariables[`cScaleLabel${index}`] = crispPalette.text[index % 6];
  themeVariables[`cScaleInv${index}`] = crispPalette.connector;
}

const darkThemeVariables = {
  ...themeVariables,
  darkMode: true,
  background: "#0F1117",
  primaryColor: crispDarkPalette.backgrounds[0],
  primaryBorderColor: crispDarkPalette.borders[0],
  primaryTextColor: crispDarkPalette.text[0],
  secondaryColor: crispDarkPalette.backgrounds[4],
  secondaryBorderColor: crispDarkPalette.borders[4],
  secondaryTextColor: crispDarkPalette.text[4],
  tertiaryColor: crispDarkPalette.backgrounds[5],
  tertiaryBorderColor: crispDarkPalette.borders[5],
  tertiaryTextColor: crispDarkPalette.text[5],
  lineColor: crispDarkPalette.line,
  textColor: crispDarkPalette.title,
  titleColor: crispDarkPalette.title,
  edgeLabelBackground: "#171A22",
  mainBkg: crispDarkPalette.backgrounds[0],
  nodeBorder: crispDarkPalette.borders[0],
  nodeTextColor: crispDarkPalette.text[0],
  clusterBkg: "#171A22",
  clusterBorder: crispDarkPalette.grid,
  errorBkgColor: crispDarkPalette.backgrounds[3],
  errorTextColor: crispDarkPalette.text[3],
  noteBkgColor: crispDarkPalette.backgrounds[2],
  noteBorderColor: crispDarkPalette.borders[2],
  noteTextColor: crispDarkPalette.text[2],
  actorBkg: crispDarkPalette.backgrounds[0],
  actorBorder: crispDarkPalette.borders[0],
  actorTextColor: crispDarkPalette.text[0],
  actorLineColor: crispDarkPalette.connector,
  signalColor: crispDarkPalette.line,
  signalTextColor: crispDarkPalette.body,
  labelBoxBkgColor: crispDarkPalette.backgrounds[4],
  labelBoxBorderColor: crispDarkPalette.borders[4],
  labelTextColor: crispDarkPalette.text[4],
  loopTextColor: crispDarkPalette.text[4],
  activationBkgColor: crispDarkPalette.backgrounds[5],
  activationBorderColor: crispDarkPalette.borders[5],
  sectionBkgColor: "#171A22",
  altSectionBkgColor: "#0F1117",
  sectionBkgColor2: "#1D212B",
  taskBkgColor: crispDarkPalette.backgrounds[0],
  taskBorderColor: crispDarkPalette.borders[0],
  taskTextColor: crispDarkPalette.title,
  taskTextDarkColor: crispDarkPalette.title,
  taskTextLightColor: crispDarkPalette.title,
  taskTextOutsideColor: crispDarkPalette.body,
  taskTextClickableColor: crispDarkPalette.text[0],
  activeTaskBkgColor: crispDarkPalette.backgrounds[2],
  activeTaskBorderColor: crispDarkPalette.borders[2],
  activeTaskTextColor: crispDarkPalette.text[2],
  doneTaskBkgColor: crispDarkPalette.backgrounds[1],
  doneTaskBorderColor: crispDarkPalette.borders[1],
  doneTaskTextColor: crispDarkPalette.text[1],
  critBkgColor: crispDarkPalette.backgrounds[3],
  critBorderColor: crispDarkPalette.borders[3],
  critTextColor: crispDarkPalette.text[3],
  gridColor: crispDarkPalette.grid,
  todayLineColor: crispDarkPalette.borders[3],
  git0: crispDarkPalette.borders[0], git1: crispDarkPalette.borders[1],
  git2: crispDarkPalette.borders[2], git3: crispDarkPalette.borders[3],
  git4: crispDarkPalette.borders[4], git5: crispDarkPalette.borders[5],
  git6: crispDarkPalette.borders[0], git7: crispDarkPalette.borders[1],
  gitBranchLabel0: "#0F172A", gitBranchLabel1: "#052E16",
  gitBranchLabel2: "#451A03", gitBranchLabel3: "#500724",
  gitBranchLabel4: "#2E1065", gitBranchLabel5: "#083344",
  commitLabelColor: crispDarkPalette.body,
  commitLabelBackground: "#171A22",
  tagLabelColor: crispDarkPalette.text[0],
  tagLabelBackground: crispDarkPalette.backgrounds[0],
  tagLabelBorder: crispDarkPalette.borders[0],
  pie1: crispDarkPalette.borders[0], pie2: crispDarkPalette.borders[1],
  pie3: crispDarkPalette.borders[2], pie4: crispDarkPalette.borders[3],
  pie5: crispDarkPalette.borders[4], pie6: crispDarkPalette.borders[5],
  pie7: crispDarkPalette.text[0], pie8: crispDarkPalette.text[4],
  pieTitleTextColor: crispDarkPalette.title,
  pieLegendTextColor: crispDarkPalette.body,
  pieStrokeColor: "#0F1117",
  pieOuterStrokeColor: "#0F1117",
  attributeBackgroundColorOdd: "#0F1117",
  attributeBackgroundColorEven: "#171A22",
  fillType0: crispDarkPalette.backgrounds[0], fillType1: crispDarkPalette.backgrounds[1],
  fillType2: crispDarkPalette.backgrounds[2], fillType3: crispDarkPalette.backgrounds[3],
  fillType4: crispDarkPalette.backgrounds[4], fillType5: crispDarkPalette.backgrounds[5],
  fillType6: crispDarkPalette.backgrounds[0], fillType7: crispDarkPalette.backgrounds[1],
  quadrant1Fill: crispDarkPalette.backgrounds[0],
  quadrant2Fill: crispDarkPalette.backgrounds[1],
  quadrant3Fill: crispDarkPalette.backgrounds[2],
  quadrant4Fill: crispDarkPalette.backgrounds[4],
  quadrant1TextFill: crispDarkPalette.text[0],
  quadrant2TextFill: crispDarkPalette.text[1],
  quadrant3TextFill: crispDarkPalette.text[2],
  quadrant4TextFill: crispDarkPalette.text[4],
  quadrantPointFill: crispDarkPalette.borders[0],
  quadrantPointTextFill: crispDarkPalette.title,
  quadrantXAxisTextFill: crispDarkPalette.body,
  quadrantYAxisTextFill: crispDarkPalette.body,
  quadrantTitleFill: crispDarkPalette.title,
  quadrantInternalBorderStrokeFill: crispDarkPalette.connector,
  quadrantExternalBorderStrokeFill: crispDarkPalette.line,
  xyChart: {
    backgroundColor: "transparent",
    titleColor: crispDarkPalette.title,
    xAxisTitleColor: crispDarkPalette.body,
    xAxisLabelColor: crispDarkPalette.body,
    xAxisTickColor: crispDarkPalette.connector,
    xAxisLineColor: crispDarkPalette.connector,
    yAxisTitleColor: crispDarkPalette.body,
    yAxisLabelColor: crispDarkPalette.body,
    yAxisTickColor: crispDarkPalette.connector,
    yAxisLineColor: crispDarkPalette.connector,
    plotColorPalette: crispDarkPalette.borders.join(","),
  },
};

for (let index = 0; index < 24; index += 1) {
  darkThemeVariables[`cScale${index}`] = crispDarkPalette.backgrounds[index % 6];
  darkThemeVariables[`cScaleLabel${index}`] = crispDarkPalette.text[index % 6];
  darkThemeVariables[`cScaleInv${index}`] = crispDarkPalette.connector;
}

export const crispMermaidConfig = {
  startOnLoad: false,
  theme: "base",
  themeVariables,
  flowchart: {
    padding: 22,
    nodeSpacing: 45,
    rankSpacing: 55,
    curve: "basis",
    htmlLabels: false,
  },
  suppressErrorRendering: false,
  sequence: { mirrorActors: false, messageAlign: "center" },
  gantt: {
    titleTopMargin: 28,
    barHeight: 26,
    barGap: 8,
    topPadding: 50,
    leftPadding: 84,
    rightPadding: 44,
    gridLineStartPadding: 36,
    fontSize: 13,
    sectionFontSize: 13,
    numberSectionStyles: 2,
  },
  mindmap: { padding: 14, useMaxWidth: false },
  fontFamily: '"PingFang SC", "Microsoft YaHei", "trebuchet ms", sans-serif',
};

export const crispDarkMermaidConfig = {
  ...crispMermaidConfig,
  darkMode: true,
  themeVariables: darkThemeVariables,
};

export const crispBrandCss = `
svg[id] .mindmap-edges .edge,
svg[id] .edge.section-edge- {
  stroke: ${crispPalette.connector} !important;
  stroke-width: 1.5px !important;
  stroke-dasharray: none !important;
  stroke-linecap: round !important;
}
svg[id] .node-line- { stroke: transparent !important; }

svg[id] .section-root .node-bkg,
svg[id] .section-root .label-container {
  fill: ${blueBg} !important;
  stroke: ${blue} !important;
  stroke-width: 1.5px !important;
}
svg[id] .section-root .nodeLabel {
  color: ${blueText} !important;
  font-weight: 700 !important;
}
${crispPalette.backgrounds.map((background, index) => `
svg[id] .section-${index} .node-bkg,
svg[id] .section-${index + 6} .node-bkg {
  fill: ${background} !important;
  stroke: ${crispPalette.borders[index]} !important;
  stroke-width: 1.5px !important;
}
svg[id] .section-${index} .nodeLabel,
svg[id] .section-${index + 6} .nodeLabel {
  color: ${crispPalette.text[index]} !important;
  font-weight: 600 !important;
}`).join("")}
html[data-theme="dark"] svg[id] .mindmap-edges .edge,
html[data-theme="dark"] svg[id] .edge.section-edge-,
svg[data-crisp-mode="dark"] .mindmap-edges .edge,
svg[data-crisp-mode="dark"] .edge.section-edge- {
  stroke: ${crispDarkPalette.connector} !important;
}
html[data-theme="dark"] svg[id] .section-root .node-bkg,
html[data-theme="dark"] svg[id] .section-root .label-container,
svg[data-crisp-mode="dark"] .section-root .node-bkg,
svg[data-crisp-mode="dark"] .section-root .label-container {
  fill: ${crispDarkPalette.backgrounds[0]} !important;
  stroke: ${crispDarkPalette.borders[0]} !important;
}
html[data-theme="dark"] svg[id] .section-root .nodeLabel,
svg[data-crisp-mode="dark"] .section-root .nodeLabel {
  color: ${crispDarkPalette.text[0]} !important;
}
${crispDarkPalette.backgrounds.map((background, index) => `
html[data-theme="dark"] svg[id] .section-${index} .node-bkg,
html[data-theme="dark"] svg[id] .section-${index + 6} .node-bkg,
svg[data-crisp-mode="dark"] .section-${index} .node-bkg,
svg[data-crisp-mode="dark"] .section-${index + 6} .node-bkg {
  fill: ${background} !important;
  stroke: ${crispDarkPalette.borders[index]} !important;
}
html[data-theme="dark"] svg[id] .section-${index} .nodeLabel,
html[data-theme="dark"] svg[id] .section-${index + 6} .nodeLabel,
svg[data-crisp-mode="dark"] .section-${index} .nodeLabel,
svg[data-crisp-mode="dark"] .section-${index + 6} .nodeLabel {
  color: ${crispDarkPalette.text[index]} !important;
}
`).join("")}`;

function ensureBrandCss() {
  if (typeof document === "undefined") return;
  if (!document.getElementById("crisp-mermaid-css")) {
    const style = document.createElement("style");
    style.id = "crisp-mermaid-css";
    style.textContent = crispBrandCss;
    document.head.appendChild(style);
  }
}

export function initializeCrispMermaid(mermaid) {
  mermaid.initialize(crispMermaidConfig);
  ensureBrandCss();
}

export function normalizeTimelineColons(source) {
  if (!source.trim().startsWith("timeline")) return source;
  return source.split("\n").map((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith(":") || line.includes("title") || line.includes("section")) return line;
    const parts = line.split(":");
    return parts.length > 2 ? `${parts.shift()}:${parts.join("：")}` : line;
  }).join("\n");
}

let timelineMeasureContext;
let mermaidRenderQueue = Promise.resolve();

function renderMermaidSerially(mermaid, id, input, config = crispMermaidConfig) {
  const task = mermaidRenderQueue.then(() => {
    mermaid.initialize(config);
    return mermaid.render(id, input);
  });
  mermaidRenderQueue = task.catch(() => undefined);
  return task;
}

function measureTimelineText(text, fontSize = 16, fontWeight = 400) {
  if (!timelineMeasureContext) timelineMeasureContext = document.createElement("canvas").getContext("2d");
  timelineMeasureContext.font = `${fontWeight} ${fontSize}px ${crispMermaidConfig.fontFamily}`;
  return timelineMeasureContext.measureText(text).width;
}

function wrapTimelineText(text, maxWidth, fontSize = 16, fontWeight = 400) {
  const forcedLines = String(text).split(/<br\s*\/?>/gi);
  if (forcedLines.length > 1) {
    return forcedLines.flatMap((line) => (
      line ? wrapTimelineText(line, maxWidth, fontSize, fontWeight) : [""]
    ));
  }
  if (!text || measureTimelineText(text, fontSize, fontWeight) <= maxWidth) return [text];
  const tokens = text.match(/\s+|[\u2E80-\u9FFF\uF900-\uFAFF\uFF00-\uFFEF]|[^\s\u2E80-\u9FFF\uF900-\uFAFF\uFF00-\uFFEF]+/g) || [];
  const lines = [];
  let current = "";
  for (const token of tokens) {
    const value = /^\s+$/.test(token) ? " " : token;
    const candidate = `${current}${value}`.trimEnd();
    if (current && value !== " " && measureTimelineText(candidate, fontSize, fontWeight) > maxWidth) {
      lines.push(current.trim());
      current = value.trimStart();
    } else {
      current += value;
    }
  }
  if (current.trim()) lines.push(current.trim());
  return lines.length ? lines : [text];
}

function parseTimelineSource(source) {
  const parsed = { title: "", sections: [] };
  let section = null;
  for (const rawLine of source.split("\n")) {
    const line = rawLine.trim();
    if (!line || line.startsWith("%%") || line.startsWith("#") || /^timeline(?:\s+TD)?$/i.test(line)) continue;
    if (/^title\s+/i.test(line)) {
      parsed.title = line.replace(/^title\s+/i, "").trim();
      continue;
    }
    if (/^section\s+/i.test(line)) {
      section = { title: line.replace(/^section\s+/i, "").trim(), events: [] };
      parsed.sections.push(section);
      continue;
    }
    if (!section) {
      section = { title: "", events: [] };
      parsed.sections.push(section);
    }
    if (line.startsWith(":") && section.events.length > 0) {
      const continuation = line.slice(1).trim();
      if (continuation) {
        const previous = section.events[section.events.length - 1];
        previous.description = previous.description
          ? `${previous.description}<br>${continuation}`
          : continuation;
      }
      continue;
    }
    const colon = line.indexOf(":");
    section.events.push(colon < 0
      ? { title: line, description: "" }
      : { title: line.slice(0, colon).trim(), description: line.slice(colon + 1).trim() });
  }
  return parsed;
}

function prepareDesktopTimeline(source, containerWidth) {
  const normalized = normalizeTimelineColons(source)
    .replace(/^(\s*timeline)\s+TD\b/im, "$1");
  const parsed = parseTimelineSource(normalized);
  const eventCount = Math.max(1, parsed.sections.reduce((sum, section) => sum + section.events.length, 0));
  const laneWidth = Math.max(112, Math.min(190, (Math.max(containerWidth, 480) - 80) / eventCount));
  let sectionIndex = -1;
  return normalized.split("\n").map((rawLine) => {
    const line = rawLine.trim();
    if (/^section\s+/i.test(line)) {
      sectionIndex += 1;
      const section = parsed.sections[sectionIndex];
      const maxWidth = Math.max(laneWidth - 18, laneWidth * Math.max(1, section?.events.length || 1) - 18);
      const value = line.replace(/^section\s+/i, "");
      return rawLine.replace(value, wrapTimelineText(value, maxWidth, 16, 600).join("<br>"));
    }
    if (!line || /^timeline\b/i.test(line) || /^title\s+/i.test(line) || line.startsWith("%%") || line.startsWith("#")) return rawLine;
    const colon = rawLine.indexOf(":");
    if (colon < 0) return rawLine;
    const left = rawLine.slice(0, colon);
    const right = rawLine.slice(colon + 1);
    const indent = left.match(/^\s*/)?.[0] || "";
    const wrappedLeft = left.trim()
      ? wrapTimelineText(left.trim(), laneWidth - 20, 16, 600).join("<br>")
      : "";
    const wrappedRight = wrapTimelineText(right.trim(), laneWidth - 20, 16, 400).join("<br>");
    return `${indent}${wrappedLeft} : ${wrappedRight}`;
  }).join("\n");
}

function svgNode(name, attributes = {}) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", name);
  Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
  return node;
}

function appendSvgText(svg, { x, y, lines, fill, size, weight = 400, anchor = "start", lineHeight = size * 1.35 }) {
  const text = svgNode("text", {
    x, y, fill, "font-size": size, "font-weight": weight,
    "text-anchor": anchor, "font-family": crispMermaidConfig.fontFamily,
  });
  lines.forEach((line, index) => {
    const span = svgNode("tspan", { x, dy: index === 0 ? 0 : lineHeight });
    span.textContent = line;
    text.appendChild(span);
  });
  svg.appendChild(text);
  return text;
}

export function renderMobileTimeline(container, source, options = {}) {
  const dark = options.mode === "dark";
  const palette = options.palette || (dark ? crispDarkPalette : crispPalette);
  const parsed = parseTimelineSource(normalizeTimelineColons(source));
  const width = Math.max(320, Math.floor(options.width || container.clientWidth || 420));
  const lineX = width < 390 ? 34 : 44;
  const cardX = lineX + 40;
  const cardWidth = width - cardX - 14;
  const svg = svgNode("svg", { width: "100%", role: "img", "aria-label": parsed.title || "Timeline" });
  svg.style.display = "block";
  svg.style.height = "auto";
  svg.dataset.mmdTimeline = "mobile";
  svg.dataset.crispMode = dark ? "dark" : "light";

  let y = 48;
  if (parsed.title) {
    const titleLines = wrapTimelineText(parsed.title, width - 56, 26, 700);
    appendSvgText(svg, {
      x: width / 2, y, lines: titleLines,
      fill: palette.title, size: 26, weight: 700, anchor: "middle", lineHeight: 34,
    });
    y += titleLines.length * 34 + 34;
  }
  const vertical = svgNode("line", {
    x1: lineX, x2: lineX, y1: y, y2: y,
    stroke: palette.connector, "stroke-width": 2,
  });
  svg.appendChild(vertical);
  let lastY = y;

  parsed.sections.forEach((section, sectionIndex) => {
    const paletteIndex = sectionIndex % palette.backgrounds.length;
    const background = palette.backgrounds[paletteIndex];
    const border = palette.borders[paletteIndex];
    const textColor = palette.text[paletteIndex];
    const ringY = y + 14;
    svg.appendChild(svgNode("circle", {
      cx: lineX, cy: ringY, r: 11, fill: dark ? "#0F1117" : "#FFFFFF", stroke: border, "stroke-width": 4,
    }));
    const sectionTitleLines = section.title ? wrapTimelineText(section.title, cardWidth, 20, 700) : [];
    if (sectionTitleLines.length) {
      appendSvgText(svg, {
        x: cardX, y: ringY + 7, lines: sectionTitleLines,
        fill: textColor, size: 20, weight: 700, lineHeight: 27,
      });
    }
    y = ringY + Math.max(42, sectionTitleLines.length * 27 + 16);

    section.events.forEach((event) => {
      const titleLines = wrapTimelineText(event.title, cardWidth - 34, 18, 700);
      const descriptionLines = event.description
        ? wrapTimelineText(event.description, cardWidth - 34, 16, 400)
        : [];
      const cardHeight = Math.max(86, 28 + titleLines.length * 24 + descriptionLines.length * 22);
      const centerY = y + cardHeight / 2;
      svg.appendChild(svgNode("line", {
        x1: lineX + 6, x2: cardX, y1: centerY, y2: centerY,
        stroke: palette.connector, "stroke-width": 2,
      }));
      svg.appendChild(svgNode("circle", { cx: lineX, cy: centerY, r: 6, fill: border }));
      svg.appendChild(svgNode("rect", {
        x: cardX, y, width: cardWidth, height: cardHeight, rx: 12, ry: 12,
        fill: background, stroke: border, "stroke-width": 2,
      }));
      const titleY = y + 30;
      appendSvgText(svg, {
        x: cardX + 17, y: titleY, lines: titleLines,
        fill: textColor, size: 18, weight: 700, lineHeight: 24,
      });
      if (descriptionLines.length) {
        appendSvgText(svg, {
          x: cardX + 17, y: titleY + titleLines.length * 24 + 2, lines: descriptionLines,
          fill: palette.body, size: 16, lineHeight: 22,
        });
      }
      lastY = centerY;
      y += cardHeight + 16;
    });
    y += 22;
  });

  vertical.setAttribute("y2", Math.max(lastY + 34, y - 18));
  const height = Math.ceil(y + 12);
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.setAttribute("height", height);
  container.replaceChildren(svg);
  container.style.overflowX = "";
  return svg;
}

function replaceFilledPathsWithCards(svg, palette = crispPalette) {
  const borderMap = new Map();
  palette.backgrounds.forEach((background, index) => {
    borderMap.set(background.toUpperCase(), palette.borders[index]);
    const value = Number.parseInt(background.slice(1), 16);
    borderMap.set(`rgb(${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255})`, palette.borders[index]);
  });

  svg.querySelectorAll("path").forEach((path) => {
    const style = getComputedStyle(path);
    if (!style.fill || style.fill === "none" || style.fill === "rgba(0, 0, 0, 0)") return;
    let box;
    try { box = path.getBBox(); } catch { return; }
    if (box.width < 10 || box.height < 10) return;

    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    rect.setAttribute("x", box.x);
    rect.setAttribute("y", box.y);
    rect.setAttribute("width", box.width);
    rect.setAttribute("height", box.height);
    rect.setAttribute("fill", style.fill);
    if (style.fillOpacity !== "1") rect.setAttribute("fill-opacity", style.fillOpacity);
    const border = borderMap.get(style.fill) || borderMap.get(style.fill.toUpperCase());
    if (border) {
      rect.setAttribute("stroke", border);
      rect.setAttribute("stroke-width", "1.5");
    }
    path.parentNode.replaceChild(rect, path);
  });
}

export function postprocessTimeline(svg, radius = 10, palette = crispPalette) {
  svg.querySelectorAll("line").forEach((line) => {
    const className = line.getAttribute("class") || "";
    if (/(^|\s)node-line/.test(className)) {
      line.remove();
    } else if (
      line.hasAttribute("marker-end") ||
      line.hasAttribute("marker-start") ||
      /lineWrapper/.test(line.parentNode?.getAttribute?.("class") || "")
    ) {
      line.setAttribute("stroke", palette.connector);
      line.setAttribute("stroke-dasharray", "4 4");
    }
  });

  replaceFilledPathsWithCards(svg, palette);
  svg.querySelectorAll("rect").forEach((rect) => {
    const height = Number.parseFloat(rect.getAttribute("height") || "0");
    if (height < 10) return;
    const rounded = Math.max(4, Math.min(radius, height / 2 - 4));
    rect.setAttribute("rx", rounded);
    rect.setAttribute("ry", rounded);
  });
  svg.querySelectorAll("text, tspan").forEach((node) => {
    const size = Number.parseFloat(getComputedStyle(node).fontSize) || 0;
    if (!size || (size < 18 && size !== 16)) node.style.setProperty("font-size", "16px", "important");
  });
  svg.dataset.mmdTimeline = "1";
  svg.style.maxWidth = "none";
  const viewBox = (svg.getAttribute("viewBox") || "").split(/\s+/);
  if (viewBox.length === 4) svg.style.width = `${viewBox[2]}px`;
}

function parseTranslate(transform) {
  const match = String(transform || "").match(/translate\(\s*([-\d.eE+]+)(?:[\s,]+([-\d.eE+]+))?\s*\)/);
  if (!match) return { x: 0, y: 0 };
  return {
    x: Number.parseFloat(match[1]) || 0,
    y: Number.parseFloat(match[2] || "0") || 0,
  };
}

function computeGanttLayout(source, baseGanttConfig, options = {}) {
  const directivePattern = /^(?:gantt|title|dateFormat|axisFormat|tickInterval|excludes|includes|todayMarker|weekday|weekend|topAxis|inclusiveEndDates|click|accTitle|accDescr)\b/i;
  const sections = [];
  const tasks = [];
  const hasExplicitUseWidth = /%%\{[\s\S]*?\buseWidth\b[\s\S]*?\}%%/.test(source);

  for (const rawLine of source.split("\n")) {
    const line = rawLine.trim();
    if (!line || line.startsWith("%%") || line.startsWith("#")) continue;
    if (/^section\s+/i.test(line)) {
      sections.push(line.replace(/^section\s+/i, "").trim());
      continue;
    }
    if (directivePattern.test(line)) continue;
    const colon = line.indexOf(":");
    const label = (colon < 0 ? line : line.slice(0, colon)).trim();
    if (label) tasks.push(label);
  }

  const maxSectionWidth = sections.reduce((max, section) => {
    const lines = section.split(/<br\s*\/?>/i);
    const widest = lines.reduce((w, part) => Math.max(w, measureTimelineText(part.trim(), 13, 600)), 0);
    return Math.max(max, widest);
  }, 0);
  const maxTaskLabelWidth = tasks.reduce((max, task) => (
    Math.max(max, measureTimelineText(task, 13, 500))
  ), 0);

  const leftPadding = sections.length
    ? Math.max(72, Math.min(180, Math.ceil(maxSectionWidth + 28)))
    : 48;
  const rightPadding = 44;
  const taskCount = Math.max(1, tasks.length);
  const plotWidth = Math.max(420, Math.min(760, Math.round(maxTaskLabelWidth * 3.6 + taskCount * 28)));
  const useWidth = hasExplicitUseWidth
    ? baseGanttConfig.useWidth
    : (options.ganttWidth || (leftPadding + plotWidth + rightPadding));

  return {
    ganttConfig: {
      ...baseGanttConfig,
      leftPadding,
      rightPadding,
      ...(useWidth !== undefined ? { useWidth } : {}),
    },
    leftPadding,
    rightPadding,
    plotWidth,
    hasExplicitUseWidth,
  };
}

function computeGanttBarFitScale(svg, plotWidth) {
  const fontFamily = crispMermaidConfig.fontFamily;
  let maxNeededScale = 1;
  svg.querySelectorAll('rect.task, rect[class*="task"]').forEach((rect) => {
    const className = rect.getAttribute("class") || "";
    if (/section|milestone|\bvert\b/i.test(className)) return;
    const rectId = rect.getAttribute("id");
    if (!rectId) return;
    const rectWidth = Number.parseFloat(rect.getAttribute("width") || "0");
    if (!Number.isFinite(rectWidth) || rectWidth < plotWidth * 0.12) return;
    const text = svg.getElementById ? svg.getElementById(`${rectId}-text`) : svg.querySelector(`[id="${rectId}-text"]`);
    if (!text) return;
    text.style.setProperty("font-family", fontFamily, "important");
    text.style.setProperty("font-weight", "500", "important");
    let textWidth = 0;
    try { textWidth = text.getBBox().width; } catch {
      try { textWidth = text.getComputedTextLength(); } catch { textWidth = 0; }
    }
    if (!Number.isFinite(textWidth) || textWidth <= 0) return;
    const requiredBarWidth = textWidth + 24;
    const ratio = requiredBarWidth / rectWidth;
    if (ratio > 1.0 && ratio <= 1.65) {
      maxNeededScale = Math.max(maxNeededScale, ratio);
    }
  });
  return maxNeededScale;
}

export function postprocessGantt(svg, palette = crispPalette, options = {}) {
  const fontFamily = crispMermaidConfig.fontFamily;
  svg.querySelectorAll('rect.task, rect[class*="task"]').forEach((rect) => {
    const className = rect.getAttribute("class") || "";
    if (/section|\bvert\b/i.test(className)) return;
    if (/\bmilestone\b/i.test(className)) {
      rect.setAttribute("rx", "4");
      rect.setAttribute("ry", "4");
      rect.setAttribute("stroke-width", "1.5");
      return;
    }
    const height = Number.parseFloat(rect.getAttribute("height") || "0");
    if (height < 12) return;
    rect.setAttribute("rx", "6");
    rect.setAttribute("ry", "6");
    rect.setAttribute("stroke-width", "1.5");
  });

  svg.querySelectorAll(".grid .tick line").forEach((line) => {
    line.style.setProperty("stroke", palette.grid, "important");
    line.style.setProperty("stroke-opacity", "0.85", "important");
  });
  svg.querySelectorAll(".grid path.domain").forEach((path) => {
    path.style.setProperty("stroke", "none", "important");
  });
  const viewBoxParts = (svg.getAttribute("viewBox") || "").trim().split(/\s+/).map(Number);
  const hasViewBox = viewBoxParts.length === 4 && viewBoxParts.every(Number.isFinite);
  const vbX = hasViewBox ? viewBoxParts[0] : 0;
  const vbY = hasViewBox ? viewBoxParts[1] : 0;
  const vbW = hasViewBox ? viewBoxParts[2] : 0;
  const vbH = hasViewBox ? viewBoxParts[3] : 0;
  const maxViewX = hasViewBox ? vbX + vbW : null;
  const minViewX = hasViewBox ? vbX : 0;

  svg.querySelectorAll(".todayMarker, .today line").forEach((line) => {
    const x = Number.parseFloat(line.getAttribute("x1") || "");
    if (maxViewX !== null && Number.isFinite(x) && (x < minViewX || x > maxViewX)) {
      line.remove();
      return;
    }
    line.style.setProperty("stroke", palette.borders[3], "important");
    line.style.setProperty("stroke-width", "2px", "important");
    line.style.setProperty("stroke-dasharray", "4 3", "important");
  });
  svg.querySelectorAll("g.today").forEach((group) => {
    if (!group.children.length) group.remove();
  });

  svg.querySelectorAll("text.titleText").forEach((node) => {
    node.style.setProperty("font-family", fontFamily, "important");
    node.style.setProperty("fill", palette.title, "important");
    node.style.setProperty("font-weight", "700", "important");
  });
  svg.querySelectorAll("text.sectionTitle").forEach((node) => {
    node.style.setProperty("font-family", fontFamily, "important");
    node.style.setProperty("fill", palette.text[0], "important");
    node.style.setProperty("font-weight", "600", "important");
  });
  svg.querySelectorAll(".grid .tick text").forEach((node) => {
    node.style.setProperty("font-family", fontFamily, "important");
    node.style.setProperty("fill", palette.body, "important");
  });
  svg.querySelectorAll("text.taskText, text[class*='taskText']").forEach((node) => {
    const className = node.getAttribute("class") || "";
    const isOutsideLeft = /taskTextOutsideLeft/.test(className);
    const isOutsideRight = /taskTextOutsideRight/.test(className);
    const isOutside = isOutsideLeft || isOutsideRight;
    node.style.setProperty("font-family", fontFamily, "important");
    node.style.setProperty("fill", isOutside ? palette.body : palette.title, "important");
    if (!isOutside) {
      node.style.setProperty("font-weight", "500", "important");
    } else if (node.dataset.crispOffsetApplied !== "1") {
      const currentX = Number.parseFloat(node.getAttribute("x") || "");
      if (Number.isFinite(currentX)) {
        node.setAttribute("x", String(currentX + (isOutsideLeft ? -3 : 3)));
        node.dataset.crispOffsetApplied = "1";
      }
    }
  });

  // Automatic date tick anti-overlap thinning: keep gridlines subtle and never collide labels.
  const minGap = 14;
  svg.querySelectorAll(".grid").forEach((grid) => {
    const ticks = [...grid.querySelectorAll(".tick")].map((tick) => {
      const { x } = parseTranslate(tick.getAttribute("transform"));
      const text = tick.querySelector("text");
      const line = tick.querySelector("line");
      let width = 0;
      if (text) {
        try { width = text.getBBox().width; } catch {
          try { width = text.getComputedTextLength(); } catch { width = 0; }
        }
      }
      return { tick, text, line, x, width };
    }).sort((a, b) => a.x - b.x);

    let lastRight = -Infinity;
    for (const item of ticks) {
      if (!item.text) continue;
      const half = item.width / 2;
      const left = item.x - half;
      const right = item.x + half;
      if (left < lastRight + minGap) {
        item.text.style.setProperty("display", "none", "important");
        if (item.line) item.line.style.setProperty("stroke-opacity", "0.4", "important");
      } else {
        item.text.style.removeProperty("display");
        lastRight = right;
      }
    }
  });

  // Right-edge anti-clipping: expand viewBox when outside task labels or ticks extend past it.
  if (hasViewBox) {
    let contentMaxX = -Infinity;
    const measureRight = (node, offsetX = 0) => {
      try {
        const box = node.getBBox();
        if (Number.isFinite(box.x) && Number.isFinite(box.width) && box.width > 0) {
          contentMaxX = Math.max(contentMaxX, offsetX + box.x + box.width);
        }
      } catch { /* Ignore unrendered nodes. */ }
    };

    svg.querySelectorAll('rect.task, rect[class*="task"], text.taskText, text[class*="taskText"]').forEach((node) => {
      const className = node.getAttribute("class") || "";
      if (/section/i.test(className)) return;
      measureRight(node, 0);
    });
    svg.querySelectorAll(".grid").forEach((grid) => {
      const { x: gridX } = parseTranslate(grid.getAttribute("transform"));
      grid.querySelectorAll(".tick").forEach((tick) => {
        const text = tick.querySelector("text");
        if (!text || text.style.display === "none") return;
        const { x: tickX } = parseTranslate(tick.getAttribute("transform"));
        measureRight(text, gridX + tickX);
      });
    });

    if (Number.isFinite(contentMaxX)) {
      const requiredW = Math.ceil(contentMaxX + 24 - vbX);
      if (requiredW > vbW) {
        const finalW = requiredW;
        svg.setAttribute("viewBox", `${vbX} ${vbY} ${finalW} ${vbH}`);
        svg.querySelectorAll("text.titleText").forEach((node) => {
          node.setAttribute("x", String(vbX + finalW / 2));
        });
        svg.querySelectorAll("rect.section").forEach((rect) => {
          const rectX = Number.parseFloat(rect.getAttribute("x") || "0") || 0;
          rect.setAttribute("width", String(Math.max(0, vbX + finalW - rectX)));
        });
      }
    }
  }

  svg.dataset.mmdGantt = "1";
  if (options.mode) svg.dataset.crispMode = options.mode === "dark" ? "dark" : "light";
}

export async function renderCrispMermaid(mermaid, container, source, options = {}) {
  ensureBrandCss();
  const dark = options.mode === "dark";
  const palette = dark ? crispDarkPalette : crispPalette;
  const config = dark ? crispDarkMermaidConfig : crispMermaidConfig;
  const normalized = normalizeTimelineColons(source);
  const type = normalized.trim().split(/\s/)[0];
  const containerWidth = options.width || container.clientWidth || 720;
  const mobile = type === "timeline" && (
    options.layout === "mobile" ||
    (options.layout !== "desktop" && containerWidth <= (options.mobileBreakpoint || 640))
  );
  if (mobile) return renderMobileTimeline(container, normalized, { ...options, width: containerWidth, palette });
  const prepared = type === "timeline" ? prepareDesktopTimeline(normalized, containerWidth) : normalized;
  const input = type === "timeline"
    ? `%%{init: {"themeVariables": {"fontSize": "16px"}}}%%\n${prepared}`
    : prepared;
  const ganttLayout = type === "gantt"
    ? computeGanttLayout(normalized, config.gantt, options)
    : null;
  const renderConfig = ganttLayout
    ? { ...config, gantt: ganttLayout.ganttConfig }
    : config;
  const id = `mmd-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  // Mermaid mutates shared renderer state while lazy-loading diagram modules.
  // Serializing calls prevents simultaneous editor and gallery renders from
  // intermittently dropping a diagram or attaching it to the wrong target.
  let { svg } = await renderMermaidSerially(mermaid, id, input, renderConfig);
  container.innerHTML = svg;
  let element = container.querySelector("svg");
  if (!element) return null;

  // Automatic single-pass Gantt bar-fit adjustment: widen just enough so
  // medium/long task labels sit comfortably inside their bars instead of
  // spilling outside by a few pixels and leaving an empty box.
  if (ganttLayout && !ganttLayout.hasExplicitUseWidth && !options.ganttWidth) {
    const scale = computeGanttBarFitScale(element, ganttLayout.plotWidth);
    if (scale > 1.01) {
      const nextPlotWidth = Math.min(920, Math.ceil(ganttLayout.plotWidth * scale));
      if (nextPlotWidth > ganttLayout.plotWidth + 4) {
        const nextUseWidth = ganttLayout.leftPadding + nextPlotWidth + ganttLayout.rightPadding;
        const retryConfig = { ...config, gantt: { ...ganttLayout.ganttConfig, useWidth: nextUseWidth } };
        const retryId = `${id}-fit`;
        ({ svg } = await renderMermaidSerially(mermaid, retryId, input, retryConfig));
        container.innerHTML = svg;
        element = container.querySelector("svg");
        if (!element) return null;
      }
    }
  }
  element.dataset.crispMode = dark ? "dark" : "light";
  element.style.maxWidth = "100%";
  element.style.height = "auto";
  container.style.overflowX = type === "timeline" ? "auto" : "";
  if (type === "timeline") postprocessTimeline(element, 10, palette);
  if (type === "gantt") postprocessGantt(element, palette, { mode: dark ? "dark" : "light" });
  return element;
}

// Backward-compatible aliases for earlier consumers.
export const zhipuPalette = crispPalette;
export const zhipuDarkPalette = crispDarkPalette;
export const zhipuMermaidConfig = crispMermaidConfig;
export const zhipuDarkMermaidConfig = crispDarkMermaidConfig;
export const zhipuBrandCss = crispBrandCss;
export const initializeZhipuMermaid = initializeCrispMermaid;
export const renderZhipuMermaid = renderCrispMermaid;
