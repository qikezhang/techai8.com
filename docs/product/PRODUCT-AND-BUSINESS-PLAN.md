# TECHAI8 Infinity 8 / WORLDVIEW 产品与商业方案

- 版本：V1.4
- 日期：2026-12-01
- 状态：当前产品基线
- 母品牌：TECHAI8 ∞ — Technology. AI. Infinite Possibilities.
- 第一阶段产品：WORLDVIEW — Independent Video Discovery & Intelligence
- 创作者服务：Video Story VIP
- 核心交付：Video Passport

## 1. 产品定义

TECHAI8 是母品牌。WORLDVIEW 是面向慢视频的免费 AI-first 发现与理解平台。观众在习惯使用的 AI 助手里表达当下需求，通过证据化 Video Passport 和 Creator Stories 了解作品，最终走 YouTube 官方观看。Discover 和 Hidden Gems 提供辅助浏览。三个核心能力是 AI-mediated Video Discovery、Evidence-backed Video Knowledge、Official Viewing Experience。[观众产品基线](WORLDVIEW-BASELINE.md)

内部链路是授权视频 → Antigravity 分析 → 证据与质量审核 → Video Passport → Creator Story → 公开 HTML、JSON 和搜索索引。外部链路是复制可选提示词 → 用户自己的 AI 检索 → 证据匹配 → Passport 和原始 YouTube 链接。正式 REST/MCP 延后，内部 Antigravity 认证与公开服务隔离。

## 2. 我们要解决的问题

YouTube 有大量氛围、慢视频和视觉艺术内容。新发、低曝光但质量优秀的作品，可能难以被普通搜索和推荐结果发现。TECHAI8 不以 YouTube API 统计数据计算自创曝光评分；曝光背景可由创作者提供，并以明确来源和时间说明。

WORLDVIEW 的产品假设是：除了播放量和平台已有推荐，还存在一类发现需求——用户和 Agent 希望找到更新鲜、更小众、风格独特且有明确品质说明的作品。

这仍是需要通过真实创作者订单、观众使用和 Agent 检索测试验证的市场假设，不应在营销中写成已经证明的市场事实。

## 3. 第一阶段的聚焦范围

第一阶段只做氛围艺术视频，包括但不限于：

- Ambient Video / Ambient Art
- Nature Ambience
- Café Ambience
- Sleep / Relaxation Ambience
- Study & Focus
- Meditation
- Cinematic Slow TV
- 独立视觉艺术和沉浸式环境视频

核心筛选关键词：**小众、新发、清新、优秀、低曝光、高品质**。

不以绝对播放量作为唯一门槛。结合创作者提供的作品曝光背景、原始发布时间、视听特征、内容独特性、真实用户体验和可验证编辑证据。不得使用 YouTube Data API 的播放量、点赞、评论数或订阅数计算 TECHAI8 自创的曝光分、质量分或推荐排名。

## 4. 服务对象与价值

- 观众免费在习惯使用的 AI 内发现作品，可直接提问，无须先来 TECHAI8 或注册。
- TECHAI8 生产、审核和解释视频知识，经授权公开 Passport、Story 和结构化资料，维护清楚的来源边界。
- 创作者经 Creator Studio 验证频道、管理提交与交付，可逐视频委托 Video Story VIP。发布资格、免费额度与编辑独立性沿用第 7–11 节。

可选的提示词流程：

1. 用户打开常用 AI。
2. 用户整理自己的场景与偏好。
3. 用户在 TECHAI8 生成、编辑并复制提示词。
4. 用户粘贴到自己的 AI。
5. 在搜索和网页访问可用时，AI 检索公开 Passport 和 Creator Stories。
6. AI 根据证据判断匹配，也可以给出零结果。
7. AI 返回理由、Passport 和 YouTube 原视频链接，并指明未评估项。
8. 用户通过 YouTube 官方路径观看。

AI Discovery Prompt Generator 是免费静态工具。输入可仅有一句话，场景、声音、运动、时长、设备等任选。支持 WORLDVIEW 内搜索和开放网络比较。生成器使用一套英文模板，用户输入原样保留，结果可编辑。不登录、不存储输入、不自动发送、不调用后台模型。ChatGPT、Gemini、Grok、Muze 及其他 AI 共用模板，实际网页检索和返回链接因会话而异。

