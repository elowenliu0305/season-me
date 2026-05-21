## 1. 项目骨架与全局系统

- [x] 1.1 创建项目目录结构：`index.html`、`style.css`、`app.js`
- [x] 1.2 在 HTML 中声明 7 个 `<section>` 页面容器（cover/identity/quiz/sampling/darkroom/story/export），初始仅 cover 可见
- [x] 1.3 配置 Google Fonts（Playfair Display + 等宽字体），添加 `@font-face` 声明和 `text-rendering: optimizeLegibility`
- [x] 1.4 定义 `:root` CSS 变量池（--base-bg, --accent-color, --text-main, --text-secondary, --spirit-color, --glow-color, --palette-1 至 --palette-5）
- [x] 1.5 编写 `ThemeManager` 类：`THEMES` 静态对象（12 季相全量数据）、`apply(seasonId)` 方法、`getPreviewGlow(spiritId)` 方法
- [x] 1.6 编写页面路由器：`showPage(pageId)` 函数，执行 Web Animations API 横向滑入/滑出过渡（400ms）
- [x] 1.7 实现 localStorage 工具函数：`smse.get(key)` / `smse.set(key, val)` / `smse.clear()` 统一管理 smse_ 前缀

## 2. 首页 (Cover Page)

- [x] 2.1 实现首页非对称网格布局：`grid-template-areas`，品牌名占左侧 1/3，渐变背景（#FAF8F5 → #EDE9E3）
- [x] 2.2 编写品牌字母 stagger 入场动效（Web Animations API，每字母延迟 80ms，translateY: 40px → 0，600ms）
- [x] 2.3 在右下角黄金分割位置放置圆形 GET STARTED 按钮，绑定点击事件跳转至身份设定页
- [x] 2.4 处理字体加载失败降级（`document.fonts.ready` 超时后切换 Georgia, serif）

## 3. 身份设定页 (Identity Setup)

- [x] 3.1 实现页眉 `01 IDENTITY` 标签 + 1px 横线
- [x] 3.2 创建 32px 下划线样式昵称输入框，实时写入 `smse_nickname`，空值时阻止跳转并显示提示
- [x] 3.3 内联 8 个灵感生物 SVG（swan/leopard/butterfly/cat/peacock/deer/fox/iris），排列为 4×2 网格
- [x] 3.4 实现灵感生物选中逻辑：点击后更新 `smse_spirit`，调用 `ThemeManager.getPreviewGlow()` 更新光晕效果
- [x] 3.5 实现用户头像上传：`<input type="file" accept="image/*">`，Canvas 圆形裁剪 + 缩放至 200px + JPEG quality=0.8 压缩，写入 `smse_avatar`（超 50KB 则降至 quality=0.6）
- [x] 3.6 页面激活时恢复 localStorage 中的昵称和选中生物状态
- [x] 3.7 NEXT 按钮绑定验证逻辑并跳转至测验页

## 4. 审美测验页 (Aesthetic Quiz)

- [x] 4.1 定义 5 题数据对象（题干、4 个选项文字、选项对应的颜色图片 URL 或 CSS 渐变背景色模拟）
- [x] 4.2 实现题目渲染函数 `renderQuestion(index)`，生成左上角空心大数字进度 + 题干 + 2×2 选项宫格
- [x] 4.3 为选项宫格添加黑白滤镜（`filter: grayscale(100%)`），实现 touchstart/mousedown 时 150ms 变彩色效果
- [x] 4.4 实现答题逻辑：点击选项后记录至 `smse_quiz` 数组，触发下一题横向滑入（400ms）
- [x] 4.5 第 5 题答完后自动跳转至自拍上传页
- [x] 4.6 初始化时清空 `smse_quiz` 确保答题从第 1 题开始

## 5. 自拍上传页 (Visual Sampling)

- [x] 5.1 实现正方形取景框（屏幕宽度 80%），四角 L 形裁切线（CSS border 技巧），框外显示等宽字体伪参数文字
- [x] 5.2 实现摄像头入口：`getUserMedia({ video: { facingMode: 'user' } })`，实时视频流显示在取景框内
- [x] 5.3 实现拍照快门：Canvas 截帧，拍立得动效（从 blur(8px) 过渡至清晰，600ms）
- [x] 5.4 摄像头权限被拒时降级为相册文件选择器，不显示错误弹窗
- [x] 5.5 实现相册上传：`<input type="file" accept="image/*">`，选择后同样触发拍立得动效
- [x] 5.6 照片确认后执行 Canvas 中心正方形裁剪 + JPEG quality=0.7 压缩（≤200KB），写入 `smse_photo`
- [x] 5.7 实现"重拍"按钮，清除取景框并重新激活摄像头/文件选择器
- [x] 5.8 确认后跳转至 Darkroom 页

