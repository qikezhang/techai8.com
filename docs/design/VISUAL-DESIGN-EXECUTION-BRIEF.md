# TECHAI8 / WORLDVIEW 视觉设计冲刺任务书

- 任务编号：DESIGN-SPRINT-01
- 版本：V1.4
- 日期：2026-11-28
- 执行分支：codex/techai8-worldview-phase0（或负责人批准的设计分支）
- 工作区：/Volumes/xbb-home/github/techai8.com
- 任务性质：设计与交互原型，不是生产前端开发
- 验收人：项目负责人

> DESIGN-SPRINT-01 已交付高保真评审稿，待负责人签收。本任务书保留交付范围，并为当前观众设计差异提供验收入口。目标是交付一套可以审阅、比较、修改并签收的完整设计系统和高保真原型。未获得负责人签收前，不得将设计直接整合进正式 Hugo 页面或 Creator Studio 业务代码。

> 语言范围以 [WORLDVIEW 语言与 Agent 检索策略](../product/LANGUAGE-AND-AGENT-STRATEGY.md) 为准：产品 UI 和标准内容英语单语；Agent 查询可跨语言，API/MCP 返回英语。
>
> 英语文案和 Creator Studio 页面状态见 [首页与转化规范](HOMEPAGE-MESSAGING-AND-CREATOR-CONVERSION.md)。服务承诺由 [产品与商业方案](../product/PRODUCT-AND-BUSINESS-PLAN.md) 维护。

## 1. 本次任务目标

先设计观众如何选择适合当下场景的慢视频并顺利观看，再给创作者、Agent 与搜索各自的明确入口。Creator Studio 应清楚呈现提交、分析、订单和交付。Agent 和搜索能找到有来源的结构化内容与官方播放链接。

最终交付必须包括品牌视觉、设计系统、页面信息架构、高保真页面、可交互原型、桌面和移动截图、组件规范及设计验收报告。所有新产品 UI 和标准内容统一英语，不做多语言版本。

## 2. 项目背景与不可改变的产品事实

### 2.1 品牌层级

- 母品牌：TECHAI8 ∞ — Technology. AI. Infinite Possibilities.
- 品牌理念：无限探索，持续进化。
- 第一阶段产品：WORLDVIEW — Independent Video Discovery & Intelligence.
- 产品主张：Discover What Others Miss.
- 辅助表达：AI Understands. People Experience. Together, We Discover.
- 创作者服务：Video Story VIP.
- 单视频公开交付：Video Passport.
- 编辑发现栏目：Hidden Gems.

不得把 TECHAI8、WORLDVIEW、Video Story VIP 设计成三个互不相关的网站。

### 2.2 产品定位

WORLDVIEW 第一阶段只专注小众、新发、低曝光、高品质氛围艺术视频。内容包括自然环境、咖啡馆氛围、学习专注、冥想、睡眠、慢电视和独立视觉艺术。

我们不是视频托管平台，也不是 YouTube 的替代播放器。视频仍通过 YouTube 官方链接或允许的官方嵌入播放。

### 2.3 商业事实

观众免费。YouTube 控制官方播放器内的广告与播放，页面不得遮挡、注入、替换、阻止广告或承诺收益。创作者委托的免费 AI-only 与逐视频 VIP 按 [产品与商业方案](../product/PRODUCT-AND-BUSINESS-PLAN.md) 展示。保留编辑独立和授权披露。

## 3. 设计方向：Infinity Editorial

核心气质：

**科技的理性 + 艺术的审美 + 人的真实体验。**

目标是让网站看起来像一家拥有独立审美和专业编辑能力的 AI 原生发现机构，而不是普通 AI SaaS、博客或视频链接目录。

必须体现：

1. Curated：经过选择、有明确编辑判断。
2. Cinematic：大幅作品图、电影感、节奏和留白。
3. Human：创作者、体验贡献者和真实故事。
4. Intelligent：AI 分析清晰、可读、可验证。
5. Trustworthy：来源、授权、付费关系和不确定性透明。

禁止：

