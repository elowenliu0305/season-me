## ADDED Requirements

### Requirement: 名片区渲染
结果页上半部 SHALL 渲染用户专属名片：背景为季相主色（`--base-bg`），灵感生物 SVG 头像居中显示（若用户上传则使用上传头像），昵称叠印于头像下方，背景若隐若现地印有季相关键词（如 "SOFT · COOL · MUTED"，opacity: 0.08，旋转 -20deg）。

#### Scenario: 名片区展示
- **WHEN** 结果页激活
- **THEN** 名片区以季相主色背景渲染，头像、昵称、关键词水印均正确显示

#### Scenario: 无上传头像时
- **WHEN** 用户未上传自定义头像
- **THEN** 使用用户选择的灵感生物 SVG 作为名片头像，SVG 颜色切换为季相强调色

### Requirement: 诊断报告区
名片区下方 SHALL 展示诊断报告，包含：① 颜值优势：2-3 句杂志快评式文案（根据季相从预设模板中选取）；② 配色色板：5 个代表色以不规则色块拼接展示（拼贴画风格，色块大小/角度略有随机偏移）。

#### Scenario: 文案展示
- **WHEN** 结果页渲染
- **THEN** 显示与当前季相对应的颜值优势文案，语气为杂志编辑风格（如"你天生拥有…"）

#### Scenario: 色板展示
- **WHEN** 结果页渲染
- **THEN** 5 个季相代表色以拼贴色块形式排列，每个色块轻微旋转（-3deg 至 3deg 随机），整体呈现拼贴杂志感

### Requirement: 季相标题展示
结果页顶部 SHALL 大字体展示季相名称（中英文双语，如"柔夏 / SOFT SUMMER"），字号不低于 48px，颜色为 `--text-main`。

#### Scenario: 季相名称
- **WHEN** 结果页激活
- **THEN** 正确的季相中英文名称以大字体显示在页面顶部

### Requirement: 重新测试入口
页面底部 SHALL 提供"重新测试"链接，点击后清除所有 `smse_` localStorage 数据并返回首页。

#### Scenario: 重新测试
- **WHEN** 用户点击重新测试
- **THEN** 清除 localStorage 中所有 smse_ 前缀 key，页面跳转至首页
