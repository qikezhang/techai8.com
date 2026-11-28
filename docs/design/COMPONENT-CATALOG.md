# R1 与 Studio 组件目录

| 组件 | 输入与职责 |
| --- | --- |
| SiteHeader、SiteFooter、BrandMark | activeRoute、可用链接。提供跳至正文、For Creators / For Agents 入口和移动菜单状态；不含语言切换 |
| HeroFeature、FeaturedVideoCard、VideoCard | 获授权封面、alt、作品 ID、创作者、发布日期、可选发现理由和官方播放状态 |
| DiscoveryFilter、SceneChip、DiscoveryReason | 真实场景/视觉/声音/时长/相对曝光字段，持久化可分享筛选，空状态可重置 |
| PassportSection、IntelligenceMetric、EvidenceTimeline | 八维类型、证据时间戳、来源类型、范围/未评估状态，支持读取及深链接 |
| SourceDisclosure、AudienceProfile、CreatorProfileHeader、StoryCard | 来源、AI 使用、创作者委托、第一方试点和有偿体验。只用获授权资料 |
| OrderStatus、PriceBlock、CTAButton | 服务端状态、币种/地区、下一步动作。错误、处理中、退款和审批等待有文本 |
| EmptyState、ErrorState、ConsentPanel | 明确操作结果、可重试动作、授权版本/范围/撤回，键盘可用 |

Hugo 组件放到项目级 `layouts/` 和 `assets/`，Studio 共享设计 token 和内容状态词汇。业务状态由输入驱动。WORLDVIEW UI 和标准内容使用英语；原始视频标题可保留源语言文本。


## Creator Conversion Components

- PreliminaryReviewPanel：付款前有限 AI 预览，明确标记 Not Published / Not a full report。
- ContributorMatchCard：拟匹配体验贡献者简介，只展示明确授权字段；未确认时显示 Proposed Match。
- ProductionTimeline：付款后完整 AI、体验、采访、编辑、事实复核和交付状态。
- ReferralRewardPanel：推荐码、合格推荐状态、US$3.99 优惠解锁和兑换状态。
- ChatGPTPromptCard：复制中立搜索提示词，显示 Search enabled 说明和直接 URL 回退，不承诺搜索发现或推荐。

## 高保真组件与状态契约

| 组件 | 输入和状态 | 交互及尺寸 |
|---|---|---|
| Masthead / Footer / BrandMark | 路由、品牌方向、全局和服务导航。 | 桌面横排，850px 以下显示菜单按钮。原生链接支持键盘，Escape 收起菜单。标志含 16px/32px 比例应用。 |
| Work imagery / StoryCard | 图片地址及 640/1280px 版本、alt、标题、来源、发现理由、场景和当前审查状态。 | 16:9，原生链接进入个案。手机单列。弱网保持尺寸和文字上下文。 |
| DiscoveryFilter / EmptyState | 搜索与独立字段筛选、默认/过滤/空/加载/错误/重试状态。缺失数据独立表示。 | 输入、select 和 submit/reset 用原生元素。计数用 live region。桌面 3 列，手机 2 列。 |
| IntelligenceMetric / EvidenceTimeline | 维度名、来源类型、时间、样本覆盖、置信度、复核与未评估状态。证据时间点由数据提供。 | 原生 details。时间码链接指向原视频，桌面有侧栏，手机有跳转目录。 |
| SourceDisclosure / AudienceProfile | 第一方、委托、补偿和授权分别显示。头像、引文、身份和完成状态按实际记录展示。 | 状态用文字。未获同意时展示缺失说明。组织署名使用频道公开名称。 |
| FormField / ConsentPanel | 值、标签、输入要求、独立权限、对应错误。授权默认关闭。 | 44px 输入。提交失败焦点移至首个无效字段，保留已输入内容。 |
| PreliminaryReviewPanel / ContributorMatchCard | Sample / Prototype、资格待核验、仅元数据/有限预览、同意字段与匹配可用性。 | 与 checkout 相邻。样例字段与未取得资料分别能被导航到。 |
| PriceBlock / PaymentSummary | 首部/后续/推荐价、服务范围、待定条款、未支付和中断。 | 桌面并排、手机纵向。付款控制在原型禁用，保留独立的生产演示入口。 |
| StepProgress / ProductionTimeline | 阶段数组、当前样例状态、补充资料、下一步、异常与交付。 | 当前阶段 `aria-current=step`。完成、当前、后续用文字和视觉状态。工作台有可折叠导航。 |
| ReferralRewardPanel | 链接、首笔付费状态、资格、解锁与兑换。 | 复制链接用 live region，三个样例链接可直接打开。 |
| ChatGPTPromptCard | 作品当前英文原题、频道、场景占位符、搜索与 URL 回退。 | 原生折叠阅读、一键复制、选择文本回退及 live region。交付页和 Passport 共用实现。 |
| Agent response | 查询、匹配记录、空结果、英文 JSON、来源与原视频。 | 输入与示例按钮调用同一映射。可滚动的 JSON 区域支持 Tab 聚焦。 |

页面使用无依赖的模板函数组合组件。R1 的组件输入契约见上表，原型业务数据集中在 `content.js`，临时表单状态由本地工作台持有。


## Account Eligibility Components

- AgeEligibilityNotice：Creator Studio 和 Contributor Portal 的 18+ 资格声明、确认时间和政策版本；不得把勾选框宣传成解决了公开站点的 API Client 年龄条款问题。
- GeminiServiceAvailabilityNotice：当 Google 条款、区域、Paid Services 或账单状态未确认时，阻止生产 AI 任务并显示可理解的不可用原因。

## Channel and Video Eligibility Components

- ChannelVerificationPanel：频道 URL/@handle、公开简介挑战码、Owner OAuth 可选入口、过期/失败/成功状态；明确显示临时挑战码公开可见及删除提醒。
- ChannelControlBadge：只标记 Channel control verified，不声称识别法律所有者或 YouTube 角色。
- PublicVideoEligibilityPanel：Public/Published/Channel match/Accessible/Live 状态和具体拒绝原因；所有者授权的 processing 字段仅在实际返回时使用；未通过不显示 AI 运行按钮。
- VerificationExpiryNotice：验证即将到期、重新验证和解绑状态。

## Free AI Tier & Coupon Components

- FreeQuotaMeter：显示每日两个 AI-only 分析额度、已用数量、剩余数量和 UTC 重置时间。
- AiOnlyPassportBadge：明确标记 AI-only，不暗示真人体验或独立编辑背书。
- CatalogueConsentPanel：分开收集视频分析授权和公开收录授权。
- QuotaExhaustedState：额度用尽、下一次重置和 VIP 升级入口。
- CouponEntry：输入、校验、应用和移除种子创作者优惠券。
- DiscountBreakdown：原价、优惠、最终价格及不叠加规则。
- CouponCampaignTable：仅限管理员查看和管理活动、码、名额、期限、核销与转化。