- 通用蓝紫渐变、发光芯片、机器人头像。
- 密集堆叠 YouTube 式缩略图。
- 纯文字博客式首页。
- 无依据的综合评分、排名或认证徽章。
- 将付费收录伪装成完全独立的自然推荐。
- 虚构真实用户、创作者、身份或评价。
- 自动播放带声音的视频。
- 为了视觉效果牺牲加载速度、可读性和键盘可用性。

## 4. 品牌标志设计任务

基于已有 A/B/C 三个黑白方向继续深化，不要直接把结构草图当成最终 Logo。

### 方向 A：偏心双环

两个比例不同、中心略微错位的环形成数字 8 的负形。需要验证小尺寸识别度和字标组合。

### 方向 B：片框双窗

上下两个取景框形状组成 8 的结构，体现视频画框和发现窗口。需要避免与常见影视、相机图标混淆。

### 方向 C：连续线字标

一条连续线形成双弧路径，与 TECHAI8 字标组合，体现无限探索和持续发现。需要避免退化成通用无限符号。

每个方向必须展示：

- 黑底白字。
- 白底黑字。
- 仅图形符号。
- TECHAI8 横向字标。
- WORLDVIEW 产品组合。
- 16px favicon / 32px 图标。
- Passport 封面署名。
- Creator Studio 导航应用。
- 英语品牌组合和原始非英语标题 fallback 的显示效果。

请比较三个方向的识别度、缩小效果、可读性、独特性、可扩展性和潜在商标相似风险，给出推荐，但最终由负责人选择。

未经负责人批准，不得宣布 Logo 定稿或用于生产。

## 5. 视觉系统

### 5.1 色彩基线

| Token | 色值 | 用途 |
|---|---|---|
| Ink | #171B19 | 主文字、深色背景 |
| Paper | #F5F3ED | 主页面背景 |
| White | #FFFFFF | 卡片和阅读区域 |
| Moss | #718777 | 品牌强调色 |
| Moss Dark | #405C4A | 深色按钮和强调文字 |
| Mist | #E5EAE4 | 柔和区块 |
| Amber | #C49A68 | 少量艺术性细节 |
| Slate | #747B76 | 次级文字，需对比度测试 |
| Border | #E2E2DA | 边框和分隔线 |

可以提出细微优化，但必须说明理由并维护 token 一致性。所有文本和交互状态满足 WCAG 2.2 AA。

### 5.2 字体

- 英文标题：测试 Instrument Serif、Fraunces 或同类编辑衬线字体。
- 英文 UI：Inter 或系统无衬线字体。
- 原始非英语标题和获准引用：使用合理的系统字体 fallback，不引入完整 CJK UI 字体包。
- 数字、价格、订单号和时间码使用清晰数字字形。

正式引入字体前核实授权和加载性能。所有 UI、导航、表单、报告和文章均按英语设计；仅对原始非英语文本检查 fallback。

### 5.3 排版和布局

桌面参考尺寸：

- Display 56–72px。
- H1 42–52px。
- H2 30–36px。
- H3 22–26px。
- 正文 16–18px。
- 注释 12–14px。
- 正文宽度 680–760px。
- Passport 内容宽度 1000–1200px。
- 主容器最大宽度 1280px。

网格：桌面 12 列、平板 8 列、手机 4 列。间距使用 4px 基础倍数。圆角和阴影克制，以排版、留白和图片建立层级。

## 6. 内容和素材规则

### 6.1 第一方样板作品

优先用项目自有慢视频频道 A Living Reverie of Nature 的两部候选样板：

- Scottish Starlit Countryside，YouTube ID：S2DIbEwcqyc。
- Northern Lights，YouTube ID：8Ldj86ZIUT0。

使用前重新核实 YouTube 当前标题、缩略图、时长、公开状态、嵌入状态和素材权利。历史频道数据不可直接作为当前数据。

### 6.2 素材优先级

1. 项目自有且确认可用于本网站的真实视频帧、缩略图和静态图。
2. 创作者明确授权的素材。
3. 经许可的设计素材。
4. 仅用于结构示意的 CSS/几何占位。

