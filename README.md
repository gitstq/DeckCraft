<p align="center">
  <h1 align="center">🎨 DeckCraft</h1>
  <p align="center">
    <strong>Lightweight Markdown-to-Presentation Web Engine</strong>
  </p>
  <p align="center">
    Transform your Markdown into beautiful presentations — right in the browser, zero backend required.
  </p>
</p>

<p align="center">
  <a href="#-project-introduction">English</a> ·
  <a href="README_zh-CN.md">简体中文</a> ·
  <a href="README_zh-TW.md">繁體中文</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="MIT License" />
  <img src="https://img.shields.io/badge/Zero_Backend-✓-brightgreen?style=flat-square" alt="Zero Backend" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/⭐_Stars-Welcome-blue?style=flat-square" alt="Stars" />
  <img src="https://img.shields.io/badge/🍴_Fork-Welcome-blue?style=flat-square" alt="Fork" />
  <img src="https://img.shields.io/badge/🐛_Issues-Welcome-blue?style=flat-square" alt="Issues" />
  <img src="https://img.shields.io/badge/💬_Discussions-Welcome-blue?style=flat-square" alt="Discussions" />
</p>

---

## 🎉 Project Introduction

**DeckCraft** is a lightweight, pure-frontend Markdown-to-presentation web engine. It transforms your Markdown documents into beautiful, interactive slideshows — entirely in the browser with **zero backend dependencies**.

### 💡 Why DeckCraft?

- **Privacy First** — All processing happens locally in your browser. No data ever leaves your device.
- **Zero Setup** — No server, no database, no cloud service. Just open and start creating.
- **Markdown Native** — Write in the Markdown you already know. No new syntax to learn.
- **Lightning Fast** — Built with React + Vite for instant hot reload and blazing-fast builds.
- **Offline Ready** — Once loaded, works completely offline. Perfect for conferences with poor connectivity.

### 🌟 Inspiration

Inspired by tools like reveal.js, Slidev, and Marp, DeckCraft aims to provide the simplest possible experience: write Markdown, get beautiful slides. No complex configurations, no build pipelines — just pure, instant presentation creation.

---

## ✨ Core Features

| Feature | Description |
|---------|-------------|
| 📝 **Markdown-to-Slides** | Parse Markdown with `---` separators into individual slides |
| 🎨 **5 Built-in Themes** | Default, Dark, Ocean, Forest, Sunset — switch with one click |
| 👁️ **Live Preview** | Split-pane editor with real-time slide rendering |
| 🖥️ **Presentation Mode** | Full-screen presentation with keyboard navigation |
| 🎤 **Speaker Mode** | Dual-screen view with notes, timer, and next-slide preview |
| 📊 **Slide Grid** | Thumbnail overview of all slides for quick navigation |
| 📤 **HTML Export** | Export as a self-contained HTML file (no dependencies) |
| 📄 **PDF Export** | Export to PDF via browser print with optimized layout |
| 💾 **Auto-Save** | Work is automatically saved to localStorage |
| 🌈 **Code Highlighting** | Syntax highlighting for 180+ languages via highlight.js |
| ⌨️ **Keyboard Shortcuts** | Full keyboard control — F5 present, Escape exit, arrows navigate |
| 📱 **Responsive** | Works on desktop and tablet screens |
| 📏 **Progress Bar** | Visual slide progress indicator during presentation |
| 🔢 **Slide Counter** | Current slide / total slides display |

---

## 🚀 Quick Start

### 📋 Prerequisites

- **Node.js** >= 16.0.0
- **npm** >= 7.0.0 (or yarn / pnpm)

### 🔧 Installation

```bash
# Clone the repository
git clone https://github.com/gitstq/DeckCraft.git
cd DeckCraft

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser and start creating!

### 🏗️ Build for Production

```bash
# Build optimized bundle
npm run build

# Preview production build
npm run preview
```

The built files will be in the `dist/` directory, ready to deploy to any static hosting service.

### 🌐 One-Click Deploy

Deploy to your favorite platform with zero configuration:

| Platform | Command |
|----------|---------|
| **Vercel** | `npx vercel` |
| **Netlify** | `npx netlify deploy --dir=dist` |
| **GitHub Pages** | Push `dist/` to `gh-pages` branch |
| **Cloudflare Pages** | Connect repo, set build output to `dist/` |

---

## 📖 Detailed Usage Guide

### Writing Slides

Slides are separated by `---` on its own line. Everything between separators becomes one slide:

```markdown
# My First Slide
This is the content of the first slide.

You can use **bold**, *italic*, and ~~strikethrough~~ text.

