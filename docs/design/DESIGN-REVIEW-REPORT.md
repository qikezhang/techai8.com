# DESIGN-SPRINT-01 设计验收报告

2026-11-28（Asia/Shanghai） · `codex/techai8-worldview-phase0` · **高保真原型已提交评审，待负责人签收。**

## 本地预览

[打开本地预览](http://127.0.0.1:8787/) · [打开原型文件](sprint-01/index.html) · [截图目录](sprint-01/screenshots/)

从仓库根目录启动预览。原型只监听本机，静态文件自带 `noindex, nofollow, noarchive`。

```sh
python3 -m http.server 8787 --bind 127.0.0.1 --directory docs/design/sprint-01
```

| 评审目标 | 可直达的原型 |
|---|---|
| 首页叙事和视觉层级 | [首页](http://127.0.0.1:8787/) → [样板 Passport](http://127.0.0.1:8787/?page=passport) → [Creator Story](http://127.0.0.1:8787/?page=story) |
| 发现与编辑状态 | [Discover](http://127.0.0.1:8787/?page=discover) · [Hidden Gems](http://127.0.0.1:8787/?page=gems) · [Stories](http://127.0.0.1:8787/?page=stories) · [频道](http://127.0.0.1:8787/?page=profile) |
| 完整创作者转化 | [VIP](http://127.0.0.1:8787/?page=vip) → [提交](http://127.0.0.1:8787/?page=studio&stage=submit) → [免费预览](http://127.0.0.1:8787/?page=studio&stage=review) → [拟匹配](http://127.0.0.1:8787/?page=studio&stage=match) → [委托报价](http://127.0.0.1:8787/?page=studio&stage=checkout) |
| 付款后工作台 | [生产](http://127.0.0.1:8787/?page=studio&stage=production) → [采访](http://127.0.0.1:8787/?page=studio&stage=interview) → [事实核对](http://127.0.0.1:8787/?page=studio&stage=facts) → [交付与通知](http://127.0.0.1:8787/?page=studio&stage=delivery) → [推荐](http://127.0.0.1:8787/?page=referral) |
| 研究、接口和披露 | [Contributor Portal](http://127.0.0.1:8787/?page=contribute) · [Agent](http://127.0.0.1:8787/?page=agent) · [Trust](http://127.0.0.1:8787/?page=trust) |
| 优惠券活动 | [Seed Creator Coupons](http://127.0.0.1:8787/?page=coupons) |
| 频道与视频准入 | [频道控制权验证](http://127.0.0.1:8787/?page=studio&stage=channel) · [未验证提交拦截](http://127.0.0.1:8787/?page=studio&stage=submit) · [公开视频预检](http://127.0.0.1:8787/?page=studio&stage=submit&verified=sample) |
| 标志 | [A/B/C 评审页](http://127.0.0.1:8787/?page=brand) |

评审创作者转化时可用 **Fill sample details**。明确勾选提交授权后，走元数据预览和暂无贡献者状态。预览和匹配各有可打开的示例格式。报价页的 **Preview post-payment workflow** 打开独立设计样表，演示采访、事实修订、质量复核和交付。表单内容保留在当前页面会话的内存中，刷新后重置。

## 截图索引

| 画面 | 1440px 桌面 | 390px 手机 |
|---|---|---|
| 首页首屏 / 全页 | [首屏](sprint-01/screenshots/home-first-screen-1440.webp) · [全页](sprint-01/screenshots/home-1440.webp) | [首屏](sprint-01/screenshots/home-first-screen-390.webp) · [全页](sprint-01/screenshots/home-390.webp) |
| Passport / 时间线 | [全页](sprint-01/screenshots/passport-1440.webp) · [证据](sprint-01/screenshots/passport-evidence-1440.webp) | [全页](sprint-01/screenshots/passport-390.webp) · [证据](sprint-01/screenshots/passport-evidence-390.webp) |
| Discover / Hidden Gems | [Discover](sprint-01/screenshots/discover-1440.webp) · [Hidden Gems](sprint-01/screenshots/hidden-gems-1440.webp) | [Discover](sprint-01/screenshots/discover-390.webp) · [Hidden Gems](sprint-01/screenshots/hidden-gems-390.webp) |
| Stories / Story / Profile | [Stories](sprint-01/screenshots/stories-1440.webp) · [Story](sprint-01/screenshots/creator-story-1440.webp) · [Profile](sprint-01/screenshots/creator-profile-1440.webp) | [Stories](sprint-01/screenshots/stories-390.webp) · [Story](sprint-01/screenshots/creator-story-390.webp) · [Profile](sprint-01/screenshots/creator-profile-390.webp) |
| Creator VIP | [查看](sprint-01/screenshots/vip-1440.webp) | [查看](sprint-01/screenshots/vip-390.webp) |
| 频道验证 | [桌面](sprint-01/screenshots/studio-channel-verification-1440.webp) · [手机](sprint-01/screenshots/studio-channel-verification-390.webp) |
| Studio 提交至付款前 | [工作台](sprint-01/screenshots/studio-overview-1440.webp) · [提交](sprint-01/screenshots/studio-submit-1440.webp) · [轻量预览](sprint-01/screenshots/studio-preliminary-1440.webp) · [元数据降级](sprint-01/screenshots/studio-metadata-only-1440.webp) · [拟匹配](sprint-01/screenshots/studio-proposed-match-1440.webp) · [暂无匹配](sprint-01/screenshots/studio-no-match-1440.webp) · [报价](sprint-01/screenshots/studio-checkout-1440.webp) | [工作台](sprint-01/screenshots/studio-overview-390.webp) · [提交](sprint-01/screenshots/studio-submit-390.webp) · [轻量预览](sprint-01/screenshots/studio-preliminary-390.webp) · [元数据降级](sprint-01/screenshots/studio-metadata-only-390.webp) · [拟匹配](sprint-01/screenshots/studio-proposed-match-390.webp) · [暂无匹配](sprint-01/screenshots/studio-no-match-390.webp) · [报价](sprint-01/screenshots/studio-checkout-390.webp) |
| Studio 生产与交付 | [生产](sprint-01/screenshots/studio-production-1440.webp) · [采访](sprint-01/screenshots/studio-interview-1440.webp) · [事实复核](sprint-01/screenshots/studio-fact-review-1440.webp) · [交付](sprint-01/screenshots/studio-delivery-1440.webp) · [推荐](sprint-01/screenshots/creator-referral-1440.webp) | [生产](sprint-01/screenshots/studio-production-390.webp) · [采访](sprint-01/screenshots/studio-interview-390.webp) · [事实复核](sprint-01/screenshots/studio-fact-review-390.webp) · [交付](sprint-01/screenshots/studio-delivery-390.webp) · [推荐](sprint-01/screenshots/creator-referral-390.webp) |
| Contributor Portal | [任务](sprint-01/screenshots/contributor-1440.webp) · [同意和体验](sprint-01/screenshots/contributor-consent-1440.webp) · [状态](sprint-01/screenshots/contributor-status-1440.webp) | [任务](sprint-01/screenshots/contributor-390.webp) · [同意和体验](sprint-01/screenshots/contributor-consent-390.webp) · [状态](sprint-01/screenshots/contributor-status-390.webp) |
| Agent / Trust / Logo | [Agent](sprint-01/screenshots/agent-1440.webp) · [Trust](sprint-01/screenshots/trust-1440.webp) · [Logo](sprint-01/screenshots/brand-directions-1440.webp) | [Agent](sprint-01/screenshots/agent-390.webp) · [Trust](sprint-01/screenshots/trust-390.webp) · [Logo](sprint-01/screenshots/brand-directions-390.webp) |

额外的首页首屏为 [360px](sprint-01/screenshots/home-first-screen-360.webp)、[768px](sprint-01/screenshots/home-first-screen-768.webp)、[1024px](sprint-01/screenshots/home-first-screen-1024.webp)、[1920px](sprint-01/screenshots/home-first-screen-1920.webp)。第二部作品见 [Northern Lights 桌面](sprint-01/screenshots/passport-northern-1440.webp)及[手机](sprint-01/screenshots/passport-northern-390.webp)。

## 验收证据

| 检查 | 结果 |
|---|---|
| 首屏及分工 | 390×844 检查口号、副标题、使命、发现/提交/样例入口和信任声明。首屏依次介绍视觉与声音分析、真实用户、创作者和 Agent。首次访客 5 秒理解测试待负责人组织。 |
| Discover 与 Passport | 按场景筛选、空结果、清空、加载失败、重试、八个折叠维度、时间码链接和来源均实测。只有真实缩略图构图具备证据，时间点为待核验检查。 |
| 创作者转化 | 通过提交表单验证、YouTube 伪域名拒绝、资格预览降级、拟匹配两个状态、未支付报价与中断、独立工作流、采访保存、事实修订与确认、十阶段时间线及最终交付。 |
| 频道控制权与公开视频门禁 | 已实测未验证频道时提交入口被拦截；通过本地模拟挑战码后才可继续；验证页说明临时公开挑战码、删除提醒、Owner OAuth 快捷路径和 Manager/Editor 兼容路径；提交页展示 Public/Published/Channel ID match/公开可访问/非 Live 检查。**模拟按钮不调用 YouTube API，不构成真实频道验证；公开视频资格也未对真实视频执行 API 查询。** |
| 媒体获取与 YouTube API 数据政策 | 当前工程规范优先 Gemini 直接 Public YouTube URL 输入；V1 不默认从 YouTube 下载/缓存视听内容。公开视频元数据设置 30 天刷新/删除；不使用 YouTube API 统计数据生成自创曝光/质量/推荐评分。商业 URL 输入条款、内容权利、Gemini API 18+ 适用范围和任何下载例外仍待 Google 书面确认；未确认前不开放正式客户分析。 |
| 免费 AI-only 额度 | 已实测同一会话内每日额度显示、两条不同视频消耗两次额度、第三条被阻止、重复视频不重复消耗、授权公开状态和 AI-only/无真人体验披露。**这只是本地原型内存状态**，不验证真实 UTC 日切、频道级数据库唯一约束、跨设备持久化、并发原子扣减、失败返还或模型成本熔断。 |
| 种子优惠券 | 已实测错误码拒绝、样例码 `SEED-TRY` 应用/移除、报价折扣重算和管理页样例。25% 仅为演示值，管理页创建按钮禁用；没有真实优惠券发行、服务端校验、核销、退款撤销或支付。 |
| 体验伦理与推荐 | 已测试研究同意、体验提交后的状态页及独立引用授权。没有可披露的真实贡献者简介与引言。推荐需新创作者首笔真实付费订单，实测样例状态、复制和落地入口。 |
| ChatGPT | Passport 和交付页均成功复制中立提示词。包含 Search、可核实来源、用例替换、证据支撑、两条链接与未找到时的处理。本轮无公开 Passport 或 Story，索引与检索待业务验证。 |
| Agent | 四语查询示例运行同一映射，均匹配 `scene.reading` 和 `S2DIbEwcqyc`，返回 `content_language=en`。无结果查询可复现。范围为本地词表。 |
| 响应式与无障碍 | 32 个页面/状态 × 6 个宽度，192 个布局检查；6 个页面 200% 文本放大抽查。12 个原有手机页面通过 axe-core 4.10.3 所选 WCAG A/AA 检查。新增频道验证和未验证提交拦截页已通过布局、键盘交互和本地错误检查；本轮未能找到本机 axe-core 4.10.3 脚本路径，因此新增两页尚未单独完成 axe 扫描。测试脚本已将两页加入下一次 axe 扫描清单。键盘菜单、跳转和维度开合已测。Agent 可滚动 JSON 聚焦问题已修复。 |
| 原型资源 | **72 张 WebP 截图**，已刷新并抽查核心页面桌面和手机画面。本地 Chromium 无 JavaScript 或本地 HTTP 错误。直接打开 HTML、进入 Passport 和浏览器返回也已验证。缩略图及字体本地供给，第三方媒体只经用户点击打开。 |
| 生产与回滚 | 本轮仅修改本地设计原型、截图和文档；未修改正式 Hugo 页面、Cloudflare、DNS、OAuth 或生产环境。未执行生产构建或上线。 |

自动检查与截图入口为 [verify.cjs](sprint-01/verify.cjs)。本机使用已安装 Chrome、Playwright 和 Sharp。服务启动后可运行以下命令，`TECHAI8_AXE` 可指定本地 axe-core 4.10.3 的脚本位置。

```sh
NODE_PATH='/Applications/ChatGPT.app/Contents/Resources/cua_node/lib/node_modules' \
  node docs/design/sprint-01/verify.cjs
NODE_PATH='/Applications/ChatGPT.app/Contents/Resources/cua_node/lib/node_modules' \
  node docs/design/sprint-01/verify.cjs --capture
```

## 负责人签收项

1. 比较 A/B/C。建议 A，最终标志和商标/视觉相似性核查留待决策。
2. 在 YouTube Studio 复核两部样板的精确时长、可见性、嵌入资格及第一方素材许可。补充可追溯时间码、真实研究、采访和逐字段授权，再评审最终内容。
3. 批准频道简介挑战码作为 V1 默认验证方式、90 天有效期及异常人工复核规则；批准免费 AI-only 的每日成本上限、单视频抽样预算和熔断阈值；确认 seed coupon 的折扣、名额、期限和种子名单。
4. 批准生产预检预算、取消退款、推荐归因/撤销/防作弊及对外条款。委托、研究补偿和编辑状态需分别保留。
5. 以桌面、手机首屏和完整工作流评审信息是否易懂。后续补真实观看者、系统读屏、浏览器缩放、发布后检索和性能数据。
6. 签收设计后方可放行公开页面。本地 AI-first 切片的研发状态见[路线图](../ROADMAP.md)。

## 观众体验追加验收

本轮再次运行默认验证和 axe-core 4.10.3。首次追加扫描发现 Creator VIP 的交付清单存在嵌套 `ul` 错误。移除重复外层后，17 个手机页面通过所选 WCAG 检查，包含频道验证与未验证提交拦截。交互、192 个布局检查、6 个文本放大检查均通过。本地浏览器无 JavaScript 或 HTTP 错误。72 张评审截图逐张保留，未运行截图生成。前表是原 Sprint 验收快照。

已测的 Discover 仍使用样例标签，原型只通过外部链接打开 YouTube。本轮未验证正式场景分类、官方 iframe、YouTube 播放事件、账户同步、继续播放或电视投送。需要独立的 [观众设计补充](VISUAL-DESIGN-EXECUTION-BRIEF.md#观众体验补充任务) 和 [工程实测](../engineering/VERIFICATION.md#观众里程碑验收)。原高保真、品牌与补充设计均为 **Pending Owner Approval**。

## AI-first 补充验收

2026-12-01 · **本地切片已实现，Pending Owner Approval。** 2026-11-28 的 72 张 WebP、A/B/C、Creator Studio 各状态、Passport、Story 和原脚本完整保留。

- [独立 AI Discovery 原型](sprint-01/ai-first/index.html?page=prompt)从原 Sprint 01 的本地静态服务打开。Hugo `/ai-discovery/` 与原型共用表单、CSS 和提示词逻辑。
- 首页主行动 **Create My AI Discovery Prompt**。样板 Passport 可从首屏进入。正文按使用说明、证据、分析方法、故事/体验、Agent、Discover/Hidden Gems、创作者和披露顺序阅读。
- 延续 Infinity Editorial 的 Instrument Serif、绿黑色和编辑排版。本地保留使用原有 Northern Lights 评审缩略图的构建和截图，素材的公开授权等候负责人。
- 新生成器补充截图见 [桌面](sprint-01/ai-first/screenshots/prompt-1440.webp) 和 [手机](sprint-01/ai-first/screenshots/prompt-390.webp)。七个 Hugo 页面与独立原型均通过 360–1920px、200% 文字和自动化无障碍检查。交互覆盖搜索范围、英文模板及原样保留的自由输入、编辑、复制和失败回退。[本地复现与证据](../engineering/VERIFICATION.md)