不能使用通用图库或 AI 生成的风景图冒充真实样板作品。不能使用 AI 生成的人像冒充创作者或体验者。

如果本地缺少授权素材，先使用标记清楚的占位图，并在素材清单中列出需要负责人提供的内容，不要擅自下载或复制完整 YouTube 视频。

### 6.3 素材台账

每个实际素材记录：

- 文件名和资产 ID。
- 原始来源及作者。
- 所属视频及时间点。
- 使用许可和许可范围。
- 是否允许公开、裁切、缩略图、社交分享。
- 授权日期和有效期。
- 撤回联系人或流程。
- Alt text。
- 处理版本和导出尺寸。

## 7. 必须设计的页面

### 7.1 TECHAI8 / WORLDVIEW 首页

首屏说明适合哪些使用目的、可以免费发现和观看，以及如何开始。支持 [首页专项规范](HOMEPAGE-MESSAGING-AND-CREATOR-CONVERSION.md) 的主次行动。保留 AI + Human + Agent 的方法说明和 Creator Studio 入口。已截取的旧首屏作为设计证据保留。

### 7.2 Discover

设计搜索、场景筛选、关键词、鲜度、相对曝光、视觉风格、声音类型、时长和结果卡片。

必须展示：默认结果、筛选后结果、无结果、清空筛选、加载和错误状态。所有筛选都应对应未来真实数据字段。

### 7.3 Hidden Gems

展示 Fresh Finds、Hidden Gems、Discovered 三种内容状态。

作品卡片要表达：
- 作品本身。
- 创作者和发布时间。
- 相对曝光状态。
- 场景和视听标签。
- 一句话发现理由。
- 证据或人工复核状态。

不能仅用神秘分数或装饰性奖章表达品质。付费与编辑排序必须清楚区分。

### 7.4 Video Passport

这是最重要的公开页面，必须做最高保真度。

内容顺序：

1. 作品封面、标题、创作者和官方 YouTube 播放入口。
2. 一句话作品定位和场景标签。
3. Video Intelligence Overview。
4. Visual Identity。
5. Audio Identity。
6. Temporal Experience。
7. Artistic Originality。
8. Emotional Experience。
9. Scene Suitability。
10. Production Quality。
11. Discovery Potential。
12. 证据时间线、分析覆盖和未检查范围。
13. Creator Story。
14. Audience Experience。
15. Original Editorial Story。
16. 来源、授权和商业关系披露。
17. Hidden Gems 状态和相关作品。
18. Ask ChatGPT about this video：可复制的中立搜索提问模板、Search enabled 说明和未找到时的直接 URL 回退。不得保证 ChatGPT 一定搜索、引用或推荐。

桌面版可使用侧边证据导航；移动版保持自然单列阅读。时间码、证据和披露必须易于理解。未评估维度显示 Not Assessed。

### 7.5 Creator Stories

采用独立杂志文章布局，区分创作者原话、用户体验、AI 辅助分析和编辑总结。显示资料来源和授权状态。

### 7.6 Creator Profile

显示经授权的创作者名称、频道链接、自我介绍、作品风格、已收录作品和故事。不要显示未授权联系方式。

### 7.7 Creator VIP 销售页

首屏文案方向：

**Your Video Deserves More Than a View Count.**

先展示真实样板 Video Passport，再解释每日两个免费 AI-only 分析与 VIP 真人体验和故事服务的区别。