## 6. 显影实验室页 (Darkroom Loading)

- [x] 6.1 实现全屏深黑背景（#0A0A0A）和彩色扫描线：`position: absolute` 2px 高线条，CSS animation 2500ms linear infinite（top: -2px → top: 100%）
- [x] 6.2 实现打字机函数 `typewriter(text, container, speed=60)`，逐字追加字符
- [x] 6.3 实现文案序列：DEVELOPING YOUR DNA... → READING COLOUR SPECTRUM... → MAPPING YOUR SEASON...，打完暂停 500ms 再开始下一条
- [x] 6.4 文案序列结束后淡入 "ANALYSIS COMPLETE" 文字
- [x] 6.5 页面激活后立即调用 `season-engine` 执行异步计算，最短等待 3000ms 后跳转结果页

## 7. 季相计算引擎 (Season Engine)

- [x] 7.1 实现 sRGB → 线性 RGB → XYZ(D65) → L\*a\*b\* 色彩转换函数
- [x] 7.2 实现 `sampleLabFromPhoto(base64)` 函数：Canvas 绘制、取中心 60×60px 均值、调用色彩转换
- [x] 7.3 实现 `calcDimensions(quizAnswers)` 函数：按维度映射表计算 { E, O, T, X } 归一化得分
- [x] 7.4 实现 `mapToSeason(lab, dimensions)` 函数：根据 Lab 值和维度映射 12 季相 ID
- [x] 7.5 实现 `calculate()` 主函数：读取 localStorage，有照片则权重 0.4/0.6，无照片则权重 1.0，写入 `smse_season`
- [x] 7.6 为每个季相编写完整元数据（中文名、英文名、关键词×3、主色、辅色×5、颜值优势文案）

## 8. 结果主页面 (Feature Story)

- [x] 8.1 实现页面激活时读取 `smse_season` 并调用 `ThemeManager.apply()` 切换全局主题
- [x] 8.2 渲染季相名称标题（中英文双语，≥48px），颜色使用 `--text-main`
- [x] 8.3 渲染名片区：主色背景（`--base-bg`），头像居中（优先 `smse_avatar`，否则用灵感生物 SVG），昵称叠印
- [x] 8.4 实现季相关键词水印（opacity: 0.08，rotate: -20deg，background repeat 铺满）
- [x] 8.5 渲染诊断报告区：根据季相读取颜值优势文案，排版为杂志快评样式
- [x] 8.6 实现配色色板：5 个 `--palette-N` 色块，每块添加 CSS `transform: rotate(随机 -3deg 至 3deg)` 拼贴效果
- [x] 8.7 底部添加"生成分享图"按钮（跳转分享页）和"重新测试"链接（清除 smse_ 数据回首页）

## 9. 分享导出页 (Share Export)

- [x] 9.1 创建 `#share-card` 容器（固定 375×500px，内嵌名片 + 简版报告），样式与结果页名片区一致
- [x] 9.2 引入 html2canvas（CDN），实现 `generateShareImage()` 函数（scale: 2，输出 750×1000px PNG）
- [x] 9.3 等待 `document.fonts.ready` 后再执行截图
- [x] 9.4 实现"保存到相册"逻辑：Android 创建 `<a download>` 触发下载；iOS Safari 检测后打开新标签页 + 提示长按保存
- [x] 9.5 实现"去发布"逻辑：`navigator.clipboard.write()` 写入图片 Blob；不可用时降级打开新标签页
- [x] 9.6 截图过程中显示 loading 遮罩，完成后消失并展示两个操作按钮

## 10. 收尾与测试

- [x] 10.1 在 iOS Safari 16+ 和 Android Chrome 118+ 完整流程测试（摄像头、存储、分享）
- [x] 10.2 验证 localStorage 总用量不超过 5MB（昵称 + 灵感生物 + 头像 + 照片 + 答案 + 季相）
- [x] 10.3 验证 12 个季相的 ThemeManager 样式切换均正常
- [x] 10.4 验证 html2canvas 分享图包含正确的头像、昵称和季相信息，3:4 比例无裁切
- [x] 10.5 验证无自拍时季相计算降级（仅问卷）仍能给出合理结果
- [x] 10.6 移动端全屏体验检查（无横向溢出、动效无卡顿、字体加载正常）
