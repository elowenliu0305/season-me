## ADDED Requirements

### Requirement: 季相计算公式
季相引擎 SHALL 按公式计算最终结果：`最终季相 = Lab色彩分析得分 × 0.4 + 问卷维度得分 × 0.6`，输出 12 季相之一。当无有效自拍时，SHALL 仅使用问卷得分（权重 1.0）。

#### Scenario: 完整计算（有自拍）
- **WHEN** smse_photo 和 smse_quiz 均存在
- **THEN** 引擎执行 Lab 分析 + 维度加权，输出最终季相字符串写入 smse_season

#### Scenario: 仅问卷计算（无自拍）
- **WHEN** smse_quiz 存在但 smse_photo 不存在
- **THEN** 引擎仅使用问卷维度得分（权重提升至 1.0），输出最终季相

### Requirement: Lab 色彩采样
引擎 SHALL 从 smse_photo Base64 中创建 Canvas，取图像中心 60×60px 区域像素均值，经 sRGB → 线性 RGB → CIE XYZ(D65) → L\*a\*b\* 转换，得到 L、a、b 三个值。

#### Scenario: 采样执行
- **WHEN** 引擎开始 Lab 分析
- **THEN** 在 OffscreenCanvas（或普通 Canvas）中绘制图像，读取中心区域像素，完成色彩空间转换，L/a/b 值精确到小数点后两位

### Requirement: 维度得分计算
引擎 SHALL 将 5 题答案（smse_quiz）映射至 4 个维度（E/O/T/X）并归一化至 0-1 范围：

| 题号 | 选项A | 选项B | 选项C | 选项D | 影响维度 |
|------|-------|-------|-------|-------|---------|
| Q1 | E+1,O+1 | E+1 | — | O+1 | E/O |
| Q2 | T-1,X+1 | X+1 | T+1 | X-1 | T/X |
| Q3 | T-1,E-1 | E+1 | T+1 | E-1 | T/E |
| Q4 | T-1,E-1 | O+1 | T+1 | E+1 | T/E/O |
| Q5 | O+1,E-1 | E+1,T+1 | T+1,X-1 | E-1,T-1 | 综合 |

#### Scenario: 维度得分输出
- **WHEN** 引擎处理 smse_quiz
- **THEN** 输出 { E: 0-1, O: 0-1, T: 0-1, X: 0-1 } 四维得分对象

### Requirement: 12 季相映射
引擎 SHALL 根据 Lab 值和维度得分综合判断，映射至 12 季相：

**春季（暖·明·鲜）**：明亮春(bright-spring) / 暖春(warm-spring) / 柔春(light-spring)
**夏季（冷·柔·淡）**：柔夏(light-summer) / 冷夏(cool-summer) / 优雅夏(soft-summer)
**秋季（暖·深·浓）**：暖秋(warm-autumn) / 深秋(deep-autumn) / 柔秋(soft-autumn)
**冬季（冷·深·鲜）**：深冬(deep-winter) / 冷冬(cool-winter) / 明亮冬(bright-winter)

判断规则：L\* > 65 → 春/夏倾向；L\* < 50 → 秋/冬倾向；a\* > 5 + T维度高 → 暖季；b\* < -5 + T维度低 → 冷季；E高 → 明亮/鲜；E低 + X低 → 柔。

#### Scenario: 季相映射输出
- **WHEN** 计算完成
- **THEN** 返回 12 季相 ID 之一（如 "soft-summer"），写入 smse_season

### Requirement: 季相元数据
系统 SHALL 为每个季相维护元数据对象，包含：中文名、英文名、关键词数组（≥3个）、主色（hex）、辅色数组（5个 hex）、颜值优势文案（2-3句）。

#### Scenario: 元数据查询
- **WHEN** 传入季相 ID
- **THEN** 返回完整元数据对象，所有字段均有值
