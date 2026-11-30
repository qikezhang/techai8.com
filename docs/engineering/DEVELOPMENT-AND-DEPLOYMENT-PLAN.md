# TECHAI8 Infinity 8 / WORLDVIEW

# 研发与部署实施方案（R&D and Deployment Plan）

- **版本：** V1.4
- **日期：** 2026-12-01
- **主域名：** https://techai8.com
- **主仓库：** https://github.com/qikezhang/techai8.com
- **品牌：** TECHAI8 ∞ — Technology. AI. Infinite Possibilities.
- **第一阶段产品：** WORLDVIEW — Independent Video Discovery &
  Intelligence
- **商业产品：** Video Story VIP
- **核心交付：** Video Passport

> 本文是当前工程实施基线。Phase 0 仓库与部署审计已完成；DESIGN-SPRINT-01 已交付本地高保真。先推进 P0–P5，允许隔离的本地 AI-first 切片。公开页面需签收。观众 V1–V4 与工程细目的依赖以 [路线图](../ROADMAP.md) 为准。所有生产操作必须经负责人批准。

------------------------------------------------------------------------

## 1. 项目目标与边界

### 1.1 项目目标

建设免费 AI-first 观众产品 WORLDVIEW，用户用自己的 AI 发现慢视频，可先生成复制提示词。从证据化 Passport 和 Creator Story 理解作品，再用 YouTube 官方路径观看。Discover 是辅助浏览。Creator Studio 独立承担频道验证、AI-only 提交及 VIP 交易和交付。

创作者能够：

1.  注册和登录。
2.  验证 YouTube 频道控制权，并关联已验证频道。
3.  充值服务余额或直接支付。
4.  提交 YouTube 视频链接。
5.  生成订单并查看生产进度。
6.  获得 AI 深度分析报告。
7.  获得真实用户体验研究结果。
8.  获得创作者故事和 AI 原创文章。
9.  获得公开 Video Passport 页面。
10. 分享页面给观众、合作伙伴和 Agent。

平台运营人员能够：

- 管理创作者、订单、付款和退款。
- 分配和审核体验贡献者任务。
- 管理用户授权。
- 运行 AI 分析和故事生产。
- 审核、发布和修订 Video Passport。
- 管理 Hidden Gems 编辑状态。
- 查看每单成本、处理时间和失败记录。

外部 Agent 能够通过公开页面、REST API 和后续 MCP 查询经授权的作品资料。

### 1.2 第一阶段范围

**必须建设：**

- TECHAI8 品牌首页。
- WORLDVIEW 静态 AI Discovery 生成器、辅助场景浏览与桌面、手机、平板官方播放入口。收藏、播放列表和场景偏好同步按 V3 推进。
- 创作者注册和 Creator Studio。
- 视频提交、支付、订单和交付。
- 服务余额/充值及交易账本。
- AI 视频分析工作流。
- 用户体验研究任务管理。
- 创作者故事采集和文章生产。
- Video Passport。
- Creator Profile。
- Hidden Gems。
- 基础 SEO、结构化数据、Sitemap。
- 公开 HTML / JSON 数据。只读 REST/MCP 在 P5 复用已稳定契约。
- 后台管理和审计日志。

**第一阶段不建设：**

- 自有视频托管和完整播放器。
- 智能电视原生 App。
- Alexa 深度集成。
- 大型社交社区。
- 创作者订阅制会员。
- 自动购买 YouTube 流量、评论、点赞或订阅。
- 多品类产品发现业务。
- 自研视频基础模型。

先独立验证氛围视频的 AI 发现与知识生产，再按 P4 推进完整商业闭环。

### 1.3 商业与编辑合同

资格、价格、优惠和编辑独立性由 [产品与商业方案](../product/PRODUCT-AND-BUSINESS-PLAN.md) 维护。实现必须从批准的商业配置冻结订单价格与履约范围。观众播放免费。YouTube 官方播放器广告与 Creator VIP 服务收入独立。现有 AdSense 占位和旧 shortcode 不构成 WORLDVIEW 收入路径。

## 2. 现有 GitHub 项目审计基线

### 2.1 已确认的现有资产

仓库：`qikezhang/techai8.com`

截至本方案编写时，已检查到：

- GitHub 仓库为公开仓库，默认分支 `main`。
- 现有网站基于 Hugo。
- 主题使用 Blowfish 子模块。
- 已配置英文、繁体中文和日文。
- 已有基础 Sitemap、RSS、JSON 输出和关联内容配置。
- 已有 Google Analytics 配置，ID 为 `G-DHLCW2VY08`，上线前必须确认 GA4
  属性仍然归项目所有并正常采集。
- 已有 YouTube 和 Cloudflare Images shortcodes。
- 已有文章、作者数据、图片资源和多语言首页。
- `static/channel3/` 与 `static/channel3/privacy/` 存在 Channel3 Google
  Drive OAuth 说明页面，必须保留。
- `static/_headers` 已设置部分安全响应头。
- `static/_redirects` 目前主要是示例内容。

### 2.2 已识别的旧配置和改版注意事项

现有项目文档部分内容已过期或与当前代码不一致：

- 旧版 README、PROJECT-STATUS 和 DEPLOYMENT 已归档；当前入口分别见根 README.md、PROJECT-STATUS.md 和 DEPLOYMENT.md。
- 主仓库没有根级 `.github/workflows/`；已确认 Cloudflare Pages GitHub App 检查，但精确 Build command、输出目录、生产分支和触发规则仍待账号核验。
- 旧 README 已归档；新项目导航和规范索引位于 docs/。
- `params.toml` 仍有旧科技媒体栏目和 AdSense 占位值。
- 旧作者配置中的历史数字记者设定不能继续作为真实编辑人员或真人背书展示。
- 现有多语言首页和 About 页面仍然是旧科技媒体定位，R1 设计与迁移时需要更新，但须保留旧 URL。
- `themes/blowfish` 通过 Git submodule 管理，构建时必须确认 submodule
  checkout 正常。

### 2.3 Phase 0 已完成的审计基线

Phase 0 已完成仓库、Hugo、Cloudflare Pages、DNS/HTTPS、SEO、robots、Channel3 OAuth、回滚候选和初步架构审计。不得重复把 Phase 0 当作未启动任务。

当前证据：

- 仓库与构建：[Phase 0 仓库审计](../upgrade/PHASE-0-REPOSITORY-AUDIT.md)
- 生产部署与回滚：[部署审计](../upgrade/DEPLOYMENT-AUDIT.md)
- 环境快照：[环境复核](../upgrade/ENVIRONMENT-READINESS-AUDIT.md)
- 架构取舍：[架构决策](../upgrade/ARCHITECTURE-DECISIONS.md)
- 当前工作项：[研发路线图](../ROADMAP.md)

尚待负责人提供账号只读证据：Cloudflare Pages 精确构建参数、生产分支和触发范围、可用回滚版本、GA4 数据流及 Search Console 属性。上述事项不阻塞视觉设计和本地研发，但阻塞生产发布。

