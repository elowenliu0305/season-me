## ADDED Requirements

### Requirement: 首页渲染
首页 SHALL 全屏展示杂志封面风格布局，超大衬线体品牌名垂直排列占据左侧约 1/3 宽度，右下角黄金分割位置提供 GET STARTED 圆形按钮，背景为极简呼吸感渐变。

#### Scenario: 页面加载
- **WHEN** 用户首次打开应用
- **THEN** 显示首页，品牌字母 "Season Me" 由下至上错落滑入（stagger 间隔 80ms/字母），动效在 600ms 内完成

#### Scenario: 启动按钮
- **WHEN** 用户点击 GET STARTED 按钮
- **THEN** 当前页面向左滑出，身份设定页从右滑入，过渡时长 400ms

### Requirement: 品牌排版
首页 SHALL 使用衬线体（Playfair Display 或同类）渲染品牌名，字号不小于 80px（移动端），字母间距（letter-spacing）为 -0.02em 以保持紧凑感。

#### Scenario: 字体加载失败时
- **WHEN** Google Fonts 加载超时或失败
- **THEN** 降级使用系统衬线字体（Georgia, serif），布局不崩坏

### Requirement: 背景渐变
首页背景 SHALL 为从米白（#FAF8F5）到极浅暖灰（#EDE9E3）的竖向渐变，营造呼吸感。

#### Scenario: 渐变显示
- **WHEN** 首页渲染完成
- **THEN** 背景呈现柔和的竖向渐变，无明显色块分界线