必须完整呈现以下步骤，并将频道和视频资格验证放在任何 AI 分析前：
1. Create an Account & Verify Channel：注册、验证邮箱，使用公开简介挑战码验证频道控制权；Owner 可选 OAuth 快速通道。
2. Submit a Public Video：只接受已公开发布且 channel_id 与已验证频道一致的视频；Private、Unlisted、Scheduled、Live/Upcoming 均拒绝。
3. Get 2 Free AI Analyses Daily：每个已验证频道每日最多两个新视频 AI-only 分析和基础收录；不包含真人体验、访谈或 Creator Story。
4. Meet Your Proposed Experience Contributor：查看明确同意公开的拟匹配用户简介。
5. Commission the Full Video Story：显示 US$3.99 首单、US$10 后续订单，以及有效推荐奖励。
6. AI Analysis + Human Experience + Creator Interview：付款后启动完整生产。
7. Review & Publish：创作者事实复核、编辑审核、Passport 和故事发布。
8. Share & Refer：有效推荐新创作者完成首笔付费订单后，推荐人下一部视频可享 US$3.99。

必须明确：
- 免费 AI-only 分析提供自动化视频理解和基础档案，但不包含真人体验、真人访谈、创作者采访、Creator Story 或原创编辑文章。
- 创作者可以先免费收录，不需要购买 VIP 才能获得 AI-only 档案。
- 选择 VIP 升级后，先展示已授权的拟匹配体验者简介、服务范围、优惠券和最终价格。
- 付款后启动真人体验研究、创作者采访、故事编辑和增强版 Passport。
- 体验贡献者报酬与正负评价无关。
- 不保证播放量、搜索排名、Agent 推荐或 Hidden Gems 入选。
- 付费委托、有偿研究和第一方样板关系均披露。

CTA：Get 2 Free AI Analyses Daily / View Sample Passport。

### 7.8 Creator Studio

同一品牌系统，但更偏效率。必须设计频道验证门禁、公开视频归属预检、每日免费 AI-only 额度和档案、可选 VIP 升级、付款前体验者匹配与优惠券、付款后完整生产的端到端状态：

- New Submission。
- Channel Verification / Channel Control Verified。
- Public Video Eligibility Check。
- Daily Free AI-only Quota / AI-only Discovery Record。
- VIP Upgrade Scope。
- Proposed Experience Contributor Profile。
- Coupon Entry / Discount Breakdown。
- Paid Production Timeline。
- Contributor Experience Status。
- Creator Interview Questions / Responses。
- Story Draft & Factual Review。
- Final Report / Passport Delivery。
- Referral Link / Referred Creator Status / US$3.99 Reward。

价格和状态由服务端数据驱动。尚未确认的体验者必须显示 Proposed Match，不得假装已分配。贡献者个人资料仅显示明确授权公开的字段。AI-only 档案不得伪装成 VIP 真人体验报告，不得模拟真实付款成功。

推荐奖励仅在新创作者完成首笔真实付费订单后解锁；不以 YouTube 互动或正面评价为条件。

### 7.9 Contributor Portal

设计：
- 任务列表。
- 任务详情和预计时长/报酬。
- 研究说明与同意书。
- 作品体验和问题回答。
- 资料授权选择。
- 提交状态。
- 报酬状态。

必须清楚表达：报酬与评价正负无关，不要求 YouTube 点赞、评论、订阅或转发。

### 7.10 Agent / Developer

以开发者文档为主，展示数据字段、REST API、未来 MCP、来源、授权、更新频率、限制和示例响应。

### 7.11 Trust / Methodology

设计 About、WORLDVIEW Methodology、Editorial Independence、AI Usage Disclosure、Paid Research Disclosure、Creator Commission Disclosure、Privacy、Terms、Copyright & Takedown 和 Contact 的信息结构。

### 7.12 ChatGPT Discovery Prompt

Video Passport 和创作者交付页必须设计可复制的 Ask ChatGPT about this video 卡片。提示词使用中立、证据导向的表述，要求 ChatGPT Search 查找公开的 Passport 和 Creator Story，评估视频与用户场景是否匹配，并区分 AI 分析、真实用户体验和创作者提供的事实。

显示 Search enabled 使用说明。若 ChatGPT Search 找不到页面，允许用户粘贴 Passport URL 作为直接阅读回退，但不得把直接阅读说成搜索发现成功。不得暗示 ChatGPT 必定推荐或背书。完整英文提示词见 HOMEPAGE-MESSAGING-AND-CREATOR-CONVERSION.md。

## 8. 设计系统和组件