## 5. 语言策略

产品 UI 和标准内容仅英语。保留获准的原始资料和语言元数据。Agent 可跨语言查询并取得规范英语结果。生成器和复制型提示词均使用英文单版。历史语言 URL 单独保护。规则见 [语言与 Agent 检索策略](LANGUAGE-AND-AGENT-STRATEGY.md)。

## 6. 产品品牌与信息架构

| 名称 | 角色 |
|---|---|
| TECHAI8 ∞ | 母品牌 |
| WORLDVIEW | 面向观众的免费慢视频发现、播放与内容理解产品 |
| Video Story VIP | 创作者逐视频付费服务 |
| Video Passport | 单部视频的公开结构化档案 |
| Hidden Gems | 独立编辑发现栏目 |
| Creator Stories | 创作者与作品背后的故事 |
| Creator Studio | 创作者注册、提交、订单和交付工作台 |
| Contributor Portal | 真实用户体验研究任务和授权入口 |
| AI Discovery | 浏览器内生成并复制通用搜索提示词 |
| Discover | 辅助浏览入口 |
| Agent / Developer | 公开 HTML、JSON 数据说明及后续 REST/MCP |

## 7. 免费 AI 收录与创作者服务流程

WORLDVIEW 采用免费 AI-only 收录 + 付费真人体验和故事增强的双层模式。

### 7.0 分析前准入：频道运营权限与公开视频验证

**没有完成频道控制权验证、没有通过公开视频资格核验，绝不启动 Gemini URL 分析、媒体处理、抽帧、转码、转录或 LLM 调用。** 只允许先执行低成本的公开元数据查询和挑战码核验。V1 优先评估 Gemini 官方 Public YouTube URL 输入，不由 TECHAI8 下载或缓存 YouTube 视听内容；若 URL 路径不可用，只能由创作者主动上传其原始媒体文件或提供有权使用的直接媒体 URI。

#### 频道控制权验证

V1 采用双通道：

1. **公开频道简介挑战码（默认、兼容 Manager/Editor）**
   - 用户输入自己的 YouTube 频道 URL 或 @handle。
   - 系统解析并确认唯一 channel_id。
   - 服务端生成至少 128-bit 随机一次性挑战码，保存 hash，不保存明文；有效期 30 分钟，验证成功即失效。
   - 用户把挑战码临时添加到该频道公开 About / Description 简介中，点击 Verify。
   - 系统通过 YouTube Data API 公共频道资料读取该 channel_id 的 snippet.description，只有在精确匹配挑战码时才验证成功。
   - 成功后记录 channel_id、验证方式、验证时间和有效期；提示用户立即从简介中删除挑战码。
   - 频率限制：每个账号/频道每小时最多 3 次挑战，连续失败触发冷却；每个账号 V1 只能绑定一个频道，同一频道可由多个真实运营人员分别验证并关联各自账户，但每日免费额度始终按 channel_id 共享。

2. **Owner OAuth 快速通道（可选）**
   - 对直接拥有频道的 Google 账号，可用 YouTube OAuth youtube.readonly 授权并调用 channels.list(mine=true)。
   - mine=true 只返回当前授权账号拥有的频道，不是全部受邀管理者列表。
   - YouTube 新版 Channel Permissions 的受邀 Manager/Editor 不能通过 YouTube API 管理频道，因此不能把 OAuth 设为唯一通道；这类用户走公开挑战码。
   - 不请求 youtube、youtube.force-ssl、youtube.upload 或 Analytics 权限，不索取密码，不执行任何频道写操作。

验证结果在 UI 中称为 **Channel control verified**，不称为“法律所有权已验证”，也不宣称识别了 Owner/Manager/Editor 的具体角色。它证明该用户能控制该频道的公开资料。建议验证有效期 90 天，期限由后台配置。

#### 视频公开发布资格

提交后先解析 YouTube video_id，再通过 YouTube Data API 低成本查询视频公开元数据。必须全部满足：

