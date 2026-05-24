<p align="center">
  <h1 align="center">🎨 DeckCraft</h1>
  <p align="center">
    <strong>轻量级 Markdown 演示文稿 Web 引擎</strong>
  </p>
  <p align="center">
    在浏览器中将 Markdown 转化为精美演示文稿 — 零后端依赖，即开即用。
  </p>
</p>

<p align="center">
  <a href="README.md">English</a> ·
  简体中文 ·
  <a href="README_zh-TW.md">繁體中文</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="MIT 许可证" />
  <img src="https://img.shields.io/badge/零后端-✓-brightgreen?style=flat-square" alt="零后端" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/⭐_Star-欢迎-blue?style=flat-square" alt="Stars" />
  <img src="https://img.shields.io/badge/🍴_Fork-欢迎-blue?style=flat-square" alt="Fork" />
  <img src="https://img.shields.io/badge/🐛_Issue-欢迎-blue?style=flat-square" alt="Issues" />
</p>

---

## 🎉 项目介绍

**DeckCraft** 是一款轻量级、纯前端的 Markdown 演示文稿 Web 引擎。它能够将你的 Markdown 文档转化为精美的交互式幻灯片 — 所有处理完全在浏览器中完成，**无需任何后端服务**。

### 💡 为什么选择 DeckCraft？

- 🔒 **隐私优先** — 所有处理均在本地浏览器完成，数据永远不会离开你的设备
- ⚡ **零配置** — 无需服务器、数据库或云服务，打开即用
- 📝 **Markdown 原生** — 使用你已熟悉的 Markdown 语法，无需学习新格式
- 🚀 **极速体验** — 基于 React + Vite 构建，热更新秒级响应
- 📡 **离线可用** — 加载后完全离线运行，适合网络不稳定的会议场景

### 🌟 灵感来源

受到 reveal.js、Slidev、Marp 等优秀项目的启发，DeckCraft 致力于提供最简洁的体验：写 Markdown，得精美幻灯片。无需复杂配置，无需构建流程 — 纯粹、即时的演示文稿创作。

---

## ✨ 核心特性

| 特性 | 描述 |
|------|------|
| 📝 **Markdown 转幻灯片** | 使用 `---` 分隔符将 Markdown 拆分为独立幻灯片 |
| 🎨 **5 套内置主题** | 默认、暗黑、海洋、森林、日落 — 一键切换 |
| 👁️ **实时预览** | 分屏编辑器，左侧编写右侧即时渲染 |
| 🖥️ **演示模式** | 全屏演示，支持键盘导航 |
| 🎤 **演讲者模式** | 双屏视图，含备注、计时器和下一页预览 |
| 📊 **幻灯片网格** | 缩略图总览所有幻灯片，快速跳转 |
| 📤 **HTML 导出** | 导出为独立 HTML 文件（无任何外部依赖） |
| 📄 **PDF 导出** | 通过浏览器打印功能导出 PDF |
| 💾 **自动保存** | 编辑内容自动保存至 localStorage |
| 🌈 **代码高亮** | 支持 180+ 种编程语言语法高亮 |
| ⌨️ **键盘快捷键** | 完整的键盘控制 — F5 演示、Esc 退出、方向键翻页 |
| 📱 **响应式设计** | 适配桌面端和平板设备 |
| 📏 **进度条** | 演示时显示幻灯片进度指示器 |
| 🔢 **页码显示** | 当前页 / 总页数展示 |

---

## 🚀 快速开始

### 📋 环境要求

- **Node.js** >= 16.0.0
- **npm** >= 7.0.0（或 yarn / pnpm）

### 🔧 安装步骤

```bash
# 克隆仓库
git clone https://github.com/gitstq/DeckCraft.git
cd DeckCraft

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

在浏览器中打开 [http://localhost:5173](http://localhost:5173) 即可开始创作！

### 🏗️ 生产构建

```bash
# 构建优化产物
npm run build

# 预览生产构建
npm run preview
```

构建产物位于 `dist/` 目录，可直接部署到任何静态托管服务。

### 🌐 一键部署

零配置部署到你喜欢的平台：

| 平台 | 命令 |
|------|------|
| **Vercel** | `npx vercel` |
| **Netlify** | `npx netlify deploy --dir=dist` |
| **GitHub Pages** | 将 `dist/` 推送至 `gh-pages` 分支 |
| **Cloudflare Pages** | 连接仓库，设置构建输出为 `dist/` |

---

## 📖 详细使用指南

### 编写幻灯片

幻灯片之间使用单独一行的 `---` 分隔：

```markdown
# 第一页幻灯片
这是第一页的内容。

支持 **加粗**、*斜体* 和 ~~删除线~~ 文本。

---

# 第二页幻灯片
- 项目一
- 项目二
- 项目三

---

# 代码示例
```python
def hello():
    print("你好，DeckCraft！")
```
```

### 演讲者备注

使用 `???` 分隔符为任意幻灯片添加备注：

```markdown
# 我的幻灯片
观众可见的内容。