---

# Second Slide
- Item one
- Item two
- Item three

---

# Code Example
```python
def hello():
    print("Hello, DeckCraft!")
```
```

### Speaker Notes

Add speaker notes to any slide using `???` separator:

```markdown
# My Slide
Content visible to the audience.

???
This is a speaker note — only visible in Speaker Mode (press S).
```

### Supported Markdown Elements

| Element | Syntax | Result |
|---------|--------|--------|
| Heading | `# H1` `## H2` `### H3` | Styled headings |
| Bold | `**text**` | **Bold text** |
| Italic | `*text*` | *Italic text* |
| Strikethrough | `~~text~~` | ~~Strikethrough~~ |
| Lists | `- item` or `1. item` | Bullet / numbered |
| Code | `` `inline` `` | Inline code |
| Code Block | ` ```lang ` | Syntax highlighted |
| Blockquote | `> quote` | Styled quote |
| Table | `\| col \|` | Formatted table |
| Image | `![alt](url)` | Embedded image |
| Horizontal Rule | `---` | Slide separator |

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `F5` | Start presentation |
| `Escape` | Exit presentation / Return to editor |
| `→` / `Space` / `Enter` | Next slide |
| `←` / `Backspace` | Previous slide |
| `G` | Toggle slide grid view |
| `S` | Toggle speaker mode |
| `Home` | First slide |
| `End` | Last slide |

### Themes

Switch themes from the toolbar dropdown. Each theme applies coordinated colors to backgrounds, text, code blocks, and accents:

- 🌞 **Default** — Clean white with blue accents
- 🌙 **Dark** — Elegant dark theme with purple accents
- 🌊 **Ocean** — Deep blue gradient with cyan highlights
- 🌲 **Forest** — Natural green tones with earthy warmth
- 🌅 **Sunset** — Warm orange-to-pink gradient

---

## 💡 Design Philosophy & Roadmap

### Design Principles

1. **Simplicity Over Complexity** — Every feature should be discoverable in under 10 seconds
2. **Markdown First** — If you can write Markdown, you can create presentations
3. **Privacy by Default** — No data leaves your browser, ever
4. **Progressive Enhancement** — Core features work everywhere; advanced features enhance the experience

### 🗺️ Roadmap

- [ ] **Custom Theme Editor** — Visual theme builder with color pickers and live preview
- [ ] **Slide Transitions** — Smooth animations between slides (fade, slide, zoom)
- [ ] **Image Upload** — Drag-and-drop image upload with automatic optimization
- [ ] **Collaborative Editing** — Real-time multi-user editing via WebRTC
- [ ] **Template Gallery** — Community-contributed presentation templates
- [ ] **Diagram Support** — Mermaid diagram rendering in slides
- [ ] **LaTeX Math** — Mathematical formula rendering via KaTeX
- [ ] **PWA Support** — Install as a native app on any device
- [ ] **Plugin System** — Extensible architecture for community plugins
- [ ] **Import from PPTX** — Convert existing PowerPoint files to Markdown slides

---

## 📦 Build & Deployment

### Build Configuration

The project uses Vite with React plugin. Key configurations in `vite.config.ts`:

- **Base path**: `./` (relative, for flexible deployment)
- **Build output**: `dist/`
- **Source maps**: Enabled in development, disabled in production

### Deployment Options

#### Static Hosting (Recommended)

The built output is a set of static files that can be deployed anywhere:

```bash
npm run build
# Upload the dist/ folder to any static host
```

#### Docker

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

#### GitHub Pages

```bash
npm run build
npx gh-pages -d dist
```

---

## 🤝 Contributing

We love contributions! Whether it's a bug fix, new feature, documentation improvement, or theme submission — every contribution matters.

### How to Contribute

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feat/my-new-feature`
3. **Commit** your changes: `git commit -m "feat: add my new feature"`
4. **Push** to the branch: `git push origin feat/my-new-feature`
5. **Open** a Pull Request

### Commit Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/):

| Type | Description |
|------|-------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation update |
| `style` | Code style (formatting) |
| `refactor` | Code refactoring |
| `perf` | Performance improvement |
| `test` | Adding tests |
| `chore` | Build process or tools |

### Reporting Issues

When filing an issue, please include:
- **OS and browser** version
- **Steps to reproduce** the problem
- **Expected vs actual** behavior
- **Screenshots** if applicable

---

## 📄 License

This project is licensed under the **MIT License**.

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
  Made with ❤️ by the DeckCraft Team
</p>
<p align="center">
  If you find DeckCraft useful, please consider giving it a ⭐ star!
</p>