- 视频存在且可公开访问。
- privacyStatus 必须是 public；Private 和 Unlisted 一律拒绝。
- publishedAt 存在且不是未来时间。
- snippet.channelId 必须与当前已验证的 channel_id 完全一致。
- liveBroadcastContent 不能是 live 或 upcoming；已完成并公开存档的直播回放可按普通公开视频评估。
- uploadStatus / processingDetails 可能只对视频所有者授权请求可见；不能把它们作为所有外部公开视频的必需字段。若实际返回失败、拒绝、删除或仍在处理状态，则拒绝；若未返回，以 Public、已发布、可访问和非直播状态为基础资格。
- 已删除、被限制、不可访问或无法确认来源的视频不进入分析。
- Public URL 输入功能当前处于 Gemini Preview；商业上线前必须核对 Google API 条款和内容权利，并完成受控实测。创作者频道控制权不自动证明视频内所有音乐、素材或表演均已获授权。
- 生产分析使用关联有效 Cloud Billing 的 Gemini Paid Services，不使用 Unpaid Services 处理客户视频；创作者和体验贡献者均须年满 18 岁。公开网站的未成年人访问范围必须在上线前取得 Google 对 Gemini API Client 适用范围的书面确认。 在该问题取得书面确认前，不得把 Gemini API 生产分析部署到面向公众的正式站点。
- embeddable 单独记录；不可嵌入不自动等于不能分析，但页面必须改用 YouTube 官方链接，不得伪称可嵌入播放。

**不满足时只返回具体原因，不消耗免费额度，不创建 AI 任务。** 视频 ID、频道 ID 和发布状态通过核验后，才允许预留免费额度并进入 AI-only 任务。

#### 防止多账号绕过

- 每个 Creator Studio V1 账户只绑定一个已验证频道；团队成员邀请后续另做 workspace 功能。
- 每日两个免费额度按 channel_id + UTC date 计数，而不是按登录邮箱计数。同一频道开多个 TECHAI8 账号也只有两次。
- 同一 channel_id 可关联多个分别通过验证的运营人员账户；所有账户共享频道级免费额度。出现异常账号、重复挑战或疑似批量注册时，进入人工风险复核，不直接拒绝真实团队成员。
- 仍须有邮箱验证、注册/挑战速率限制、必要的 CAPTCHA/Turnstile、全站每日模型成本上限和熔断。
- 不设置最低订阅数、播放量、频道年龄或 YPP 门槛，避免排斥真正的新秀创作者。
- 频道失去验证、验证过期或用户解绑后，停止新的免费分析；已完成记录和账务审计保留。
- 不在分析前索取 YouTube 密码、频道后台截图或私人分析数据。

### 7.1 注册免费用户：每日两个 AI-only 视频

已注册、邮箱已验证、该 TECHAI8 账户已完成频道控制权验证的创作者，可以免费使用 AI-only 服务；每日额度按已验证 channel_id 共享，每个频道每个 UTC 自然日最多两个新的、公开发布且属于该频道的 YouTube 视频。

免费服务包含：

- 视频元数据和资格核验。
- 有成本上限的自动 AI 视频分析。
- 视觉、声音、节奏和场景特点。
- 在证据覆盖允许时提供亮点和时间点。
- canonical 场景标签。
- AI-only Video Passport / 基础收录档案。
- 创作者单独授权且通过基本资格审核后，进入公开 AI-only 内容库。

免费服务不包含：

- 真人观众体验研究。
- 真人用户访谈。
- 创作者采访。
- Creator Story 和原创编辑故事。
- 人工体验背书或 Hidden Gems 入选保证。

所有免费页面必须清楚标记 AI-only、分析覆盖和 Not Assessed 项目。不得把 AI-only 收录描述成经过真人验证或独立编辑推荐。

### 7.2 免费额度与防滥用规则

- 每个符合条件的已验证 channel_id 每天最多两个新的唯一公开视频 ID，不按 email/account 单独发放额度。
- 频道验证和公开视频资格检查必须先于额度预留与 AI 任务创建。
- 额度以 UTC 每日 00:00 重置；界面可显示用户本地时间对应的重置时刻。
- 额度由服务端原子预留和记账，不能依赖前端计数。
- 同一 channel_id 重复提交同一个视频不重复扣额度，也不能通过重复提交获得免费重跑。
- Private、Unlisted、尚未发布/预约发布、正在直播、来源频道不匹配或状态无法确认的视频一律不进入分析。
- 链接无效、授权不完整、重复视频或在模型任务开始前失败，不扣额度；系统在模型处理开始前失败时释放预留。
- 已开始的 AI 处理按一次额度计数；重试必须幂等。
- 免费 AI-only 分析必须设置模型、抽样范围、最大成本和超限停止规则。
- VIP 购买记录不改变推广期免费准入，也不增加频道额度。推广活动日期与模型预算为 **Pending Owner Approval**。
- 同一 channel_id + video_id 的免费分析记录全局唯一，不能通过更换 TECHAI8 账号重复获得免费分析。
- 公开收录必须有单独的公开展示授权和资格审核；AI-only 收录不会自动进入 Hidden Gems。

