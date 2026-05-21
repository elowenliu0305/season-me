## Why

用户渴望了解自身的"色彩季相"（色彩顾问领域的个人调色诊断），但专业服务门槛高、缺乏趣味性。Season Me See Myself 以杂志封面美学 + AI 色彩分析为载体，让用户通过 5 分钟的互动测验和一张自拍，即可获得专属美学身份，并生成可分享的 3:4 社交名片。

## What Changes

- **全新 HTML 单页应用**：从零构建，无框架依赖，纯 HTML/CSS/JS 实现全链路体验。
- **7 页用户流程**：Cover → Identity → Quiz → Visual Sampling → Darkroom → Feature Story → Final Proof。
- **面部色彩分析模块**：前端 Canvas 采样用户自拍，提取主色 L\*a\*b\* 值，无需后端。
- **季相计算引擎**：12 季相结果 = 面部色彩分析 × 0.4 + 5题维度加权 × 0.6。
- **社交名片生成**：html2canvas 输出 3:4 比例图片，支持保存与跳转发布。
- **灵感生物系统**：8 个 SVG 极简头像，选中时触发季相光晕动效。
- **ThemeManager**：根据季相结果动态切换 CSS 全局变量（12 套主题）。

## Capabilities

### New Capabilities

- `cover-page`: 首页杂志封面，品牌展示 + stagger 入场动效 + GET STARTED 按钮
- `identity-setup`: 昵称输入 + 8 个灵感生物 SVG 头像选择，支持用户自定义上传照片（canvas 圆形裁剪 + 压缩至 200px）
- `aesthetic-quiz`: 5 题多维审美测验（E/O/T/X 维度），2×2 宫格选项，黑白→彩色触摸交互，平滑侧滑翻页
- `visual-sampling`: 正脸自拍上传，取景框 + 裁切线装饰，拍立得式显影动效，Canvas 色彩采样
- `darkroom-loading`: 全屏深黑背景 + 彩色扫描线动效 + 打字机文案 "DEVELOPING YOUR DNA..."
- `feature-story`: 结果主页，季相名片区（主色背景 + 头像 + 昵称叠印 + 关键词水印）+ 报告区（文案 + 拼贴色板）
- `share-export`: html2canvas 生成 3:4 分享图，保存到相册 + 跳转发布两个触发点
- `season-engine`: 核心计算引擎，Lab 色彩分析 × 0.4 + 维度得分 × 0.6，映射 12 季相结果
- `theme-manager`: ThemeManager 类，管理 12 套季相 CSS 变量（--base-bg, --accent-color, --text-main 等）

### Modified Capabilities

（无）

## Impact

- **技术依赖**：仅引入 `html2canvas`（CDN），其余零外部依赖。
- **数据**：全部数据存储于 `localStorage`，无服务器请求，无需网络权限（除字体加载）。
- **字体**：引入 Google Fonts 衬线体（如 Playfair Display）+ 等宽体，需 `@font-face` 声明。
- **浏览器权限**：调用 `navigator.mediaDevices.getUserMedia`（摄像头）或 `<input type="file">`（相册）。
- **输出产物**：单个 `index.html` 文件（可选拆分为 `index.html` + `style.css` + `app.js`）。
