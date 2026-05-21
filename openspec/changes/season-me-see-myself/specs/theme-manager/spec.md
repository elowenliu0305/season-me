## ADDED Requirements

### Requirement: ThemeManager 类
系统 SHALL 封装 `ThemeManager` 静态类，提供 `apply(seasonId)` 方法，调用后立即切换 `:root` CSS 变量至对应季相主题，视觉变化在下一帧渲染生效。

#### Scenario: 应用主题
- **WHEN** 调用 ThemeManager.apply('soft-summer')
- **THEN** document.documentElement 的 CSS 变量更新为柔夏主题值，页面颜色在渲染帧内生效

#### Scenario: 无效季相 ID
- **WHEN** 传入未知季相 ID
- **THEN** 降级使用默认主题（cool-summer），不抛出错误

### Requirement: CSS 变量规范
ThemeManager SHALL 管理以下 CSS 变量（每个季相均须定义全套）：

| 变量名 | 用途 |
|--------|------|
| `--base-bg` | 杂志底色/名片背景 |
| `--accent-color` | 强调色（按钮、高亮、扫描线） |
| `--text-main` | 主标题文字色 |
| `--text-secondary` | 副文字色 |
| `--spirit-color` | 灵感生物 SVG 填充色 |
| `--glow-color` | 选中光晕颜色（rgba） |
| `--palette-1` 至 `--palette-5` | 5 个配色色板色值 |

#### Scenario: 变量完整性
- **WHEN** 对任意 12 个季相 ID 调用 apply()
- **THEN** 上述所有变量均被正确赋值，无 CSS 变量缺失

### Requirement: 12 季相主题数据
ThemeManager.THEMES SHALL 包含全部 12 个季相的主题数据，按暖/冷、明/深、鲜/柔分组命名。

#### Scenario: 主题数量
- **WHEN** 检查 ThemeManager.THEMES 对象
- **THEN** 包含且仅包含 12 个季相主题条目

### Requirement: 季相预览色
在身份设定页灵感生物选中前，ThemeManager SHALL 提供 `getPreviewGlow(spiritId)` 方法，返回与该灵感生物关联的季相预览光晕色（不需要完整主题，仅返回一个 rgba 色值）。

#### Scenario: 获取预览光晕
- **WHEN** 用户悬停/点击灵感生物图标
- **THEN** getPreviewGlow 返回该生物对应的特色光晕色，图标背景即时更新
