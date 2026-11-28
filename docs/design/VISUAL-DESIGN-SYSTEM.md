# Infinity Editorial 视觉系统

采用编辑刊物层级。封面优先，叙述和判断分开。Ink `#171B19` 与 Paper `#F5F3ED` 为主，White `#FFFFFF` 用于阅读面。Moss `#718777`、Moss Dark `#405C4A`、Mist `#E5EAE4` 用于导向和交互。Amber `#C49A68` 少量出现。Border `#E2E2DA` 用于装饰线，功能边界需要足够对比度。正文和状态使用满足对比的深色。Slate `#747B76` 在 Paper 上须测试后再用于小字。

WORLDVIEW 使用英语单语 UI。建议英文 Instrument Serif 或 Fraunces 做刊头、Inter/系统字体做 UI。费用、进度时间与时间码使用清晰的等宽数字。字体引入前验证许可证和加载开销。原始视频标题或获准引用可能包含非英语字符，只需提供合理系统字体 fallback，不引入完整 CJK UI 字体包。原型以系统衬线与系统无衬线展示层级。

桌面 Display 56–72px，H1 42–52px，H2 30–36px，H3 22–26px，正文 16–18px，注解 12–14px。正文栏 680–760px，Passport 1000–1200px，外容器 1280px。桌面、平板、手机用 12/8/4 列，间距取 4 的倍数。主图 12–16px 边角，卡片 8–12px，按钮 8px。Studio 使用同一色彩、状态和焦点规范，采用 UI 字体、紧凑间距与清楚的表单/账本。

## DESIGN-SPRINT-01 实作基线 · 2026-11-28

| 用途 | 原型方案 |
|---|---|
| 品牌 | TECHAI8 ∞ 出现在刊头。WORLDVIEW 作副字标。Video Story VIP 和 Creator Studio 沿用同一字标与色彩。A/B/C 见[标志评审页](sprint-01/index.html?page=brand)。 |
| 标题 | 自托管 Instrument Serif 正体和斜体。桌面 Hero 在 1440px 采用约 96px 的刊头字号，作为首屏专用层级。Passport 标题约 86px。小屏按宽度收缩，保留相同字号关系。普通模块与工作台使用各自的紧凑层级。 |
| 正文与数字 | 系统 Sans，正文 16px，首屏和表单分别调整行高。等宽字体用于时间码、流程编号和 Agent 数据。源标题保留原始字符，依赖系统字形回退。 |
| 色调 | 暖纸与 Mist 作为阅读、状态和工作台底色。Hero 使用 `#1C2620`，深色区正文用 `#D4DDD1`，第二行刊头 `#E0C6A7`。正文次级色用 `#535D55`。 |
| 栅格 | 外容器 1280px，Passport 1192px，Story 720px。CSS Grid 用列比例落实桌面图文、平板缩窄和手机单列。各版位遵循 12/8/4 列的布局意图。 |
| 组件 | 主按钮实底，次按钮描边，文字链接保留下划线。44px 为表单控件与主动作基准。焦点轮廓 3px。圆角主要为 6/8/10/12px。 |
| 信息质地 | Passport 在媒体下直接披露第一方关系。AI、体验、创作者原话、编辑观察各有来源标签。`Not Assessed`、`Cover only` 和 `Proposed Match` 保留文字状态。 |
| 视觉节奏 | 大幅作品封面、比例明显的刊头、横向规则线和紧凑的证据行。占位与样本状态使用信息标签，避免装饰性徽章和未验证分数。 |

原型字体及 OFL 1.1 许可证见[素材台账](ASSET-REGISTER.md)，色彩验证见[无障碍检查](RESPONSIVE-AND-ACCESSIBILITY.md)。母品牌候选标志仍待负责人选定。