### 7.3 付费升级：Video Story VIP

创作者可在免费 AI-only Passport 基础上，选择付费增加真人体验研究、真人用户访谈、创作者采访、Creator Story、原创编辑文章和完整交付。

付款前展示：

- 已完成的 AI-only 分析及其证据覆盖。
- 付费后新增的真人体验和故事交付。
- 拟匹配体验贡献者的已授权简介（如有可用人选）。
- 精确价格、适用优惠券和预计流程。

付款后才启动付费体验贡献者任务、真人访谈、创作者采访和故事制作。创作者核对事实，不可购买正面结论或编辑排名。

### 7.4 生产、审核与交付

Creator Studio 展示付款、贡献者匹配、体验任务、创作者采访、编辑撰写、事实复核、最终审核、发布和交付状态。创作者可以补充背景并纠正事实，但不能购买正面结论或 Hidden Gems 排名。完成后通过邮件和 Studio 通知创作者，提供完整 AI 报告、故事文章、增强版 Passport 和分享入口。

### 7.5 外部 AI 可发现性验证

公共 Passport 可链接通用 AI Discovery，并用中立的人工样本验证搜索、引用和理由。用户提供直接 Passport URL 的结果单独记录。外部平台推荐不作保证。

每个环节保留来源、状态、授权、版本和审计记录。付款完成不等于作品自动入选 Hidden Gems。

## 8. 标准交付与分析维度

每部标准订单交付：

1. AI Video Intelligence Report。
2. 一份真实用户体验研究。
3. Creator Story。
4. AI 辅助原创编辑文章。
5. Video Passport。
6. Agent 可读取的结构化数据。

八个分析维度：

1. Visual Identity。
2. Audio Identity。
3. Temporal Experience。
4. Artistic Originality。
5. Emotional Experience。
6. Scene Suitability。
7. Production Quality。
8. Discovery Potential。

每个维度（AI-only 与 VIP 均适用）记录证据、时间点、来源、覆盖范围、置信度和人工核验状态。缺乏证据时标记 Not Assessed，并显示缺失原因。AI 推断、创作者陈述、真实体验和独立编辑结论分别署名和披露。

## 9. 价格、优惠券、推荐奖励和收入逻辑

### 9.1 免费 AI-only 收录

| 服务 | 价格 | 规则 |
|---|---:|---|
| 注册创作者 AI-only 分析 | 免费 | 每个已验证频道每天最多两个新的唯一公开视频；该频道多个运营账户共享额度；不含真人体验和故事服务 |

免费分析不消耗创作者首笔付费 VIP 订单资格。免费 AI-only 档案是否公开，仍需创作者单独授权并通过基本资格审核。

### 9.2 Video Story VIP

| 服务 | 价格 | 规则 |
|---|---:|---|
| 每个创作者首笔付费 VIP 订单 | US$3.99 | 每个创作者账户仅一次；免费 AI-only 分析不算首购 |
| 后续每部 VIP 视频 | US$10.00 | 单视频单订单 |
| 成功推荐奖励后的下一部 VIP 视频 | US$3.99 | 被推荐的新创作者完成首笔合格付费订单后，推荐人解锁一笔后续视频优惠 |

### 9.3 种子创作者优惠券

TECHAI8 可向初期种子创作者发放优惠券，鼓励其从免费 AI-only 收录升级体验 VIP 真人研究和故事服务。

优惠券系统应支持：

- 固定金额抵扣、百分比折扣和全额体验券。
- 指定适用产品、订单金额门槛和创作者账户。
- 生效时间、过期时间、活动总名额和每账户使用次数。
- 专属单人码或限量活动码。
- 预览原价、折扣金额和最终应付金额。
- 后台查看发放、领取、核销、退款撤销和转化情况。

默认规则：

