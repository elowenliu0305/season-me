## ADDED Requirements

### Requirement: 分享图生成
系统 SHALL 使用 html2canvas 截取 `#share-card` DOM 节点（固定宽高 375×500px，3:4 比例），以 `scale: 2` 输出 750×1000px 高清 PNG。

#### Scenario: 生成分享图
- **WHEN** 用户点击"保存分享图"
- **THEN** html2canvas 开始截图，期间显示 loading 状态，完成后触发下载或分享

#### Scenario: 字体未加载完成时
- **WHEN** 用户点击保存时字体尚未加载
- **THEN** 系统等待 `document.fonts.ready` resolve 后再执行 html2canvas

### Requirement: 头像 Base64 处理
分享图中的头像 SHALL 以 Base64 Data URL 形式嵌入，避免 Canvas 跨域污染（tainted canvas）报错。

#### Scenario: 上传头像嵌入
- **WHEN** 用户上传了自定义头像
- **THEN** Canvas 中使用已存储的 smse_avatar Base64 数据，无需网络请求

#### Scenario: SVG 灵感生物头像嵌入
- **WHEN** 用户使用灵感生物 SVG 头像
- **THEN** SVG 以内联方式或 Blob URL 嵌入，不触发 CORS 问题

### Requirement: 保存到相册
系统 SHALL 通过创建临时 `<a download="season-me-{nickname}.png">` 元素触发浏览器下载，支持 Android Chrome 和 iOS Safari。

#### Scenario: Android Chrome 下载
- **WHEN** 用户在 Android Chrome 点击保存
- **THEN** PNG 文件以文件名 "season-me-{nickname}.png" 自动下载至设备

#### Scenario: iOS Safari 保存
- **WHEN** 用户在 iOS Safari 点击保存
- **THEN** 图片在新标签页打开，显示提示文字 "长按图片即可保存到相册"

### Requirement: 跳转发布
系统 SHALL 提供"去发布"按钮，点击后将图片 Blob URL 存入剪贴板（如果 Clipboard API 可用），并显示提示"图片已复制，可直接粘贴至小红书/微信"。

#### Scenario: 复制成功
- **WHEN** 用户点击"去发布"且 Clipboard API 可用
- **THEN** 图片内容写入剪贴板，显示成功提示 toast

#### Scenario: Clipboard API 不可用
- **WHEN** 浏览器不支持 Clipboard API
- **THEN** 降级为仅打开图片新标签页，提示用户截图分享
