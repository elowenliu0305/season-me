## ADDED Requirements

### Requirement: 加载界面视觉
显影实验室页 SHALL 全屏深黑背景（#0A0A0A），展示一条极细彩色亮线（2px 高，宽度 100%，颜色为当前季相色或默认渐变）从页面顶部缓慢滑至底部，扫描线完成一次全程约 2.5 秒。

#### Scenario: 扫描线动效
- **WHEN** Darkroom 页激活
- **THEN** 亮线从 top: 0 动画至 top: 100%，持续 2500ms，linear 缓动，循环执行直到分析完成

### Requirement: 打字机文案
页面 SHALL 以打字机效果逐字显示处理状态文案，文案序列为：
1. "DEVELOPING YOUR DNA..." （约 1.5s 打完）
2. "READING COLOUR SPECTRUM..." （约 2s）
3. "MAPPING YOUR SEASON..." （约 1.5s）

每条文案打完后暂停 0.5s 再开始下一条，全部完成后淡入 "ANALYSIS COMPLETE"。

#### Scenario: 文案序列播放
- **WHEN** Darkroom 页激活
- **THEN** 三条文案依次以打字机速度（约 60ms/字符）显示，最终显示 ANALYSIS COMPLETE

### Requirement: 分析计算时机
页面激活时 SHALL 立即在后台执行季相计算（`season-engine`），最短显示时长 3 秒（保证动效完整播放），计算完成且满足最短时长后跳转至结果页。

#### Scenario: 计算快于动效
- **WHEN** 季相计算在 1 秒内完成但动效尚未结束
- **THEN** 等待至 3 秒最短显示时长后跳转

#### Scenario: 计算慢于最短时长
- **WHEN** 季相计算超过 3 秒
- **THEN** 计算完成后立即跳转，不强制等待
