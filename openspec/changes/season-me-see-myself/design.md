## Context

Season Me See Myself 是一个零后端、纯前端的 HTML 单页应用。目标用户主要在移动端（iOS Safari / Android Chrome）操作，需要调用摄像头、本地处理图像，并生成可分享的图片。整个状态链路通过 `localStorage` 持久化，7 个页面通过 JS 控制 DOM 显示/隐藏实现无路由跳转的"翻页"体验。

## Goals / Non-Goals

**Goals:**
- 单文件或三文件（html/css/js）交付，可直接在浏览器打开，零安装
- 移动端全屏体验，支持 iOS Safari 摄像头调用
- 前端 Canvas 采样肤色，无需 AI API 调用，完全离线可用
- 12 季相计算纯 JS 实现，结果实时确定性输出
- html2canvas 生成 3:4 比例分享图，PNG 导出

**Non-Goals:**
- 不需要后端 / 数据库 / 用户账号
- 不需要真实 AI 模型推理（Lab 色彩采样替代）
- 不需要 React/Vue 等框架
- 不需要 PWA / Service Worker
- 不需要多语言国际化

## Decisions

### D1：单 HTML 文件 vs 三文件拆分

**决策**：采用三文件结构（`index.html` + `style.css` + `app.js`），CSS/JS 通过 `<link>`/`<script>` 引入。

**理由**：单文件会导致代码超过 1500 行难以维护；三文件在本地打开（`file://`）和 HTTP 服务均兼容，且方便逐模块调试。

**备选**：单 HTML 内联所有代码——适合极简分发，但维护成本高，舍弃。

---

### D2：页面切换方案

**决策**：所有"页面"为同一 HTML 内的 `<section>` 元素，通过 JS 切换 `data-active` 属性 + CSS `display: none/block` 实现，配合 `Web Animations API` 做横向滑动过渡。

**理由**：无路由依赖，`history.pushState` 在 `file://` 协议下有限制；Web Animations API 比 CSS class toggle 更精确控制时序。

**备选**：CSS-only `visibility` 切换——缺少入场动效控制，舍弃。

---

### D3：面部色彩采样方案

**决策**：用户上传/拍摄照片后，在 Canvas 中绘制图像，取中心 60×60px 区域的像素平均值，转换为 L\*a\*b\* 色彩空间。

**理由**：无需 AI API，完全离线；中心区域通常为鼻梁/脸颊区，是肤色最代表性区域；Lab 色彩空间感知均匀，适合季相分类。

**具体实现**：
```
sRGB → 线性RGB → XYZ(D65) → CIE L*a*b*
L: 明度 (0-100), a: 红绿轴, b: 黄蓝轴
```

---

### D4：12 季相分类算法

**决策**：结合 Lab 色彩分析（权重 0.4）和 5 题维度得分（权重 0.6）计算最终季相。

**维度映射**：
- E（能量 Energy）：高 = 鲜艳/对比强，低 = 柔和/低对比
- O（秩序 Order）：高 = 极简/几何，低 = 有机/自然
- T（温度 Tone）：高 = 暖调，低 = 冷调
- X（质感 Texture）：高 = 哑光/挺括，低 = 光泽/柔软

**季相映射表**（12 季相 → 四大季 × 3 子类）：
```
春 → 明亮春 / 暖春 / 柔春
夏 → 柔夏 / 冷夏 / 优雅夏
秋 → 暖秋 / 深秋 / 柔秋
冬 → 深冬 / 冷冬 / 明亮冬
```

**Lab → 季相倾向**：a\* > 0 偏暖，b\* > 0 偏黄（秋/春），L\* > 65 偏明亮（春/夏），L\* < 50 偏深（秋/冬）。

---

### D5：ThemeManager 设计

**决策**：封装 `ThemeManager` 类，调用 `apply(season)` 方法即可切换 `:root` CSS 变量。

```js
class ThemeManager {
  static THEMES = { /* 12 季相主题对象 */ }
  static apply(season) {
    const theme = ThemeManager.THEMES[season]
    Object.entries(theme).forEach(([k, v]) =>
      document.documentElement.style.setProperty(k, v))
  }
}
```

---

### D6：分享图生成

**决策**：html2canvas 截取 `#share-card` DOM 节点（固定 375×500px = 3:4），导出 PNG。

**注意点**：
- 头像必须以 Base64 Data URL 形式存入，避免 CORS 跨域问题
- `html2canvas` 配置 `scale: 2` 输出 2x 高清图（750×1000px）
- iOS Safari 使用 `<a download>` 触发保存需要 blob URL

---

### D7：本地存储策略

**决策**：用 `localStorage` 存储用户状态，key 前缀 `smse_`：
- `smse_nickname`：昵称字符串
- `smse_spirit`：选中灵感生物 ID
- `smse_avatar`：头像 Base64（裁剪压缩后 ≤ 50KB）
- `smse_quiz`：5 题答案数组 `[0-3, 0-3, ...]`
- `smse_photo`：自拍 Base64（压缩后 ≤ 200KB）
- `smse_season`：最终季相结果字符串

## Risks / Trade-offs

| 风险 | 缓解措施 |
|------|---------|
| iOS Safari 摄像头权限拒绝 | 提供"从相册选择"作为备选入口，两种方式同时展示 |
| html2canvas 字体渲染不一致 | 等待字体加载完成（`document.fonts.ready`）再触发截图 |
| 大图 Base64 撑爆 localStorage（通常 5MB 限制） | 自拍压缩到 ≤ 200KB，头像上传压缩到 ≤ 50KB，超出时给出提示 |
| 低端机动效卡顿 | 所有动效使用 `transform`/`opacity`（GPU 合成层），避免触发 layout |
| Lab 色彩采样区域不准 | 若用户未正对摄像头，算法降级：仅使用问卷维度（权重提升至 1.0）确定季相 |

## Open Questions

（无阻塞性开放问题，可在实现过程中根据实际测试调整采样区域大小和季相映射阈值）
