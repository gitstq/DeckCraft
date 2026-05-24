<p align="center">
  <h1 align="center">🎨 DeckCraft</h1>
  <p align="center">
    <strong>輕量級 Markdown 簡報 Web 引擎</strong>
  </p>
  <p align="center">
    在瀏覽器中將 Markdown 轉化為精美簡報 — 零後端依賴，即開即用。
  </p>
</p>

<p align="center">
  <a href="README.md">English</a> ·
  <a href="README_zh-CN.md">简体中文</a> ·
  繁體中文
</p>

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="MIT 授權" />
  <img src="https://img.shields.io/badge/零後端-✓-brightgreen?style=flat-square" alt="零後端" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/⭐_Star-歡迎-blue?style=flat-square" alt="Stars" />
  <img src="https://img.shields.io/badge/🍴_Fork-歡迎-blue?style=flat-square" alt="Fork" />
  <img src="https://img.shields.io/badge/🐛_Issue-歡迎-blue?style=flat-square" alt="Issues" />
</p>

---

## 🎉 專案介紹

**DeckCraft** 是一款輕量級、純前端的 Markdown 簡報 Web 引擎。它能夠將你的 Markdown 文件轉化為精美的互動式幻燈片 — 所有處理完全在瀏覽器中完成，**無需任何後端服務**。

### 💡 為什麼選擇 DeckCraft？

- 🔒 **隱私優先** — 所有處理均在本地瀏覽器完成，資料永遠不會離開你的裝置
- ⚡ **零配置** — 無需伺服器、資料庫或雲端服務，打開即用
- 📝 **Markdown 原生** — 使用你已熟悉的 Markdown 語法，無需學習新格式
- 🚀 **極速體驗** — 基於 React + Vite 建構，熱更新秒級回應
- 📡 **離線可用** — 載入後完全離線運行，適合網路不穩定的會議場景

### 🌟 靈感來源

受到 reveal.js、Slidev、Marp 等優秀專案的啟發，DeckCraft 致力於提供最簡潔的體驗：寫 Markdown，得精美幻燈片。無需複雜配置，無需建構流程 — 純粹、即時的簡報創作。

---

## ✨ 核心特性

| 特性 | 描述 |
|------|------|
| 📝 **Markdown 轉幻燈片** | 使用 `---` 分隔符將 Markdown 拆分為獨立幻燈片 |
| 🎨 **5 套內建主題** | 預設、暗黑、海洋、森林、日落 — 一鍵切換 |
| 👁️ **即時預覽** | 分屏編輯器，左側編寫右側即時渲染 |
| 🖥️ **簡報模式** | 全螢幕簡報，支援鍵盤導航 |
| 🎤 **演講者模式** | 雙螢幕檢視，含備註、計時器和下一頁預覽 |
| 📊 **幻燈片網格** | 縮圖總覽所有幻燈片，快速跳轉 |
| 📤 **HTML 匯出** | 匯出為獨立 HTML 檔案（無任何外部依賴） |
| 📄 **PDF 匯出** | 透過瀏覽器列印功能匯出 PDF |
| 💾 **自動儲存** | 編輯內容自動儲存至 localStorage |
| 🌈 **程式碼高亮** | 支援 180+ 種程式語法法高亮 |
| ⌨️ **鍵盤快捷鍵** | 完整的鍵盤控制 — F5 簡報、Esc 退出、方向鍵翻頁 |
| 📱 **響應式設計** | 適配桌面端和平板裝置 |
| 📏 **進度條** | 簡報時顯示幻燈片進度指示器 |
| 🔢 **頁碼顯示** | 當前頁 / 總頁數展示 |

---

## 🚀 快速開始

### 📋 環境要求

- **Node.js** >= 16.0.0
- **npm** >= 7.0.0（或 yarn / pnpm）

### 🔧 安裝步驟

```bash
# 複製倉庫
git clone https://github.com/gitstq/DeckCraft.git
cd DeckCraft

# 安裝依賴
npm install

# 啟動開發伺服器
npm run dev
```