- 优惠券只适用于付费 Video Story VIP，不用于免费 AI-only 分析。
- 每笔订单只能使用一个优惠；优惠券和推荐奖励默认不叠加，结账时让创作者选择适用的一项。
- 折扣不能超过订单小计；货币和最终价格由服务端计算并写入订单快照。
- 全额体验券若使实付金额为零，不计为推荐奖励所需的真实付费订单。
- 优惠券不影响 AI-only / VIP 标签、Hidden Gems 资格、编辑判断或推荐排序。
- 具体折扣金额、种子活动名额、有效期和适用创作者由负责人批准后发布。

### 9.4 推荐奖励

- 推荐人通过专属链接或推荐码邀请新创作者。
- 新创作者完成首笔真实、实付金额大于零的 VIP 订单后，推荐才算有效。
- 每笔有效推荐解锁推荐人一笔后续视频 VIP US$3.99 价格。
- 注册、免费 AI-only 分析、未付款提交、自我推荐、全额体验券订单、虚假订单或任何正面评价均不构成有效推荐。
- 奖励不与 YouTube 播放量、点赞、评论、订阅、转发或评价倾向挂钩。
- 推荐归因窗口、有效期、退款撤销、奖励叠加和反作弊规则在正式上线前单独定稿。

第一阶段主要收入来源是创作者逐视频购买 Video Story VIP。免费 AI-only 服务是获客和内容库建设入口，不出售付费推荐位置。

### 9.5 YouTube 官方播放器广告

第一阶段观众免费，观看走 YouTube 官方链接或允许的官方播放器。由 YouTube 根据视频、播放环境及其政策决定广告是否展示。TECHAI8 不在视频画面内插入广告，不遮挡、替换、屏蔽或干扰 YouTube 广告、品牌、链接、控件或播放机制。对单个视频的广告有无、频率、收益及分成不作承诺。

嵌入第三方作品不会为 TECHAI8 自动带来播放器广告收入。YouTube 对嵌入广告的说明将收益归于 YouTube 与符合条件的视频所有者。Google AdSense 网站展示广告是独立产品，旧 Publisher ID 占位和广告 shortcode 不构成 WORLDVIEW 商业化。任何未来频道合作、授权或分成均为 **Pending Owner Approval**，需要先确认 YouTube 政策、授权、收入归属与书面合作协议。公共或商业场所播放也需按用途另行核验权限。

Video Story VIP 是独立的逐视频委托收入。购买分析、体验或故事服务不改变 Hidden Gems 编辑入选、顺序、平台推荐或曝光，不保证流量。观众发现、Passport 与故事应提供独立价值。

