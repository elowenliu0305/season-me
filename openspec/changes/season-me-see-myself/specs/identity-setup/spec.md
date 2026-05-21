## ADDED Requirements

### Requirement: 昵称输入
身份设定页 SHALL 提供下划线样式大字号（≥32px）输入框，用户输入昵称（1-20字符），实时存储至 `localStorage`（key: `smse_nickname`）。

#### Scenario: 输入有效昵称
- **WHEN** 用户在昵称输入框输入内容
- **THEN** 输入内容实时显示，完成输入后存入 localStorage

#### Scenario: 昵称为空尝试继续
- **WHEN** 用户未输入昵称直接点击 NEXT
- **THEN** 输入框下方显示提示文字 "请为你的美学档案命名"，阻止跳转

### Requirement: 灵感生物选择
页面 SHALL 展示 8 个 SVG 极简线条灵感生物头像（天鹅 swan、豹子 leopard、蝴蝶 butterfly、猫 cat、孔雀 peacock、鹿 deer、狐狸 fox、鸢尾 iris），用户 MUST 选择其中一个，选中状态 SHALL 存储至 `smse_spirit`。

#### Scenario: 选中灵感生物
- **WHEN** 用户点击某个灵感生物图标
- **THEN** 该图标背景出现淡色光晕（box-shadow + 季相预览色），其他图标光晕消失，选中状态持久化

#### Scenario: 页面回访时恢复选中状态
- **WHEN** 用户返回身份设定页
- **THEN** 之前选中的灵感生物保持高亮，昵称输入框恢复之前的内容

### Requirement: 用户头像上传
用户 SHALL 可选上传自定义头像照片，系统 SHALL 在前端将其裁剪为圆形并压缩至 200px × 200px，以 Base64 存入 `smse_avatar`（≤ 50KB）。

#### Scenario: 上传图片后处理
- **WHEN** 用户选择图片文件
- **THEN** 系统在 Canvas 中执行圆形裁剪 + 缩放至 200px，以 JPEG quality=0.8 压缩，结果显示为当前选中头像预览

#### Scenario: 上传图片超出压缩后大小
- **WHEN** 压缩后 Base64 仍超过 50KB
- **THEN** 进一步降低 quality 至 0.6 重新压缩，直至满足大小要求

### Requirement: 页眉标识
页面顶部 SHALL 显示 `01 IDENTITY` 标签 + 极细横线（1px），模拟时尚杂志章节标记风格。

#### Scenario: 页眉显示
- **WHEN** 身份设定页激活
- **THEN** 顶部显示期号标签和分割横线
