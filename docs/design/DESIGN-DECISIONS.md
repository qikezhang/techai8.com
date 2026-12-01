# Infinity Editorial 视觉审计与方向评审

Infinity Editorial — Technology, Art & Human Experience。TECHAI8 是母品牌，WORLDVIEW 是首个发现产品。首页先让观众看到作品和发现理由；Passport 按作品、证据与人的体验组织；Studio 让创作者一眼找到当前订单和下一步。

## 旧站观察

2026-11-27 在线上首页核验浏览器布局和无障碍树，并抽查现有英语、繁体中文和日文历史 HTML、文章和主题配置。旧站桌面首屏以文字为主，导航有窄屏断行，部分旧栏目链接不完整；内容仍突出 AI、FinTech、Web3 和旧数字记者设定，缺少作品封面、发现理由、编辑过程和观看入口。

| 保留的基础 | R1 调整 |
|---|---|
| Blowfish 搜索、跳转主内容和文章可读性；旧语言切换属于历史站点功能，WORLDVIEW 不延续 | 缩短导航、移动端收纳、单一 H1、明确主动作 |
| 历史文章、旧语言 canonical、Sitemap 和 Channel3 静态页 | 增加 WORLDVIEW 内容入口和结构化词汇，保留历史 URL |
| 现有图片和视频能力 | 加入授权媒体图像系统、作品比例、证据和来源组件 |
| 现有 GA4 和分类数据 | 预览关闭采集，真实字段驱动搜索，旧广告脚本在 R1 清理 |

## 三个黑白 Logo 方向

| 方向 | 标志构想 | 应用 | 评审点 |
|---|---|---|---|
| A 偏心双环 | 上环略小，腰线偏移，以双环负形形成紧凑数字 8 | 暖纸首页刊头、Passport 封面署名、Studio 单色栏头 | 16px 两孔是否分明、反白字标是否有识别度 |
| B 片框双窗 | 两个上下堆叠的圆角开口，切角对齐形成取景框 | 首页图文区、Passport 证据栏、Studio 横排 | 小尺寸断线、与影视标志相似性 |
| C 连续线字标 | 一线经错位双弧连接，配紧凑 TECHAI8 字标 | 首页刊头、Passport 档案署名、Studio 图标 | 窄屏识别度、与通用无限符号的区别 |

结构原型暂以 A 作为页面对齐参考，不代表已选定。最终方向由负责人选择。评审同时看黑底白字、白底黑字、favicon/16px、单色章和英语品牌应用。R1 再做商标与视觉相似性核查。

## 语言决策

WORLDVIEW 第一阶段 English-only。网站、Creator Studio、Contributor Portal、Passport、故事、API/MCP 标准输出均为英语。Agent 查询可使用任意语言，检索到语言无关的 canonical tag IDs 后返回英语结果，由 Agent 负责用户语言表达。保留创作者原始标题、频道名和原始语言元数据，不提供翻译服务。现有繁中和日文历史 URL 作为 legacy 资产保留，任何删除或重定向必须逐 URL 审核。详细规则见 [语言与 Agent 检索策略](../product/LANGUAGE-AND-AGENT-STRATEGY.md)。

## Phase 0 原型状态

docs/design/prototype.html 是可交互的低保真结构原型，使用 CSS 几何占位和虚构示例条目。它用于验证页面顺序、筛选行为和信息结构，不是高保真视觉，也不是实际业务页面。

Phase 0 浏览器检查覆盖 360、390、768、1024、1440、1920px。正式高保真设计、授权素材、截图和组件验收须按 [视觉设计执行任务书](VISUAL-DESIGN-EXECUTION-BRIEF.md) 完成。

## Phase 0 交接索引

- [视觉设计规范](VISUAL-DESIGN-PLAN.md)
- [完整视觉设计执行任务书](VISUAL-DESIGN-EXECUTION-BRIEF.md)
- [六页原型计划](PAGE-BY-PAGE-DESIGN-SPEC.md)
- [视觉系统](VISUAL-DESIGN-SYSTEM.md)
- [组件目录](COMPONENT-CATALOG.md)
- [作品素材指导](CONTENT-ART-DIRECTION.md)
- [响应式与无障碍](RESPONSIVE-AND-ACCESSIBILITY.md)

设计签收后再进入正式 Hugo 模板和共享 token 实施。

## 2026-11-28 高保真评审记录

- **品牌推荐 A，待签收。** 偏心双环在 16px 仍有两个可辨认开口，在工作台窄刊头也保得住字标间距。B 的片框语义清楚，在相机/影视图标中辨识风险更高。C 的连续线方向适合横向刊头，小尺寸重叠更紧，容易出现常见无限符号的联想。三者均列入相似性复核，原型只用 A 作为版式样例。见[A/B/C 评审页](sprint-01/index.html?page=brand)。
- **原 Sprint 01 首页刊头。** 当时的首页专项要求优先于 Phase 0 的作品先行描述。主张和使命同屏，作品图在桌面并排，在手机紧跟核心动作与信任声明。AI、用户、创作者与 Agent 依规定顺序展开，真实样板在方法解释之后。
- **Passport 区分证据边界。** 本轮只有来源缩略图可核验；八维组件支持时间、覆盖、置信度与人工复核。实际可见构图与示例时间点分别呈现。独立编辑判断、真实用户体验和创作者原话待执行与授权。
- **付款后使用独立样例。** 提交后走元数据降级，轻量分析通过另一个标记例展示。表单仅保存于当前打开的原型。待核验样例订单不会变成已支付订单，单独的生产记录用于看时间线、采访、事实复核和交付通知。
- **外部连接与政策。** 源视频仅通过官方链接打开。Agent 例子用词语归一化映射，并保留空结果。生产 REST/MCP、真实检索、退款与推荐归因、商标审查及素材许可均保留签核项。


## 观众体验补充决策 · 2026-11-28

- **产品方向已定义，设计待补。** 首页以免费场景发现为首要任务。使用目的与音画、景别、时长和设备分开呈现。Passport 上的观看动作及其官方替代路径可一眼找到。
- **播放可用性 Pending Validation。** 设计保留 YouTube 原生区域和广告。保存、继续打开、位置恢复及电视衔接是不同状态，使用经实测的条件路径。绝不将原型动作当作功能实测。
- **Pending Owner Approval。** 审阅原高保真、品牌方向和 [新增设计验收](VISUAL-DESIGN-EXECUTION-BRIEF.md#观众体验补充任务) 后签收。此条记录 2026-11-28 交接门槛。2026-12-01 的本地 AI-first 工作按后续决定实施。

## AI-first 补充设计 · 2026-12-01

- 首页主行动 **Create My AI Discovery Prompt**，辅助主张 **Discover What Others Miss.**。Discover 和 Hidden Gems 为辅助浏览。
- 沿用 Infinity Editorial，使用待批准的原 A/B/C 之外不新增标志方向。首屏采用排版和经标注的原有本地评审素材；原版证据独立保留。
- 生成器共用静态双范围模板，显示真实搜索限制。Passport 与 Story 样板明确首方、未评估与未获授权内容。
- 本地切片先验证。签收与公开样板仍为 **Pending Owner Approval**，见 [补充验收](DESIGN-REVIEW-REPORT.md#ai-first-补充验收)。