建立可复用组件：

- SiteHeader / SiteFooter / BrandMark。
- HeroFeature / FeaturedVideoCard / VideoCard。
- CreatorCard / StoryCard。
- DiscoveryFilter / SceneChip / DiscoveryReason。
- PassportSection / IntelligenceMetric / EvidenceTimeline。
- SourceDisclosure / AudienceProfile / CreatorProfileHeader。
- OrderStatus / PriceBlock / CTAButton。
- EmptyState / ErrorState / ConsentPanel。
- FormField / StepProgress / PaymentSummary。
- PreliminaryReviewPanel / ContributorMatchCard / ProductionTimeline。
- ReferralRewardPanel / ChatGPTPromptCard。

每个组件定义用途、变体、尺寸、状态、数据输入、键盘行为和响应式规则。不能把业务状态写死在视觉组件里。

## 9. 英语单语产品与响应式要求

WORLDVIEW 第一阶段严格采用 English-only：

- TECHAI8 / WORLDVIEW 公开网站使用英语。
- Creator Studio 使用英语。
- Contributor Portal 使用英语。
- Video Passport、Creator Story、AI 分析和公开文章使用英语。
- Agent / Developer 文档和 REST/MCP 标准输出使用英语。
- 不建设语言切换器、中文/日文/西语等 UI、本地化路由、翻译页面或多语言 Passport。
- 不为新 WORLDVIEW 页面生成 hreflang。
- 不承诺翻译服务。

保留原始资料的语言属性：

- YouTube 原始标题、频道名称和创作者原文按授权范围原样保留。
- 已知原始语言记录为 source_language。
- 标准分析、编辑标题（如需要）、故事和 Passport 使用英语。
- 不把机器翻译伪装成创作者原话。
- 原始非英语文本只需有系统字体 fallback，不作为多语言版式验收要求。

Agent 检索语言与网站语言分开：

- Agent 可以用任意语言发送自然语言 query。
- 检索层使用语言无关的 canonical tag IDs，以及经过验证的跨语言语义检索或 query normalization。
- API/MCP 返回标准英语内容，并明确 content_language=en 和 source_language。
- 不提供 locale 参数或重复的本地化内容字段；Agent 自行面向终端用户翻译。
- 必须以中、日、西等代表性查询测试跨语言召回；未通过测试不得宣称跨语言检索已支持。

现有旧站繁体中文和日文 URL 属于 legacy 网站资产：
- 本次设计不删除旧页面、不关闭旧语言路由。
- 不把旧语言 URL 统一重定向到英文首页。
- 任何历史 URL 迁移必须先逐 URL 审核外链、索引和等价目标，并获负责人批准。
- Channel3 OAuth 页面按独立保护规范保留。

至少检查以下视口：

- 360px 手机。
- 390px 手机。
- 768px 平板。
- 1024px 笔记本。
- 1440px 桌面。
- 1920px 大屏。

核心高保真页面必须提供 1440px 和 390px 两个版本。其他页面至少提供桌面和手机布局。检查英语标题长度、导航、价格、时间码、按钮和表格溢出。

## 10. 交互原型要求

建立可在本地打开的交互式设计原型。可以使用独立 HTML/CSS/JS，不要求连接真实后端。

必须能够演示：

- 页面导航和返回。
- Discover 搜索、筛选、清空和无结果。
- Passport 八维展开、证据时间线和来源披露。
- Creator VIP 的价格和服务流程。
- Studio 的订单状态、下一步动作和报告预览。
- Contributor 任务说明、授权选择和提交状态。
- Agent Discovery 演示：分别输入英语、中文、日语或西班牙语查询，映射到同一 canonical 标签和同一组英文 Passport 结果；页面本身不切换语言。若只是原型模拟，必须明确标注 Sample / Prototype，不得声称真实跨语言检索已经上线。

所有模拟数据标注为 Sample / Prototype。不得模拟真实付款成功、真实研究完成或真实用户评价。

## 11. 无障碍、性能和信任验收

以 WCAG 2.2 AA 为目标：