------------------------------------------------------------------------

## 3. 目标系统架构

### 观众播放与跨设备边界

- **Web MVP**：公开 Hugo 页面提供桌面、手机、平板的场景列表、Passport、来源和官方观看链接。只有可嵌入且行得通的组合才在用户主动点击后加载官方 YouTube IFrame。满足 Google 的可视尺寸、控件、身份/Referer 及播放信号要求。窄布局低于最小播放器要求时使用官方链接。覆盖加载失败、地区/年龄限制、禁嵌、变私密、删除和离线。禁止重托管、代理媒体流、下载、缓存视听副本和人为影响观看或广告。站外观看始终有官方入口。
- **广告保真**：仅 YouTube 决定播放器广告。页面转场、Cookie 同意、缩略图与任何操作控件都不得遮挡播放器、广告、品牌或链接，也不得修改标准播放。Preview 关闭指 TECHAI8 旧站 AdSense/Analytics，并保留官方播放器行为。收益归属及引用见 [广告规则](../product/PRODUCT-AND-BUSINESS-PLAN.md#95-youtube-官方播放器广告)。
- **V3 用户数据（Proposed / Pending Validation）**：独立于公开 Passport 和创作者运营权限，按 WORLDVIEW 用户隔离收藏、列表及顺序、场景偏好与可选同意。用 WORLDVIEW work ID、服务端版本与幂等写入验证两个设备的新增/删除、排序冲突、重连、注销和删除传播。默认私有，公共页面、Agent 和分析事件均排除用户列表、历史和设备数据。保留期限、导出/删除路径、鉴权复用及冲突策略待验证和批准。
- **播放位置（Pending Validation）**：IFrame API 文档提供当前嵌入会话的 `onStateChange`、`getCurrentTime()` 和 `seekTo()`。需要验证 iframe 身份、可用事件、iOS/Android 切后台、广告和关键帧偏差、自动播放限制，以及用户主动恢复时误差。只在经批准与同意的 WORLDVIEW 会话内考虑保存位置。站外 YouTube、TV 或其他设备的播放历史和远程控制无接口承诺。无位置时重新打开作品，不能把点击当作观看或进度。
- **V4 电视衔接（Pending Validation）**：先测试手机官方链接 → YouTube app → 支持的 Cast/TV code/TV app，另测 iOS/iPadOS + 兼容 AirPlay 组合。在设备未配对、未安装 app、网络不符、限制和断线时回退。证据按浏览器、系统、app、目标设备及账号/网络条件记录。是否支持直接 embed 投送、跨端恢复或独立原生 iOS/Android/Apple TV/Android TV 取决于以上验证和负责人批准。

官方实现资料查询于 2026-11-28（Asia/Shanghai）。[IFrame API](https://developers.google.com/youtube/iframe_api_reference) · [播放器参数与尺寸](https://developers.google.com/youtube/player_parameters) · [YouTube 最低功能与身份要求](https://developers.google.com/youtube/terms/required-minimum-functionality) · [YouTube 电视连接](https://support.google.com/youtube/answer/7640706?hl=en)

### 3.1 总体架构

采用“静态公开发现和播放入口 + 动态创作者工作台 + 统一数据后端 + 异步 AI 生产”的结构。Viewer 账户和同步后端在 V3 验证其边界。

``` text
                    TECHAI8 / techai8.com
                              |
              +---------------+---------------+
              |                               |
       Public Discovery                 Creator Studio
       Hugo + Blowfish                  Dynamic Web App
              |                               |
       Video Passport                       API
       Creator Stories                        |
       Hidden Gems                            |
              |                               |
              +---------------+---------------+
                              |
                    Backend API / Services
                              |
          +-------------------+-------------------+
          |                   |                   |
      Supabase             Stripe             Job Queue
   Auth + PostgreSQL      Checkout           Worker/Jobs
          |                   |                   |
          +-------------------+-------------------+
                              |
                     AI Production Pipeline
                              |
             +----------------+----------------+
             |                |                |
          Gemini          OpenMontage        FFmpeg
       Video Analysis   Creator Media      Technical QA
             |                |                |
             +----------------+----------------+
                              |
                     Editorial / QA Review
                              |
                 Video Passport Publisher
                              |
                 Hugo Content + JSON + API
                              |
                   Search Engines / Agents
```

### 3.2 技术选型建议

| 模块                | 建议技术                                  | 说明                           |
|---------------------|-------------------------------------------|--------------------------------|
| 公开网站            | 现有 Hugo + Blowfish                      | 继续复用                       |
| 动态 Creator Studio | React/Next.js                             | 负责登录后交互                 |
| 数据库              | Supabase PostgreSQL                       | 统一业务数据                   |
| 用户认证            | Supabase Auth                             | Email、Google 登录             |
| 支付                | Stripe Checkout                           | 单笔付款和充值                 |
| 文件存储            | Supabase Storage（优先）/ Cloudflare R2（备选） | 私有报告、授权文件和允许存储的素材 |
| 后端 API            | TypeScript 服务或 Supabase Edge Functions | 订单、权限和业务逻辑           |
| 异步任务            | PostgreSQL jobs/outbox + worker           | 可靠执行 AI 工作流             |
| AI 视频分析         | Gemini API                                | 多模态分析                     |
| 媒体预处理          | OpenMontage + FFmpeg                      | 仅处理获得适当授权的素材       |
| Agent 接口          | REST API，后续 MCP                        | 公开数据检索                   |

技术栈可在 Phase 0 根据现有 Cloudflare
环境做最终确认，但不能为了追求新技术重写现有网站。

### 3.3 域名建议

- `https://techai8.com/`：公开主站。
- `/creator/`：创作者入口；如部署架构不适合路径路由，可暂用
  `studio.techai8.com`。
- `/video/{video_slug}/`：公开 Video Passport。
- `/creators/{creator_slug}/`：创作者主页。
- `/stories/{story_slug}/`：故事文章。
- `/discover/`：发现首页。
- `/hidden-gems/`：Hidden Gems。
- `/developers/`：Agent 开发者入口。
- `/api/v1/`：公开只读 API。

最终路由以 Phase 0 部署审计结果为准。

------------------------------------------------------------------------

## 4. 前台网站

### 4.1 品牌首页

品牌：

**TECHAI8 ∞ — Technology. AI. Infinite Possibilities.**

品牌理念：

无限探索，持续进化。

第一阶段产品品牌：

**WORLDVIEW — Discover What Others Miss.**

首页以 **Create My AI Discovery Prompt** 为主行动，支持免费签出生成、编辑和复制。Discover 提供辅助浏览，观看通过官方 YouTube。

导航：

- Discover
- Hidden Gems
- Stories
- Creators
- For Creators
- For Agents

提示词、知识数据和辅助 Discover 使用 [观众场景分类](../product/WORLDVIEW-BASELINE.md#scene-taxonomy-v1)。页面内容顺序与 CTA 由 [首页与转化设计](../design/HOMEPAGE-MESSAGING-AND-CREATOR-CONVERSION.md) 维护。场景词表与媒体特征分开建模。

### 4.2 Video Passport 页面

每部作品必须有独立、可索引的页面。

内容结构：

1.  视频标题、封面、频道和官方播放链接。
2.  视频基础元数据。
3.  Visual Identity。
4.  Audio Identity。
5.  Temporal Experience。
6.  Artistic Originality。
7.  Emotional Experience。
8.  Scene Suitability。
9.  Production Quality。
10. Discovery Potential。
11. Creator Story。
12. Audience Experience。
13. WORLDVIEW Original Article。
14. 来源、证据和授权披露。
15. Hidden Gems 状态。
16. 相关作品推荐。

使用 YouTube 官方嵌入播放器或官方链接。不得自行重新托管未经授权的
YouTube 视频。

### 4.3 Creator Profile

公开展示：

- 创作者名称和频道链接。
- 创作者自我介绍。
- 创作类型。
- 已收录作品。
- 已发布故事。
- 作品集合。

### 4.4 Hidden Gems

栏目：

- Fresh Finds：新发现。
- Hidden Gems：低曝光、高品质作品。
- Discovered：已获得充分关注、退出新秀推荐的作品。

付费收录与排名完全分离。

------------------------------------------------------------------------

## 5. Creator Studio：注册、充值、订单和交付

### 5.1 用户注册

支持：

- Google OAuth。
- Email 注册。
- Email 验证。
- 忘记密码。
- 账户资料管理。

创作者资料字段：

- user_id
- creator_name
- channel_url
- channel_id
- channel_handle
- channel_verification_status
- channel_verification_method
- channel_verified_at
- channel_verification_expires_at
- channel_last_checked_at
- country
- creator_bio
- contact_email
- profile_visibility
- consent_status

不要求创作者授予 TECHAI8 频道写入/管理权限。

### 5.2 充值与服务余额

用户明确需要充值和订单功能。

建议采用不可转让、不可提现的服务余额/credits，而不是设计成可转账的现金钱包。

初期充值档位由后台配置，不硬编码。

必须实现：

- Stripe Checkout 充值。
- Stripe webhook 验证。
- 充值入账。
- 订单扣款。
- 退款回退。
- 余额查询。
- 完整交易流水。
- 幂等处理。
- 充值和扣款审计。

上线前核查 Stripe 对预付服务额度、退款和适用地区的要求。

如果充值规则尚未通过审查，系统仍应支持直接单笔付款，不能阻塞首批订单。

### 5.3 视频提交

提交字段：

- YouTube URL。
- 已验证 Creator Channel。
- 创作背景（可选）。
- 作品类型。
- 采访参与意愿。
- 视频素材授权声明。
- 缩略图及其他资料使用授权。
- 是否允许公开 AI-only 收录（单独授权）。

准入顺序必须严格执行：

1. 用户邮箱已验证，频道控制权验证有效且未过期。
2. URL 格式验证并提取 video_id。
3. 查询 YouTube 公共元数据，确认视频存在、privacyStatus=public、publishedAt 已存在且非未来时间。
4. snippet.channelId 与当前已验证 channel_id 完全一致。
5. 排除 private、unlisted、预约发布、正在直播/即将直播、已删除、不可访问和状态不明的视频。
6. uploadStatus / processingDetails 可能只对视频所有者授权请求可见，不能作为所有外部公开视频的必需字段；若实际返回失败、拒绝、删除或仍在处理状态，则拒绝。否则以 Public、已发布、可公开访问、非 live/upcoming 为基础资格；embeddable 单独记录，不作为分析资格的唯一门槛。
7. 检查同一频道重复视频、历史免费分析和频道每日额度。
8. 所有资格通过后，才原子预留免费额度或允许创建 VIP 订单。
9. 任一检查失败，返回具体 reason code，不创建 AI job、不下载、不扣额度、不产生 LLM 成本。

**硬性规则：频道验证和公开视频核验必须发生在 Gemini URL 分析、OpenMontage、媒体下载、媒体预处理、抽帧、转码、转录和任何 LLM 调用之前。** 通过后优先评估 Gemini 官方 YouTube URL 输入；若该路径不可用，只能切换到创作者主动上传/提供且有权使用的原始媒体文件，不得默认从 YouTube 下载。详细验证方式、API 字段、挑战码安全和防滥用策略见 5.10A 与 5.11。

### 5.4 订单状态机

``` text
DRAFT
  |
PENDING_PAYMENT
  |
PAID
  |
METADATA_VALIDATION
  |
AI_ANALYSIS
  |
AUDIENCE_RESEARCH
  |
CREATOR_DIALOGUE
  |
EDITORIAL
  |
CREATOR_REVIEW
  |
PUBLISHED
  |
COMPLETED
```

异常状态：

- PAYMENT_FAILED
- NEEDS_CREATOR_INPUT
- RESEARCH_DELAYED
- REVISION_REQUIRED
- PROCESSING_FAILED
- REFUNDED
- CANCELLED

每次状态变化必须记录时间、操作者、原因和关联任务。

### 5.5 创作者订单页面

显示：

- 订单编号。
- 视频标题。
- 购买价格。
- 支付状态。
- 当前生产阶段。
- 预计交付时间。
- AI 报告。
- 故事文章。
- Video Passport。
- 修订和反馈入口。

------------------------------------------------------------------------

### 5.10 推荐奖励与优惠

- 推荐奖励仅在新创作者完成首笔真实付费订单后资格成立；注册、提交未付款、自我推荐或虚假订单均不触发。
- 每笔有效推荐最多创建一笔 US$3.99 后续视频优惠，作为推荐人下一笔合格视频订单的价格快照。
- 推荐码归因、有效订单、退款/争议撤销、奖励生成和兑换必须由服务端事务与幂等事件处理。
- 推荐人只可查看奖励是否解锁、可用或已兑换，不得读取被推荐人的私密订单、支付或个人资料。
- 归因窗口、有效期、叠加、退款反转和反作弊规则须由负责人批准后才能生产启用。

### 5.10A YouTube 媒体获取、Gemini URL 分析与 API 数据政策门禁

#### 首选：Gemini 直接处理公开 YouTube URL

#### Gemini API 生产账户、数据保护与年龄限制

- 生产环境处理任何创作者提交的视频、YouTube URL、提示词和研究资料时，必须通过关联有效 Cloud Billing 的 Gemini API 项目调用 Paid Services。创作者侧产品可以免费，但后台不能因此使用 Gemini Unpaid Services。
- Unpaid Services（包括 Gemini API 未付费配额）允许 Google 使用提交内容和生成响应改进产品，人工审核人员也可能读取/处理输入输出；不得将创作者视频、个人资料、访谈、未公开素材或其他敏感/保密信息发送到 Unpaid Services。
- Paid Services 要求 API 通过启用有效 Cloud Billing 的 Cloud Project 调用；官方条款说明 Paid Services 不会使用 prompts、files（包括视频）和 responses 改进 Google 产品，并按 Data Processing Addendum 处理。生产环境必须核实请求确实走 billing-enabled 项目，不能仅凭 API key 所属项目名称判断。
- Gemini API 要求 API 使用者年满 18 岁，且 API Client 不得面向或可能被 18 岁以下人士访问。V1 创作者账户和体验贡献者必须年满 18 岁；WORLDVIEW 公开发现页可能被未成年人访问，因此在公开上线前必须向 Google 书面确认静态 Passport/公开内容是否构成该 API Client 的一部分，或采取 Google 接受的访问隔离/其他模型服务方案。单独在 Creator Studio 加 18+ 勾选框，不自动解决公开网站的适用范围问题。
- EEA、瑞士和英国用户使用 Gemini API 时，官方条款要求只能使用 Paid Services。V1 生产默认全站使用 Paid Services，区域限制仍须按最新 available regions 与条款复核。
- 生产服务不得以个人 Google AI Ultra 订阅、Antigravity CLI 的个人认证或其凭据作为后台。正式客户运行环境须走已批准的项目级 Gemini API Paid Services，且商业、年龄、地区、权利和数据条款全部确认。
- Gemini YouTube URL 输入功能当前标记为 Preview，且文档注明功能价格/速率限制可能变化。即使当前该输入方式列为 no charge，也必须以 billing-enabled 项目、当前合同和账单实测确认数据处理等级与费用，不得将“该功能当前不单独收费”理解为可以使用 Unpaid Services 处理客户视频。

- 优先评估 Gemini API 文档支持的 YouTube URL 视频输入。请求直接提交公开 YouTube URL，由 Gemini 服务处理；TECHAI8 不自行从 YouTube 下载、复制、缓存或重新托管视听内容。
- Gemini 当前文档将 YouTube URL 输入标记为 Preview；只接受 Public 视频，不接受 Private / Unlisted。当前文档列出免费层每天最多 8 小时 YouTube 视频输入，付费层没有按视频时长设置的同类限制；功能、模型、配额、费率和限制可能变化，必须在 R3.2 对实际模型/账号实测后再冻结。
- 对长视频测试 Agentic Video Understanding 与 Static Processing 的质量、时间码覆盖、延迟、成本、失败率和可重复性。不得将官方宣传的效率提升直接当作 TECHAI8 的实测成本节省。
- 商业上线前，核对 Gemini API Additional Terms、Google APIs Terms 对用户提交内容权利的要求；创作者必须确认自己拥有或已取得提交视频供 AI 分析所需的权利。对于含第三方音乐、素材或表演的作品，不能只凭频道控制权推定拥有全部版权。
- Gemini YouTube URL 输入目前仍是 Preview；正式商业上线前，对商业使用、输入内容授权和长期稳定性向 Google 获取书面确认。若无法确认，保持受控试点，不对外承诺该处理路径已经获得平台法律认可。

#### 禁止默认路径：从 YouTube 下载视频

- YouTube API Services Developer Policies 明确限制未经 YouTube 事先书面批准下载、导入、备份、缓存或存储 YouTube 视听内容副本。
- 创作者的频道控制权验证或个人授权，不等于 YouTube 对通过 YouTube API 下载/缓存视听内容的书面批准。
- 因此 V1 不得默认用 OpenMontage、yt-dlp、浏览器自动化或其他方式从 YouTube URL 下载 MP4，再送入 FFmpeg/Gemini。
- 如果 Gemini 直接 URL 处理不可用，替代路径是由创作者主动上传其原始视频文件，或提供其有权使用的直接媒体文件/Cloud Storage URI；提交时记录媒体来源、权利声明、用途、保留期限和删除机制。不得将“创作者提供 YouTube URL”解释成“允许 TECHAI8 下载 YouTube 文件”。
- 只有取得 YouTube 对具体下载/缓存路径的事先书面批准后，才可另行评估 OpenMontage 下载方案；批准文件、范围和有效期必须进入审计记录。

#### YouTube Data API 元数据的 30 天刷新/删除

- YouTube Data API 返回的非授权公开元数据（例如频道简介、视频标题、描述、发布时间、缩略图、隐私状态）不得无限期保存；按官方 Developer Policies，其他非授权 API Data 最长暂存 30 个日历日，之后必须刷新或删除。
- 系统为每个 API 元数据快照记录 fetched_at、refresh_due_at、source_api 和字段来源；最迟每 30 天刷新一次，或删除过期字段。视频被删除、变为 Private/Unlisted 或来源不可访问时，立即更新资格并停止新的分析/公开展示。
- 若使用授权数据，用户撤销授权或要求删除时，按官方要求尽快删除；授权数据撤销后的删除应在 7 个日历日内完成。用户删除 TECHAI8 账户时，提供删除请求入口并执行关联 API Data 清理。
- 不下载、不缓存 YouTube 视听内容；API 元数据缓存与创作者主动上传的原始文件分开存储、分开授权、分开设置保留期限。

#### 不得从 YouTube API 统计数据生成 TECHAI8 衍生评分

- 不得使用 YouTube Data API 的 viewCount、likeCount、commentCount、subscriberCount 等统计字段计算 TECHAI8 自创的曝光分、增长分、质量分、推荐分或 Hidden Gems 排名。
- 如确需展示 API 原始统计数据，必须原样标注为 YouTube 数据并遵守 30 天刷新/删除要求；V1 建议不展示这些统计字段。
- AI 内容分析分、原创性分析和场景适配应基于 Gemini 对视频内容的分析及真实用户研究，不得混入 YouTube API 统计数据。
- 新秀发现的曝光背景采用创作者自述、编辑核验和明确时间范围的定性说明；不得伪装成 YouTube 官方评分或由 API 统计推导的客观排名。

### 5.11 YouTube 频道控制权和公开视频准入

#### 推荐实现：公开挑战码为通用主路径，Owner OAuth 为可选快捷路径

**公开挑战码（兼容新版 Channel Permissions）**
1. 用户提交频道 URL 或 @handle；用 channels.list(forHandle=...) 或解析 /channel/UC... 得到 channel_id。
2. 生成至少 128-bit CSPRNG 一次性挑战码，30 分钟过期；数据库只存 hash。
3. 引导用户把挑战码临时加到频道公开 About / Description，不覆盖现有文字。
4. 通过 channels.list(id=..., part=snippet) 读取公开 snippet.description，精确匹配挑战码。该字段官方上限为 1,000 字符；如用户简介已满，提示临时替换末尾一行并在验证后恢复，不能覆盖或丢失原简介。若刚修改后 API 尚未返回新描述，显示“等待 YouTube 更新”并允许用户手动重试；采用有间隔的有限轮询，不能高频刷 API，也不能在未匹配时误判通过。
   - YouTube Data API key 只保存在服务端密钥环境（Cloudflare Pages Functions / Worker secret），不得放进浏览器 JS、HTML、前端 bundle 或日志；公开频道/视频元数据检查优先使用 API key，不要求创作者授予 OAuth 权限。
5. 成功即标记 channel_control_verified，消费挑战码并记录审计；提醒用户删除公开挑战码。
6. 不将该状态称为法律所有权证明；只表示有能力编辑该频道公开资料。

**Owner OAuth（可选快捷路径）**
- 仅请求 https://www.googleapis.com/auth/youtube.readonly。
- channels.list(mine=true) 可验证当前授权 Google 账号拥有的频道。
- 官方文档说明 mine=true 是当前授权账号拥有的频道，不是一般管理者枚举接口。
- 新版 YouTube Studio Channel Permissions 邀请的 Manager/Editor 不能通过 YouTube APIs 管理频道；不能把 OAuth 设为唯一验证方式。
- 不请求 youtube, youtube.force-ssl, youtube.upload, youtubepartner 或 Analytics scopes；不收集密码；不执行频道写入。
- 如果 OAuth scope 未完成 Google OAuth verification，不应绕过或误导用户；用户可使用公开挑战码。

**挑战码安全**
- 30 分钟有效、一次性、128-bit 随机、hash 存储。
- 每账户及每频道每小时最多 3 次。每频道同时只允许一个 pending challenge，避免多名运营者同时覆盖公开简介中的验证码；超限冷却。
- 验证结果保存 channel_id, method, verified_at, verification_expires_at，建议 90 天重新验证（后台可配置）。
- 不把 OAuth access/refresh token 写入日志、事件或普通业务表；如无持续 API 需求，完成频道 ID 核验后立即丢弃临时 token。
- V1 每个 Creator Studio 账户绑定一个 channel_id；同一 channel_id 可以关联多个分别验证过的运营人员账户，但额度表只按 channel_id 计数，不按 user_id 增加额度。团队成员/多频道工作区另行设计。

**公开视频核验**
- 通过 YouTube Data API videos.list(part=snippet,status,contentDetails,id=...) 获取低成本元数据。公开资料核验不要求 OAuth；优先使用服务端 API key。
- 要求 status.privacyStatus=public、snippet.publishedAt 存在且不晚于当前时间、snippet.channelId 与 verified channel_id 完全相等。
- 拒绝 private、unlisted、预约发布、liveBroadcastContent=live/upcoming、删除/不可访问/状态不明的视频。
- status.uploadStatus 和 processingDetails 可能受视频所有者授权限制；不能把它们作为所有外部公开视频的必需字段。若授权请求确实返回状态，则拒绝 failed/rejected/deleted 或仍在 processing 的视频；若未返回，以 Public + 已发布 + 可公开访问 + 非 live/upcoming 为基础资格，并在授权媒体预检阶段做一次轻量可用性检查。
- status.embeddable=false 单独记录；若不影响分析，不应仅因不可嵌入而拒绝分析，前端改用官方 YouTube 链接。
- 已结束且公开存档的直播回放可按普通公开视频评估；正在直播或即将开始的直播不进入分析。

**YouTube Data API 配额与成本**
- 官方配额表目前列出 channels.list 和 videos.list 各 1 quota unit；默认项目对大多数非 search.list / videos.insert 端点合计 10,000 units/day，具体额度以 Google Cloud Console 实际项目为准。
- 一次新频道验证约 1 unit；每个视频公开资格预检约 1 unit；挑战码重试会增加 channels.list 调用。它们消耗的是 YouTube Data API quota，不是 Gemini/OpenAI token，也不启动视频 AI 分析。
- 频道描述挑战码采用有限轮询和手动重试，避免因 API 缓存导致高频调用；对已验证频道和已核验视频缓存元数据，但在正式 AI 任务启动前重新检查 Public 状态和 channel_id。

**硬性算力门禁**
- 阶段 0：账号邮箱验证、channel_id 解析、挑战码验证。
- 阶段 1：视频 ID 解析、公开视频状态、发布时间、来源 channel_id 匹配、重复检查。
- 阶段 2：检查频道每日免费额度和全站成本预算。
- 阶段 3：原子预留额度并创建幂等 AI job。
- 仅在阶段 0–3 通过且生产合规门槛满足后，才能执行授权媒体预处理、抽帧、转录或 LLM。
- 任何资格失败均不扣额度、不调用 AI、不下载视频，并返回清晰 reason code。

**免费额度反滥用**
- 每个已验证 channel_id 每 UTC 日两部新公开视频，不按 email 或 user_id 分开计数。
- 按账户检查注册、邮箱与独立验证状态，所有运营人员共享频道额度。VIP 订单状态不参与免费准入。
- 同一 channel_id + video_id 的免费分析全局唯一，换账号不得重复领取。
- 邮箱验证、注册/挑战码速率限制、Turnstile/CAPTCHA 风险门、单频道预算和全站每日成本熔断。
- 不设置最低订阅数、播放量、频道年龄或 YPP 门槛，避免挡住真正的新秀创作者。
- 验证过期/撤销后暂停新的免费分析；审计和已完成交付不删除。

## 6. 数据库设计

第一版至少建立以下表。

### users

- id
- email
- auth_provider
- role
- created_at
- status

### creator_profiles

- id
- user_id
- channel_id（每个 user_id 在 V1 只能绑定一个频道；不同运营人员可关联同一 channel_id）
- channel_handle
- channel_url
- channel_verification_status
- channel_verification_method
- channel_verified_at
- channel_verification_expires_at
- channel_last_checked_at
- display_name
- bio
- country
- public_consent
- created_at

服务端和数据库共同限制同一 user_id 最多一条当前频道绑定。保留可审计的旧绑定。channel_id 可关联多个分别验证的运营者。各运营人员订单与资料默认隔离，免费额度只由频道计数器控制。

### channel_verification_challenges

- id
- user_id
- channel_id
- channel_handle
- challenge_hash（只存 hash，不存明文）
- method（public_description / owner_oauth）
- status（pending / verified / expired / failed / revoked）
- attempts
- created_at
- expires_at
- verified_at
- consumed_at
- verification_evidence（不含 OAuth token 或用户私人资料）

约束：挑战码使用密码学安全随机数，至少 128-bit；30 分钟过期；一次性使用；每账户及每频道每小时最多 3 次。每频道同时只允许一个 pending challenge，避免多名运营者同时修改简介造成冲突；验证失败和成功均写 audit log。

### creator_channel_verification_events

- id
- user_id
- channel_id
- event_type
- method
- status
- reason_code
- created_at
- audit_metadata

### videos

- id
- youtube_video_id
- creator_id
- source_channel_id
- youtube_privacy_status
- youtube_upload_status
- youtube_live_broadcast_status
- published_at
- youtube_last_checked_at
- youtube_metadata_fetched_at
- youtube_metadata_refresh_due_at
- eligibility_status
- eligibility_reason
- original_title
- original_description
- original_language
- english_display_title（可选编辑标题，不覆盖原始标题）
- english_summary（英语标准摘要）
- duration_seconds
- thumbnail_url
- source_url
- visibility
- processing_eligibility
- created_at

### free_analysis_usage

- id
- user_id（执行操作的 TECHAI8 用户）
- channel_id（额度唯一归属；同一频道跨账号共享额度）
- video_id
- usage_date_utc
- analysis_run_id
- status（reserved / consumed / released）
- reserved_at
- consumed_at
- released_at
- release_reason

约束：每个已验证 channel_id 每 UTC 日最多两个新的唯一公开视频；同一 channel_id 同一 video_id 只能享受一次免费 AI-only 分析。唯一约束覆盖 (channel_id, video_id)，保证同一频道同一视频终身只领取一次免费 AI-only 分析；每日计数另由 free_analysis_daily_counters 的 (channel_id, usage_date_utc) 主键控制。额度预留必须原子化，重复请求幂等。不得仅按 user_id 计数。

### free_analysis_daily_counters

- channel_id
- usage_date_utc
- reserved_count
- consumed_count
- updated_at

主键：channel_id + usage_date_utc。额度预留必须在数据库事务中锁定该频道/日期计数行，检查 reserved_count + consumed_count < 2 后递增；失败释放预留，成功开始模型任务后按幂等状态转换。不能只依赖前端或无锁 COUNT 查询实现每日上限。

### coupon_campaigns

- id
- campaign_name
- campaign_type（seed_creator / launch / partner）
- discount_type（percent / fixed_amount / full_comp）
- discount_value
- currency
- eligible_product_types
- minimum_subtotal
- starts_at
- ends_at
- total_redemption_limit
- per_user_redemption_limit
- status
- stackable（第一阶段默认 false）
- created_by
- created_at

### coupon_codes

- id
- campaign_id
- code_hash
- code_suffix
- assigned_user_id（可空；空表示活动码）
- status
- created_at
- revoked_at

### coupon_redemptions

- id
- coupon_code_id
- campaign_id
- user_id
- order_id
- discount_amount
- currency
- status（applied / redeemed / reversed）
- idempotency_key
- redeemed_at
- reversed_at

### canonical_tags

- id（稳定、语言无关的 canonical ID）
- category（scene / mood / visual / audio / use_case 等）
- english_label
- english_definition
- retrieval_aliases（仅供内部检索，不作为本地化页面内容）
- taxonomy_version
- active

### video_tags

- video_id
- canonical_tag_id
- evidence_reference
- confidence
- editorial_review_status

### orders

- id
- order_number
- user_id
- video_id
- product_type
- price
- currency
- payment_status
- production_status
- internal_pilot_flag
- created_at
- completed_at

### payments

- id
- order_id
- stripe_session_id
- stripe_payment_intent_id
- amount
- currency
- status
- idempotency_key
- created_at

### credit_ledger

- id
- user_id
- transaction_type
- amount
- balance_after
- related_order_id
- stripe_reference
- created_at

### referral_codes

- id
- referrer_user_id
- code
- status
- created_at

### referral_attributions

- id
- referral_code_id
- referrer_user_id
- referred_user_id
- qualified_order_id
- status
- attributed_at
- qualified_at

### referral_rewards

- id
- referral_attribution_id
- referrer_user_id
- reward_order_price
- currency
- status
- redeemed_order_id
- created_at
- redeemed_at

### analysis_runs

- id
- video_id
- order_id
- provider
- model
- model_version
- analysis_scope（preflight / full）
- is_preflight
- max_cost_budget
- input_coverage
- input_tokens
- output_tokens
- estimated_cost
- actual_cost
- duration_seconds
- status
- error
- created_at

### analysis_findings

- id
- analysis_run_id
- dimension
- finding
- evidence_start
- evidence_end
- confidence
- source_type
- verification_status

### research_tasks

- id
- order_id
- contributor_id
- platform
- platform_study_id
- task_type
- reward
- estimated_minutes
- status
- created_at

### task_submissions

- id
- task_id
- experience_text
- observations
- source_links
- consent_reference
- review_status
- submitted_at

### creator_responses

- id
- video_id
- creator_id
- question
- response
- source
- publication_consent
- created_at

### contributor_profiles

- id
- internal_id
- youtube_handle
- youtube_channel_url
- age_band
- industry_category
- interests
- viewing_habits
- public_profile_consent
- data_processing_consent
- created_at

### consent_records

- id
- subject_id
- consent_type
- document_version
- consent_text_hash
- granted_at
- revoked_at
- scope

### stories

- id
- video_id
- title
- slug
- article_markdown
- language
- disclosure
- fact_check_status
- publication_status
- created_at
- published_at

### video_passports

- id
- video_id
- story_id
- public_slug
- public_status
- structured_data
- updated_at

### discovery_scores

- id
- video_id
- quality_score
- originality_score
- scene_scores
- creator_provided_exposure_context
- exposure_context_source
- exposure_context_checked_at
- confidence
- editorial_status
- graduation_status

### audit_logs

记录所有关键管理操作、支付变更、授权修改、文章发布和数据删除。

用户隐私信息与公开内容数据必须分表、分权限存储。

------------------------------------------------------------------------

## 7. AI 视频分析生产管线

### 7.1 输入原则

#### 免费 AI-only 分析与每日额度

推广期准入见 [产品规则](../product/PRODUCT-AND-BUSINESS-PLAN.md#71-注册免费用户每日两个-ai-only-视频)。免费任务生成 AI-only 分析和基础收录档案，不包含真人观众研究、真人访谈、创作者采访、Creator Story 或原创编辑文章。

免费任务必须有独立的 free_ai_only scope、单视频成本上限、抽样范围、最大处理时长和超限熔断。服务端以事务原子预留每日额度；同一 channel_id + video_id 全局只可免费分析一次；同一频道多个已验证运营账户共享每日两次额度。账户级验证与频道级计数独立。重复请求幂等。无效 URL、授权不完整、重复视频或模型处理开始前失败释放额度；模型实际开始处理后按一次额度计数。UTC 重置时间应在 UI 清楚展示。

公开 AI-only 收录需要单独的公开展示授权和基本资格审核。AI-only 不代表人工体验、独立背书或 Hidden Gems 入选。若预算/成本上限无法执行，则停止模型调用并退化为元数据状态，不得继续消耗未批准预算。

#### VIP 人工体验与故事升级

VIP 付款后才启动真人观众体验研究、贡献者采访、创作者采访、编辑文章和故事增强。贡献者拟匹配简介只展示明确授权字段，最终分配在付款后核实可用性。


优先使用 Gemini API 支持的公开视频 URL 输入。

如果 Gemini 直接 YouTube URL 输入不可用，不得自动回退到 YouTube 下载。

- 优先要求创作者主动上传原始视频文件，或提供其有权使用的直接媒体文件/Cloud Storage URI。
- OpenMontage、FFmpeg 仅处理创作者主动提供且权利声明完整的媒体文件，或已取得 YouTube 事先书面批准的素材。
- 优先低分辨率和按需片段；不默认保留完整 4K 母版。
- 临时文件加密存储、最小权限访问并按明确期限自动删除。
- 创作者提交 YouTube URL 不自动等于授权 TECHAI8 下载、复制或缓存 YouTube 视频。

### 7.2 八维分析标准

1.  Visual Identity
2.  Audio Identity
3.  Temporal Experience
4.  Artistic Originality
5.  Emotional Experience
6.  Scene Suitability
7.  Production Quality
8.  Discovery Potential

每项输出：

- 结论。
- 具体证据。
- 时间点。
- 置信度。
- 数据来源。
- 检测范围。
- 是否人工复核。

### 7.3 长视频分析

针对长视频：

1.  获取时长和可用元数据。
2.  优先测试 Gemini Agentic Video Understanding。
3.  超过模型上下文或单次时长限制时分段。
4.  对场景变化、关键画面、声音变化进行定向复核。
5.  FFmpeg 检查获得授权的媒体文件。
6.  统一汇总。
7.  生成结构化 JSON。

不得把少量抽样结果描述成全片逐帧检查。

### 7.4 模型成本控制

每单设预算上限，首期建议：

- AI 分析和复核目标：不超过 US\$2。
- 超出预算需要自动降级、缩小分析范围或人工审批。
- 记录实际 Token、模型价格、文件处理和重试成本。
- 模型名称和价格通过配置管理，不写死在业务逻辑中。

### 7.5 Video Intelligence JSON

[Video Passport 契约](VIDEO-PASSPORT-CONTRACT.md)扩展原有 `video_id`、八维 `dimensions`、`evidence`、`coverage` 和 `provenance`；静态 HTML、JSON 和后续 REST/MCP 都使用同一批准快照。默认分离内部运行记录、未经授权的故事/研究和公开字段，使用 Schema 与语义校验。

### 7.6 Antigravity 内部作业

[Antigravity 样板操作与证据](ANTIGRAVITY-VIDEO-PILOT.md)负责输入能力分级、探针、失败分类、长视频输入准入、时间范围和二次 QA。仅在非交互视频传输、权限隔离和真实运行都有证据后接适配器。先保留可复用的内部采集方式。个人订阅/凭据不接公众服务，不改其他项目进程，不增设支付或配额。

### 7.7 GEO 与本地切片

Hugo / Blowfish 增加独立 `worldview` 环境。提示词通过静态模板在浏览器本地生成，公开网页在静态 HTML 中呈现可读内容并提供同源 JSON。审批前本地禁索引。发布时检查 robots、canonical、Sitemap、实际播放资格与适用的结构化数据。按[产品分发规则](../product/PRODUCT-AND-BUSINESS-PLAN.md#12-内容分发策略)禁止虚假提及、批量查询页面/搜索、隐藏 AI 排名指令以及付费排名。

## 8. 用户体验研究和创作者故事生产

### 8.1 标准体验任务

每部视频默认安排一名体验贡献者。

标准任务控制在约15分钟，US\$3奖励作为试点标准。

任务要求：

- 真实体验视频的代表性片段。
- 记录具体视觉和声音细节。
- 说明适合的使用场景。
- 说明喜欢和不喜欢的地方。
- 提交简短、独立的体验报告。
- 提供授权范围内的素材。

15分钟体验不能宣称为对210分钟视频进行了全程人工观看。报告必须准确描述实际观看时长和范围。

如需长期播放测试，应另设更长、更高报酬的任务。

### 8.2 YouTube 账号与公开身份

用户可以提供公开 YouTube handle，但必须区分：

- 账号链接存在。
- 账号控制权得到验证。
- 用户真实身份得到验证。

不能将公开 handle 等同于现实身份核验。

公开展示 YouTube
ID、年龄段、行业、兴趣和观看习惯，必须分别获得明确授权。

Prolific 对个人身份信息收集有限制。未获得平台书面批准前，不得在 Prolific
研究中要求参与者提供 YouTube ID、真实姓名、邮箱或其他可识别信息。

因此：

- Prolific 用于匿名或平台允许范围内的体验研究。
- 需要公开 YouTube ID 的贡献者，走 TECHAI8
  自有公开贡献者申请和独立授权流程，或先取得招募平台书面批准。
- 不得绕过平台规则将 Prolific 身份与公开个人资料私下关联。

### 8.3 创作者交流

优先使用创作者同意的 WORLDVIEW Story Discussion 或采访渠道。

YouTube 评论区的自然交流可以作为补充素材，但：

- 不要求付费用户发布指定评论。
- 不以评论、点赞、观看、订阅作为报酬条件。
- 不购买或组织虚假互动。
- 引用第三方评论原文前取得适当许可。

### 8.4 AI 文章生产

AI 只能根据真实素材撰写。

文章结构：

1.  The Film
2.  The Creator
3.  The Experience
4.  The Discovery
5.  The Editorial View
6.  Scene Guide

必须披露创作者付费委托和有偿用户研究贡献关系。

创作者有事实纠错权，但不能购买正面评价。

------------------------------------------------------------------------

## 9. Video Passport 发布系统

### 9.1 内容发布

建议将 Supabase 中经过批准的公开资料作为唯一数据源。

发布流程：

1.  管理员批准文章和公开资料。
2.  Publisher 导出 Hugo Markdown。
3.  生成结构化 JSON。
4.  写入对应内容目录。
5.  自动构建和部署。
6.  验证页面、播放器、SEO 和 API。
7.  将 URL 回写订单。

不得将未授权的用户资料或私密采访内容写入公开 Git 仓库。

### 9.2 建议内容目录

``` text
content/
  discover/
  hidden-gems/
  stories/
  creators/
  videos/
    {video-slug}/
      index.en.md
      index.zh-hant.md
      index.ja.md

data/
  videos/
  scenes/
  creators/

static/
  images/
```

WORLDVIEW 新内容使用英语单语路径，不建立语言子目录或重复 Passport。现有繁体中文和日文旧路由作为 legacy URL 逐项保护；迁移需按 URL 审核，不能关闭全部语言配置后让历史页面意外消失。

------------------------------------------------------------------------

## 10. Agent 与搜索接口

### 10.1 SEO

实现：

- 独立页面 URL。
- Canonical。
- Open Graph。
- VideoObject。
- Article。
- Sitemap。
- Video Sitemap（符合条件时）。
- Robots.txt。
- WORLDVIEW 新页面不生成 hreflang；仅对仍保留的历史语言页面维持其已核实的 canonical/关联关系。
- 图片 alt 和性能优化。

### 10.2 语言与语义检索约定

WORLDVIEW 第一阶段为英语单语产品。网站 UI、Video Passport、Creator Story、AI 标准报告和 API/MCP 标准内容均为英语；不提供 locale 参数、翻译页面或多语言内容副本。

创作者原始标题、描述、频道名和获准引用保留原文，并记录 original_language。标准编辑标题和分析字段为英语。原始资料不可被英语编辑字段覆盖。

Agent 的自然语言 query 可以使用任意语言。检索层通过语言无关的 canonical tag IDs、经过验证的跨语言 embedding 或 query normalization 匹配英文内容。API/MCP 返回英语字段并标注 content_language=en、original_language。Agent 自行将结果介绍给终端用户。跨语言检索能力必须通过中、日、西等代表性查询测试集验证，不得未经验证宣称支持。

不创建新 hreflang 页面或 locale 路由。现有繁体中文、日文历史 URL 逐条保留或经批准迁移，不做全站批量删除或重定向。

### 10.3 REST API

第一版提供只读公开接口：

- `GET /api/v1/search/hidden-gems`
- `GET /api/v1/videos/{id}`
- `GET /api/v1/videos/{id}/passport`
- `GET /api/v1/videos/{id}/story`
- `GET /api/v1/scenes/{scene}/videos`

返回字段：

- 视频基础资料。
- original_title、original_language 和 source_url。
- english_display_title、english_summary 和 content_language=en。
- 语言无关的 canonical tag IDs 及英语标签名称。
- 视觉和声音特征。
- 场景适配。
- 评价证据。
- 创作者故事。
- 用户体验摘要。
- 授权状态。
- 更新时间。
- 官方 YouTube 播放链接。

### 10.4 MCP

在 REST API 稳定后提供：

- `search_hidden_gems`
- `get_video_passport`
- `get_creator_story`
- `recommend_for_scene`
- `create_playlist_plan`

MCP 只读取公开且已授权的数据。

------------------------------------------------------------------------

## 11. 安全、隐私和可靠性

必须实现：

- 服务端密钥管理。
- Row Level Security。
- 订单和支付幂等。
- Stripe webhook 签名验证。
- 角色权限。
- 文件访问控制。
- 个人资料分离。
- 授权记录版本化。
- 撤回授权和删除请求流程。
- 管理员审计日志。
- 任务重试和死信队列。
- AI 成本上限。
- 备份和恢复。
- 生产环境与测试环境隔离。

不得在前端暴露 Supabase service role key、Stripe secret key 或 Gemini
API key。

------------------------------------------------------------------------

## 12. 测试和验收

### 12.1 功能测试

- 注册和登录。
- 创作者资料创建。
- 视频 URL 校验。
- 重复视频防护。
- 首条优惠判断。
- 充值和扣款。
- Stripe webhook 幂等。
- 退款。
- 订单状态流转。
- AI 分析任务创建和重试。
- 用户研究任务分配。
- 授权撤回。
- 故事生成。
- Video Passport 发布。
- Agent API 查询。

### 12.2 质量测试

至少用两部自有频道视频做端到端测试。

每部必须完成：

- 八维 AI 分析。
- 用户体验素材。
- 创作者故事。
- 原创文章。
- 事实核查。
- Video Passport。
- 公开 API 查询。

### 12.3 业务验收

VIP 正式上线前，需验证一次经批准的真实外部创作者付费与交付。观众 Web MVP 按独立路线验收。

内部自有频道订单只标记为
`internal_pilot`，不冒充外部收入或独立客户案例。

------------------------------------------------------------------------

## 13. 开发里程碑

[路线图](../ROADMAP.md) 维护设计门槛、Viewer V1–V4、R1–R6 的顺序、状态和交付依赖。

## 14. Codex 执行规则

遵循 [AGENTS](../../AGENTS.md) 的开工检查、阶段验收和生产边界。补齐观众差异并完成负责人签收后启动 R1 正式前台。按 [验证入口](VERIFICATION.md) 记录实际结果。

## 15. 最终完成定义

第一版业务验收包括 [观众 Web MVP](../ROADMAP.md#viewer-experience-v1v4) 的场景发现、官方观看和回退，以及以下创作者交付闭环。实际交易、研究、付费分析与发布须先批准。

**注册 → 充值/支付 → 提交视频 → 创建订单 → AI 分析 → 用户体验研究 →
创作者故事 → AI 文章 → 事实和授权审核 → Video Passport 发布 →
创作者收到交付 → Agent 可读取。**

研发负责人必须提供：

- 源代码和部署记录。
- 数据库迁移。
- API 文档。
- 运行日志。
- 测试报告。
- 生产回滚说明。
- 成本统计。
- 端到端验收证据。

------------------------------------------------------------------------

## 16. 官方参考资料

- GitHub 仓库：https://github.com/qikezhang/techai8.com
- YouTube Fake Engagement
  Policy：https://support.google.com/youtube/answer/3399767
- YouTube API Developer
  Policies：https://developers.google.com/youtube/terms/developer-policies
- YouTube Data API channels.list：https://developers.google.com/youtube/data/reference/rest/v3/channels/list
- YouTube Data API videos.list：https://developers.google.com/youtube/data/reference/rest/v3/videos/list
- YouTube Data API Quota Costs：https://developers.google.com/youtube/data/determine_quota_cost
- YouTube Channel Permissions：https://support.google.com/youtube/answer/9481328
- Gemini Video
  Understanding：https://ai.google.dev/gemini-api/docs/video-understanding
- Gemini API 商业、年龄与数据条款（查阅 2026-11-28，Asia/Shanghai）：[Gemini API Additional Terms](https://ai.google.dev/gemini-api/terms) · [公开视频 URL 预览](https://ai.google.dev/gemini-api/docs/video-understanding#youtube)
- Supabase：https://supabase.com/docs
- Stripe Checkout：https://docs.stripe.com/payments/checkout
- Hugo：https://gohugo.io/documentation/
- Google Video
  SEO：https://developers.google.com/search/docs/appearance/video

**本文件是研发和部署主计划。运营与冷启动由配套的《../operations/COLD-START-OPERATIONS-PLAN.md》定义。**

## 免费 AI-only 额度与优惠券活动规则补充

产品免费范围见 [免费准入和额度](../product/PRODUCT-AND-BUSINESS-PLAN.md#72-免费额度与防滥用规则)。实现以频道计数和幂等任务状态为安全边界。AI-only 和 VIP full analysis 使用独立 scope、预算和公开披露。

优惠券验证和折扣计算必须在服务端完成。支持固定金额、百分比和全额体验券；校验活动状态、时间窗、产品范围、最小金额、总核销数、每账户核销数和指定账户。折扣不能超过小计。订单必须保存 subtotal、discount、coupon、referral 和 final amount 的价格快照。

第一阶段一笔订单最多应用一种促销优惠：优惠券或推荐奖励，不叠加。免费 AI-only 分析不使用优惠券。全额体验券产生的零实付订单不满足推荐奖励的真实付费资格。退款、拒付或取消按已批准政策撤销相应核销和奖励。管理员活动操作必须留审计日志。