???
这是演讲者备注 — 仅在演讲者模式中可见（按 S 键开启）。
```

### 支持的 Markdown 元素

| 元素 | 语法 | 效果 |
|------|------|------|
| 标题 | `# H1` `## H2` `### H3` | 分级标题样式 |
| 加粗 | `**文本**` | **加粗文本** |
| 斜体 | `*文本*` | *斜体文本* |
| 删除线 | `~~文本~~` | ~~删除线文本~~ |
| 列表 | `- 项目` 或 `1. 项目` | 无序 / 有序列表 |
| 行内代码 | `` `代码` `` | 行内代码样式 |
| 代码块 | ` ```语言 ` | 语法高亮代码块 |
| 引用 | `> 引用` | 样式化引用块 |
| 表格 | `\| 列 \|` | 格式化表格 |
| 图片 | `![描述](URL)` | 嵌入图片 |
| 分隔线 | `---` | 幻灯片分隔符 |

### 键盘快捷键

| 按键 | 功能 |
|------|------|
| `F5` | 开始演示 |
| `Escape` | 退出演示 / 返回编辑器 |
| `→` / `空格` / `回车` | 下一页 |
| `←` / `退格` | 上一页 |
| `G` | 切换幻灯片网格视图 |
| `S` | 切换演讲者模式 |
| `Home` | 跳转至第一页 |
| `End` | 跳转至最后一页 |

### 主题切换

通过工具栏下拉菜单切换主题。每套主题包含协调的背景色、文字色、代码块样式和强调色：

- 🌞 **默认** — 简洁白色背景配蓝色强调
- 🌙 **暗黑** — 优雅深色主题配紫色强调
- 🌊 **海洋** — 深蓝渐变配青色高亮
- 🌲 **森林** — 自然绿色调配大地色温暖
- 🌅 **日落** — 暖橙到粉红渐变

---

## 💡 设计理念与迭代规划

### 设计原则

1. **简洁优于复杂** — 每个功能应在 10 秒内被发现
2. **Markdown 优先** — 会写 Markdown 就会做演示
3. **默认隐私** — 数据绝不离开浏览器
4. **渐进增强** — 核心功能随处可用，高级功能锦上添花

### 🗺️ 迭代规划

- [ ] **自定义主题编辑器** — 可视化主题构建器，含取色器和实时预览
- [ ] **幻灯片过渡动画** — 页面间平滑切换效果（淡入、滑动、缩放）
- [ ] **图片上传** — 拖拽上传图片并自动优化
- [ ] **协作编辑** — 基于 WebRTC 的实时多人编辑
- [ ] **模板库** — 社区贡献的演示文稿模板
- [ ] **图表支持** — Mermaid 图表渲染
- [ ] **LaTeX 公式** — 通过 KaTeX 渲染数学公式
- [ ] **PWA 支持** — 安装为原生应用
- [ ] **插件系统** — 可扩展的社区插件架构
- [ ] **PPTX 导入** — 将现有 PowerPoint 文件转换为 Markdown 幻灯片

---

## 📦 打包与部署指南

### 构建配置

项目使用 Vite + React 插件。`vite.config.ts` 中的关键配置：

- **基础路径**：`./`（相对路径，适配灵活部署）
- **构建输出**：`dist/`
- **Source Map**：开发环境启用，生产环境禁用

### 部署方式

#### 静态托管（推荐）

构建产物为纯静态文件，可部署到任何静态托管服务：

```bash
npm run build
# 将 dist/ 目录上传至任意静态托管服务
```

#### Docker 部署

```dockerfile
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
```

#### GitHub Pages 部署

```bash
npm run build
npx gh-pages -d dist
```

---

## 🤝 贡献指南

我们欢迎任何形式的贡献！无论是 Bug 修复、新功能、文档改进还是主题提交 — 每一份贡献都很有价值。

### 贡献流程

1. **Fork** 本仓库
2. **创建** 功能分支：`git checkout -b feat/my-new-feature`
3. **提交** 你的更改：`git commit -m "feat: 新增我的功能"`
4. **推送** 到分支：`git push origin feat/my-new-feature`
5. **发起** Pull Request

### 提交规范

我们遵循 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

| 类型 | 描述 |
|------|------|
| `feat` | 新功能 |
| `fix` | Bug 修复 |
| `docs` | 文档更新 |
| `style` | 代码样式（格式化） |
| `refactor` | 代码重构 |
| `perf` | 性能优化 |
| `test` | 添加测试 |
| `chore` | 构建流程或工具变更 |

### 问题反馈

提交 Issue 时请包含：
- **操作系统和浏览器** 版本
- **复现步骤**
- **期望行为 vs 实际行为**
- **截图**（如适用）

---

## 📄 开源协议

本项目基于 **MIT 许可证** 开源。

```
MIT License

Copyright (c) 2024 DeckCraft

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

---

<p align="center">
  用 ❤️ 打造 by DeckCraft Team
</p>
<p align="center">
  如果觉得 DeckCraft 有用，欢迎给个 ⭐ Star！
</p>