在瀏覽器中開啟 [http://localhost:5173](http://localhost:5173) 即可開始創作！

### 🏗️ 生產建構

```bash
# 建構優化產物
npm run build

# 預覽生產建構
npm run preview
```

建構產物位於 `dist/` 目錄，可直接部署到任何靜態託管服務。

### 🌐 一鍵部署

零配置部署到你喜歡的平台：

| 平台 | 指令 |
|------|------|
| **Vercel** | `npx vercel` |
| **Netlify** | `npx netlify deploy --dir=dist` |
| **GitHub Pages** | 將 `dist/` 推送至 `gh-pages` 分支 |
| **Cloudflare Pages** | 連接倉庫，設定建構輸出為 `dist/` |

---

## 📖 詳細使用指南

### 編寫幻燈片

幻燈片之間使用單獨一行的 `---` 分隔：

```markdown
# 第一頁幻燈片
這是第一頁的內容。

支援 **粗體**、*斜體* 和 ~~刪除線~~ 文字。

---

# 第二頁幻燈片
- 項目一
- 項目二
- 項目三

---

# 程式碼範例
```python
def hello():
    print("你好，DeckCraft！")
```
```

### 演講者備註

使用 `???` 分隔符為任意幻燈片添加備註：

```markdown
# 我的幻燈片
觀眾可見的內容。

???
這是演講者備註 — 僅在演講者模式中可見（按 S 鍵開啟）。
```

### 支援的 Markdown 元素

| 元素 | 語法 | 效果 |
|------|------|------|
| 標題 | `# H1` `## H2` `### H3` | 分級標題樣式 |
| 粗體 | `**文字**` | **粗體文字** |
| 斜體 | `*文字*` | *斜體文字* |
| 刪除線 | `~~文字~~` | ~~刪除線文字~~ |
| 列表 | `- 項目` 或 `1. 項目` | 無序 / 有序列表 |
| 行內程式碼 | `` `程式碼` `` | 行內程式碼樣式 |
| 程式碼區塊 | ` ```語言 ` | 語法高亮程式碼區塊 |
| 引用 | `> 引用` | 樣式化引用區塊 |
| 表格 | `\| 欄 \|` | 格式化表格 |
| 圖片 | `![描述](URL)` | 嵌入圖片 |
| 分隔線 | `---` | 幻燈片分隔符 |

### 鍵盤快捷鍵

| 按鍵 | 功能 |
|------|------|
| `F5` | 開始簡報 |
| `Escape` | 退出簡報 / 返回編輯器 |
| `→` / `空白鍵` / `Enter` | 下一頁 |
| `←` / `Backspace` | 上一頁 |
| `G` | 切換幻燈片網格檢視 |
| `S` | 切換演講者模式 |
| `Home` | 跳轉至第一頁 |
| `End` | 跳轉至最後一頁 |

### 主題切換

透過工具列下拉選單切換主題。每套主題包含協調的背景色、文字色、程式碼區塊樣式和強調色：

- 🌞 **預設** — 簡潔白色背景配藍色強調
- 🌙 **暗黑** — 優雅深色主題配紫色強調
- 🌊 **海洋** — 深藍漸層配青色高亮
- 🌲 **森林** — 自然綠色調配大地色溫暖
- 🌅 **日落** — 暖橙到粉紅漸層

---

## 💡 設計理念與迭代規劃

### 設計原則

1. **簡潔優於複雜** — 每個功能應在 10 秒內被發現
2. **Markdown 優先** — 會寫 Markdown 就會做簡報
3. **預設隱私** — 資料絕不離開瀏覽器
4. **漸進增強** — 核心功能隨處可用，進階功能錦上添花

### 🗺️ 迭代規劃

- [ ] **自訂主題編輯器** — 視覺化主題建構器，含取色器和即時預覽
- [ ] **幻燈片過渡動畫** — 頁面間平滑切換效果（淡入、滑動、縮放）
- [ ] **圖片上傳** — 拖放上傳圖片並自動最佳化
- [ ] **協作編輯** — 基於 WebRTC 的即時多人編輯
- [ ] **範本庫** — 社群貢獻的簡報範本
- [ ] **圖表支援** — Mermaid 圖表渲染
- [ ] **LaTeX 公式** — 透過 KaTeX 渲染數學公式
- [ ] **PWA 支援** — 安裝為原生應用
- [ ] **外掛系統** — 可擴展的社群外掛架構
- [ ] **PPTX 匯入** — 將現有 PowerPoint 檔案轉換為 Markdown 幻燈片

---

## 📦 打包與部署指南

### 建構配置

專案使用 Vite + React 外掛。`vite.config.ts` 中的關鍵配置：

- **基礎路徑**：`./`（相對路徑，適配靈活部署）
- **建構輸出**：`dist/`
- **Source Map**：開發環境啟用，生產環境停用

### 部署方式

#### 靜態託管（推薦）

建構產物為純靜態檔案，可部署到任何靜態託管服務：

```bash
npm run build
# 將 dist/ 目錄上傳至任意靜態託管服務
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

## 🤝 貢獻指南

我們歡迎任何形式的貢獻！無論是 Bug 修復、新功能、文件改進還是主題提交 — 每一份貢獻都很有價值。

### 貢獻流程

1. **Fork** 本倉庫
2. **建立** 功能分支：`git checkout -b feat/my-new-feature`
3. **提交** 你的變更：`git commit -m "feat: 新增我的功能"`
4. **推送** 到分支：`git push origin feat/my-new-feature`
5. **發起** Pull Request

### 提交規範

我們遵循 [Conventional Commits](https://www.conventionalcommits.org/) 規範：

| 類型 | 描述 |
|------|------|
| `feat` | 新功能 |
| `fix` | Bug 修復 |
| `docs` | 文件更新 |
| `style` | 程式碼樣式（格式化） |
| `refactor` | 程式碼重構 |
| `perf` | 效能最佳化 |
| `test` | 新增測試 |
| `chore` | 建構流程或工具變更 |

### 問題回報

提交 Issue 時請包含：
- **作業系統和瀏覽器** 版本
- **重現步驟**
- **期望行為 vs 實際行為**
- **截圖**（如適用）

---

## 📄 開源協議

本專案基於 **MIT 授權條款** 開源。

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
  如果覺得 DeckCraft 有用，歡迎給個 ⭐ Star！
</p>
