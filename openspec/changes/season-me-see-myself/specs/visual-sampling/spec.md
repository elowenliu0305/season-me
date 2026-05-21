## ADDED Requirements

### Requirement: 取景框界面
自拍上传页 SHALL 展示居中正方形取景框（占屏幕宽度 80%），四角有 L 形裁切线装饰，周边以等宽字体显示伪扫描参数（如 "ISO 400 · f/1.8 · 1/60s"）营造实验室仪器感。

#### Scenario: 取景框渲染
- **WHEN** 用户进入自拍上传页
- **THEN** 显示正方形取景框，四角 L 形装饰线可见，伪参数文字排列在框外边缘

### Requirement: 双入口采集
页面 SHALL 同时提供两个操作入口：①调用摄像头实时预览并拍照；②从相册/文件选择器上传图片。

#### Scenario: 摄像头拍照
- **WHEN** 用户点击拍照按钮
- **THEN** 调用 `getUserMedia({ video: { facingMode: 'user' } })`，摄像头画面实时显示在取景框内，拍照按钮变为"快门"状态

#### Scenario: 摄像头权限被拒绝
- **WHEN** 用户拒绝摄像头权限
- **THEN** 自动降级显示相册上传入口，不显示错误弹窗，仅更新提示文字

#### Scenario: 从相册上传
- **WHEN** 用户点击相册入口并选择图片
- **THEN** 图片以拍立得动效（先模糊 filter:blur(8px)，在 600ms 内线性过渡至清晰）显示在取景框内

### Requirement: 照片预处理
照片确认后 SHALL 在 Canvas 中执行中心裁剪（保持最大正方形）并压缩，以 Base64 JPEG（quality=0.7，≤ 200KB）存入 `smse_photo`。

#### Scenario: 照片存储
- **WHEN** 用户确认照片
- **THEN** 系统执行 Canvas 裁剪 + 压缩，结果写入 localStorage，跳转至 Darkroom 页

#### Scenario: 照片替换
- **WHEN** 用户点击"重拍"
- **THEN** 清除取景框内容，摄像头重新激活或文件选择器重新打开