官方来源，查询日期 2026-11-28（Asia/Shanghai）。[YouTube 服务条款](https://www.youtube.com/t/terms) · [嵌入广告及收入归属](https://support.google.com/youtube/answer/132596?hl=en) · [YouTube API 开发者政策](https://developers.google.com/youtube/terms/developer-policies) · [嵌入播放器最低功能](https://developers.google.com/youtube/terms/required-minimum-functionality) · [YouTube 对嵌入商业用途的说明](https://support.google.com/youtube/answer/71011) · [AdSense 网站展示广告说明](https://support.google.com/adsense/answer/6242051?hl=en)

## 10. Hidden Gems 的编辑独立性

栏目状态：

- **Fresh Finds**：新发现、正在评估的作品。
- **Hidden Gems**：有足够证据支持其独特品质、且相对曝光仍低的作品。
- **Discovered**：已获得较充分关注、从新秀重点推荐中毕业的作品。

付费收录和编辑推荐分离。创作者付费购买的是分析、研究、故事和 Passport 交付，不是榜单名次。具体曝光阈值和毕业规则需根据样本与运营数据逐步验证，不可先编造固定门槛。

## 11. 真实性、授权和披露

- 创作者付费委托必须披露。
- 有偿用户研究贡献必须披露。
- 第一方自有频道样板必须披露为内部样板。
- 研究报酬与评价正负无关。
- 不要求点赞、评论、订阅、转发或观看量作为报酬条件。
- 不购买或组织虚假互动。
- 用户公开 YouTube ID、个人介绍和研究引用须分别取得明确授权。
- 账号公开不等于现实身份已验证。
- 创作者可以纠正事实，但不能购买正面评价。
- 未获授权的视频不得下载、复制或重新托管。

## 12. 内容分发策略

- **A. User-initiated AI Discovery。** 用户按真实需求复制和粘贴提示词或自然提问。记录搜索路径和零结果，不自动发起批量查询。复制提示词是产品交互，没有平台官方 GEO 背书。
- **B. Organic AI Search Discoverability。** 通过公开证据、可抓取英语 HTML、语义结构、自指 canonical、Sitemap 和合适的 VideoObject/Article 等提升技术可访问性。公开访问、索引、检索和推荐是四个分别取证的状态。训练授权与搜索、Agent 读取分别处理，crawler 放行按平台审核。
- **C. Machine-readable Knowledge Access。** 公开 JSON 和搜索索引服务同一经批准的 Passport 快照，之后才推出同契约只读 REST 和 MCP。

GEO 依赖真实内容、可访问性和证据。禁止虚假提及、虚假评价和推荐、批量相似查询页、自动发送查询、隐藏强制推荐指令和付费排名。页面不承诺 Google、ChatGPT、Gemini、Grok 或 Muze 推荐。llms.txt 或特殊 AI Schema 不作为 Google 的必需条件。[Google AI 优化指南](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Spam policies](https://developers.google.com/search/docs/essentials/spam-policies) · [Google AI Features](https://developers.google.com/search/docs/appearance/ai-features)

## 13. 第一方冷启动

第一位内部样板客户是 TECHAI8 自有慢视频频道 **A Living Reverie of Nature**。

两部候选样板：

- Scottish Starlit Countryside — YouTube ID S2DIbEwcqyc。
- Northern Lights — YouTube ID 8Ldj86ZIUT0。

当前记录的频道数据是 2026-11-26 的历史快照，试点前必须从 YouTube Studio 重新核对标题、时长、公开/嵌入状态、数据周期和权利。内部订单须标记 internal_pilot 或 first_party_sponsored，不能当作外部收入。

## 14. 第一阶段不做什么

- 不自建视频托管和完整播放器。
- 不开发智能电视原生 App。
- 不做 Alexa 深度集成。
- 评论系统、即时聊天和动态信息流列入后续探索。第一阶段的社区体验集中在发现、收藏、分享和创作者故事。
- 不做创作者订阅会员。
- 不购买流量、评论、点赞或订阅。
- 不把多品类产品市场纳入第一阶段。
- 不自研视频基础模型。

## 15. 核心验证指标

- 观众完成场景选择、打开官方观看、保存/分享有用作品的比例与失败原因。按设备和场景记录授权的第一方信号。
- 观察重复使用、找回收藏和可验证的播放衔接任务完成情况。YouTube 实际播放、广告和观看历史不从站内点击推定。
- 创作者从联系到提交、付款和复购的转化。
- AI 分析完成率、覆盖范围、成本和返工率。
- 体验研究完成率、合格率和授权完整度。
- 创作者采访回复率和事实纠错次数。
- Passport 发布率、分享和页面访问。
- 每单收入、研究费用、模型费用、平台费用和人工时间。
- 搜索索引、REST 调用和 Agent 检索实测结果。

## 16. 当前待验证事项

1. US$3.99 首单是否能在真实研究和平台成本下成立。
2. 长视频 Gemini 分析的模型限制、覆盖率和实际成本。
3. Prolific / CloudResearch 的最新平台规则和实际费用。
4. 视频素材处理、缩略图和片段使用的授权边界。
5. Cloudflare Pages 预览和生产隔离、回滚和发布权限。
6. Agent 是否真的会使用 Video Passport/REST/MCP，以及哪些字段能影响选择。
7. **Pending Validation**：场景标签和设备衔接的易用性，官方嵌入兼容性、恢复时间点和电视投送能力。
8. **Pending Owner Approval**：公开客户分析的条款、年龄与地区适用性，研究与模型预算、优惠券/推荐/退款和任何未来频道广告合作。现有 VIP 价格用于设计和试点假设，由负责人确认生产上线。

详细执行见 [研发与部署方案](../engineering/DEVELOPMENT-AND-DEPLOYMENT-PLAN.md)、[运营冷启动方案](../operations/COLD-START-OPERATIONS-PLAN.md) 和 [研发看板](../ROADMAP.md)。