- 文本对比度。
- 键盘完整操作。
- 可见焦点。
- 单一清晰 H1 和语义导航。
- 表单标签和错误说明。
- 图片 alt。
- 状态不只靠颜色表达。
- reduced-motion 支持。
- 200% 放大无关键内容丢失。

性能设计要求：
- 首屏主图尺寸合理。
- 非首屏图片延迟加载。
- 首页不自动加载大量 YouTube iframe。
- 点击后再加载播放器。
- 不引入不必要的动画和第三方脚本。

信任要求：
- 区分 AI Analyzed、Human Experience Collected、Creator Responded、Editorially Reviewed、Paid Creator Commission、Compensated Research Contributor、Not Independently Verified 和 Not Assessed。
- 不用一个 Verified 徽章代表所有验证类型。
- 不展示虚构的研究者、创作者肖像或用户评价。

## 12. 设计交付物

请在 docs/design/ 下提交：

1. VISUAL-DESIGN-SYSTEM.md：最终品牌、Logo、色彩、字体、排版、间距和图标。
2. PAGE-BY-PAGE-DESIGN-SPEC.md：每个页面的布局、状态、内容顺序和交互。
3. COMPONENT-CATALOG.md：组件目录和状态。
4. CONTENT-ART-DIRECTION.md：素材规范、图片比例、版权、压缩和 alt。
5. RESPONSIVE-AND-ACCESSIBILITY.md：视口、键盘、读屏、对比度和性能。
6. DESIGN-DECISIONS.md：方案比较、推荐理由、负责人决策和待确认事项。
7. DESIGN-REVIEW-REPORT.md：交付清单、截图索引、测试结果和剩余问题。
8. ASSET-REGISTER.md：实际使用素材、来源、授权和缺失素材。
9. HOMEPAGE-MESSAGING-AND-CREATOR-CONVERSION.md：首页使命文案、每日免费 AI-only 漏斗、VIP 升级、体验者资料、优惠券、推荐奖励和 ChatGPT 提问模板。

同时提交：
- 三个 Logo 方向展示页。
- 首页高保真桌面和手机原型。
- Video Passport 高保真桌面和手机原型。
- Discover / Hidden Gems 原型。
- Creator VIP 原型。
- Creator Studio 原型。
- Contributor Portal 原型。
- Agent / Trust 页面原型。
- 本地可交互的完整设计预览。
- 截图目录，按页面和视口命名。

## 13. 执行阶段

### D0：设计前审计
阅读本任务书、产品商业方案、视觉规范、Phase 0 审计和当前结构原型。核对真实素材、原始标题/语言元数据和英语交付字段。输出缺失素材和问题清单；不制作翻译页面。

### D1：品牌方向
深化 A/B/C 三个 Logo 方向，展示黑白、反白、小尺寸和产品组合。给出推荐及取舍。

### D2：设计系统
确定颜色、字体、排版、网格、间距、图像、状态、组件和交互规范。

### D3：核心公开页面
先完成首页使命叙事、Discover、Hidden Gems、Video Passport、Creator Stories 和 ChatGPT 提问卡片。

### D4：商业与后台页面
完成 Creator VIP、Creator Studio 的每日两个免费 AI-only 额度、AI-only 档案、可选 VIP 升级、拟匹配体验者、优惠券、付款后生产和推荐奖励流程，以及 Contributor Portal。

### D5：Agent 与信任页面
完成 Agent / Developer、Methodology 和 Trust 页面。

### D6：交互原型和响应式验证
完成 360–1920px 检查、英语排版、键盘和无障碍检查、跨语言 Agent 查询演示、ChatGPT Search 提问卡片、截图和问题修复。

### D7：设计签收
提交完整预览、截图、决策记录、素材台账和验收报告。完成下列观众体验补充，取得负责人对原高保真和补充包的明确签收后，方可启动正式前台。

## 14. 严格执行边界

本任务允许：
- 读取现有仓库和文档。
- 阅读公开页面和已授权素材。
- 在 docs/design/ 下创建设计文档、原型和截图。
- 使用明确标注的示意素材。
- 调整设计原型，不影响生产。

本任务禁止：
- 修改生产 Hugo 模板、正式 CSS、生产导航和内容页面。
- 修改 Cloudflare、DNS、OAuth 或生产设置。
- 触发生产部署。
- 真实支付或真实 API 付费调用。
- 下载或复制未经授权的 YouTube 视频。
- 使用虚构身份或虚构用户评价作为真实样板。
- 未经负责人批准定稿 Logo 或将原型上线。

## 15. 最终验收标准

负责人应能通过一个本地预览完整审阅产品，而不需要阅读代码才能理解设计。

验收必须回答：

1. 访客能否在 5 秒内理解口号、产品初心、AI + 人的分工，以及 Agent 价值？
2. 是否说明优秀新秀作品可能被海量内容和既有热门作品遮蔽，同时避免把低播放量等同于高品质？
3. 创作者是否能理解每日两个免费 AI-only 分析/收录、VIP 拟匹配体验者、优惠券和付款启动真人体验/故事的顺序？
4. 体验贡献者的公开资料是否仅限本人明确授权的字段？
5. 推荐奖励是否以新创作者完成首笔真实付费订单为条件，而非点赞、评论或好评？
6. ChatGPT 提问模板是否中立、可复制，并明确不保证搜索发现或推荐？
7. 首页是否突出真实作品和独立发现价值？
8. Video Passport 是否足以成为创作者愿意分享的专业交付？
9. Creator VIP 是否清楚说明收费换来的内容，而不承诺虚假流量？
10. Creator Studio 是否让订单、下一步和交付一目了然？
11. Contributor Portal 是否清楚说明任务、报酬和授权？
12. Agent 是否能快速找到数据字段、来源和使用限制？
13. 桌面和手机英语体验是否一致？原始非英语标题是否能正确显示？Agent 是否能用不同语言查询并获得英语结果？
14. 是否没有未经授权的素材、虚假评价和错误认证？
15. 是否有足够的截图、原型和文档供前端工程直接实施？

**完成本任务后暂停，不要直接进入全站正式代码开发。等待负责人签收视觉方向和高保真原型，再将批准的设计交给 R1 实施。**


## 观众体验补充任务

**状态：待设计，完成后 Pending Owner Approval。** 保留 [原高保真原型与 72 张截图](DESIGN-REVIEW-REPORT.md)。制作单独的页面差异、状态图和交互证据，按 [页面规格](PAGE-BY-PAGE-DESIGN-SPEC.md#观众页面设计差异) 验收。

| 验收面 | 需提交并验证的设计 |
|---|---|
| 场景入口和卡片 | 首页主行动、七个父场景、子筛选、声音/时长等独立筛选及场景理由。在 360/390、768/1024、1440px 核验可扫读，选择、清空和空状态可键盘访问。 |
| 播放入口和退路 | Discover → Passport → 官方点击播放。覆盖等待、禁嵌、不可用、官方链接和窄屏样式。保留原生广告、控件、链接和品牌区域，注明广告由 YouTube 决定。 |
| 手机与电视 | 设计手机打开 YouTube、后续在 YouTube 或设备端选择支持方式的引导。覆盖未安装、未配对、不支持、断线和回到站内。把 Cast、AirPlay、电视应用和继续播放作为条件路径，只有实测可用的组合才能承诺。 |
| 收藏、同步与继续播放 | 建立未登录、已保存、列表、偏好、同步冲突、离线和删除状态。区分找回已打开作品、可验证位置恢复和无位置时从头打开。V3/V4 状态按计划标记。 |
| 评审证据 | 提交桌面、平板、手机核心流程及电视衔接状态，附键盘焦点、屏幕阅读、200% 缩放、失败回退、英文可用状态和问题清单。设计演示与真实设备实测分别记录。 |

验收通过后由负责人签收。播放器 API、位置采集或电视能力不由视觉评审替代，按 [工程验证](../engineering/VERIFICATION.md) 执行。
