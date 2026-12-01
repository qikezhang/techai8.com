# WORLDVIEW 架构决策

2026-11-28。下列为架构决策记录。A1–A9 继承 Phase 0 的约束与提案，最新实施规则见 [工程主计划](../engineering/DEVELOPMENT-AND-DEPLOYMENT-PLAN.md)。已确认的工程约束为现有 Hugo + Blowfish、历史内容与 URL、Channel3 OAuth 路径；WORLDVIEW 新产品采用英语单语。供应商环境、域名路径及数据契约由负责人结合预览验收定稿。

| 决策 | 建议与取舍 | 验证节点 |
| --- | --- | --- |
| A1 公开站 | Cloudflare Pages 上的 Hugo + Blowfish 继续承载品牌、Discover、Hidden Gems、Stories、Creator Profile 和 Passport。以项目模板覆盖、CSS 和共享设计 token 演进 | R1 英语新页面、历史路由、无障碍与构建。部署配置见 [部署审计](DEPLOYMENT-AUDIT.md) |
| A2 Creator Studio | 一个 Next.js/TypeScript 应用承载登录后 UI、授权 API 和 Stripe webhook。主站先用标准链接进入。建议单独 Studio 主机以便预览与 cookie 隔离，`/creator/` 可在边缘规则确认后作为入口；域名、运行时和回调待确认 | R2 隔离预览可审查登录回调、会话和跨域行为，批准后决定域名 |
| A3 业务及文件数据 | Supabase Auth + Postgres，用户、视频、订单、报告、授权与发布使用事务和 RLS。小体量私有对象优先使用 Supabase Storage，同等权限及生命周期判明后再评估研发方案提到的 R2 | R2 两账户和角色隔离。R3 验证私有访问、过期和删除。R2 定稿存储取舍 |
| A4 支付和服务余额 | Stripe Checkout，直接付款优先。服务余额作为不可提现、不可转让的单币种额度，账本随 R2 验证；正式充值需确认地区、Stripe 规则与退款政策 | Test Mode 做首购、后续价、重复事件、并发扣款与退款。真实资金须审批 |
| A5 异步生产 | 业务事务写 Postgres jobs/outbox，一个受控 worker 依序负担分析、故事生成与发布。人工作业沿用可审计状态 | R3 故障注入和恢复，R4 审核、事实纠正和撤回，R5 重复发布测试 |
| A6 AI 视频与媒体 | Gemini URL 优先，FFprobe/FFmpeg 用于已授权文件的技术检查。OpenMontage 作为可选预处理适配器，先确认仓库版本、许可证、输入输出、网络与实际增益 | R3 样板检查模型可用性、长片输入限制、成本和授权，对比简单 FFmpeg 流程 |
| A7 故事与发布 | 真实资料 → 事实与授权核查 → 编辑批准 → 生成公开版本 → Hugo 产物及索引。预览逐单或批量人工发布，流程可重复后再连接已有 Pages 发布链路 | R4 版本和事实出处。R5 发布、撤回、缓存、订单交付 |
| A8 数据发现 | 从审核后的发布快照提供版本化只读 REST。REST 稳定后，由 MCP 包装同一查询和授权过滤 | R6 合约、限流、匿名读取、撤回与真实 Agent 整体测试 |

## 数据边界

- `auth.users` 加业务 `profiles` 管用户、角色和状态，`creator_profiles` 管频道、公开范围与联系信息。默认表以 user ID 关联，由 RLS 和服务端身份共同约束访问。
- `videos` 以平台和规范化 video ID 唯一。视频只接受支持的 YouTube URL 形式，从中解析 ID，再用官方来源核对公开、嵌入和元数据。订单允许追溯历史，约束每个同产品视频的并行活跃订单。独立表记渠道验证级别与素材资格。
- `orders` 保留 `user_id`、`video_id`、货币、价格快照、定价类型、第一方标识、付款和生产状态、版本号。状态变更日志记录时间、操作者、原因、前后状态及关联任务。金额以整数美分存储。
- `payments`、`payment_events`、`credit_ledger` 关联订单、外部交易和幂等键。账本只追加，余额由账本派生或在同一事务更新快照。冲正记录保留原交易引用。
- `analysis_runs` 记录模型、版本、输入范围、预算、用量、耗时及失败。 `analysis_findings` 记录维度、判断、证据时间段、来源、置信度、人工复核和未覆盖范围。
- `research_tasks`、`task_submissions`、`contributor_profiles`、`creator_responses` 记录研究与采访。联系资料、平台内部 ID、支付、原始同意与私密附件只有获授权角色可见。公开资料通过准入字段与独立授权进入快照。
- `consent_records` 保存版本、文本哈希、范围、时间、主体、跟踪证据和撤回时间。 `stories` 维护语言、引文级来源与修订稿。 `video_passports` 管公开 slug、发布状态与 schema 版本。 `discovery_scores` 管编辑状态、发现理由和毕业状态。 `audit_logs` 记录敏感操作和追踪 ID，限制原始资料进入日志。

## 订单、支付与恢复

1. 服务端从视频、创作者与定价政策生成订单和固定价格。首购资格为每个创作者账户一次，在同一数据库事务中预留，并加唯一约束。放弃或超时的预留在核对 Checkout 状态后释放；已成功首购的退款资格是否恢复由负责人定稿。以竞态测试固定选择。
2. 使用持久 Checkout 请求 ID 和 Stripe idempotency key。订单固定在一个支付路径，切换支付路径时先核对旧 Checkout 是否关闭。支付成功以服务端确认和签名 webhook 为依据，并核对事件环境、账户、订单归属、金额及币种。异步支付到达等待态时保留订单，直到 Stripe 报告成功。
3. 以 Stripe event ID 去重并持久记录，再按订单交易/退款标识约束余额变化和订单入账。原子事务写付款、订单付款状态、账本/首购资格、日志和出站任务。重复、延迟或乱序事件按订单状态及 Stripe 当前对象核实后安全重放。URL 跳转只用于展示结果。
4. 支持直接支付、充值入账、余额扣款和退款冲正。在同一事务中锁定账户或等价约束防超扣。异常退款、争议、对账差异、部分退款和无法原路处理的额度进入待人工复核，记录操作者及依据。每天对账作为试点操作，自动化等真实使用后评估。
5. 生产从 `PAID` 到元数据验证、AI 分析、体验研究、创作者交流、编辑、确认、发布和完成。付款和生产分别记录。可修复失败发回所需阶段，保留既有证据和失败原因。支付失败、等待材料、延迟、需修订、生产失败及退款映射到用户可理解的下一步。

参考 [Stripe Checkout 履约](https://docs.stripe.com/checkout/fulfillment) 与 [Stripe Webhooks](https://docs.stripe.com/webhooks)。

## 异步工作与素材

- 以 `(order_id, step, input_version)` 唯一约束任务，数据库事务持久化调度。worker 租约领取与续约，过期后可回收，完成写入须持有效租约和相同版本。输出按确定 ID 写入。对外调用带固定请求标识，发生回执不明时先查询提供方或转人工，以免重复付费。记录尝试次数、外部请求 ID、下次执行时间和结构化错误。
- 暂时性错误指数退避且有上限。无授权、素材失效、预算耗尽、反复超时等转为阻塞或失败队列。管理员用原输入和失败原因重放，改变素材、授权或模型设定需生成新输入版本。取消/退款后终止后续任务，正在运行的任务在写结果或发布前重查资格。
- Gemini 首次使用前核对具体模型、地区、公开 URL 与时长能力。两部 3.5 小时样板从元数据和受控样片开始，必要时分段。输出覆盖与未检查范围、证据时间点、模型版本和成本。目标 AI 分析与复核不高于每单 US$2，预算保存在任务级，超限拿证据范围或人工决策。整体试点成本另记。
- YouTube 提交和授权记录是两步。处理获授权文件时，scope 明确下载/预处理、发送给模型、引用、公开图文、API 再分发和有效期。以短片段/较低分辨率为默认，FFmpeg 检查容器、时长、码率和音轨，临时对象设过期。OpenMontage 仅试跑固定版本的必要步骤，与 FFmpeg 在同一素材上比较。
- 八维键包括 `visual_identity`、`audio_identity`、`temporal_experience`、`artistic_originality`、`emotional_experience`、`scene_suitability`、`production_quality` 和 `discovery_potential`。用 `Not Assessed` 表示没有足够证据。Codex QA 核对 schema、证据/时间点、样本覆盖、引用和安全可公开字段。编辑最终核准。

参考 [Gemini Video Understanding](https://ai.google.dev/gemini-api/docs/video-understanding) 与 [OpenMontage 上游候选](https://github.com/OpenMontageInc/OpenMontage)。

## 故事、授权撤回与公开读取

1. AI 只接收获准处理的八维分析、体验片段及采访来源。草稿保留引用来源和区分 AI、创作者原话、真实体验与编辑判断的标识。编辑核对事实和披露，创作者核对事实后由编辑批准公开范围。
2. 在一条发布记录上冻结通过审核的公开字段、英语标准内容、统一 slug、schema、来源和版本。发布器按版本从 Supabase 导出 Hugo Markdown 与公开 JSON 到构建输入，校验字段白名单。对含可撤回个人内容的生成文件使用受控发布产物。公有 Git 中只放模板和经审查适合公开版本控制的内容。首轮通过批准的预览手动触发，完成后核查同版 HTML、JSON、状态和回写 URL。正式触发器和产物保留政策须核对 Pages 配置。
3. 撤回请求写入审计记录后立即禁止对外使用该字段或引用，从动态公开查询移除，取消相关未决任务并安排重发或下架。前台静态产物、API 索引、缓存、相关页面和历史快照须按撤回流程检查。未授权恢复不得通过站点回滚使旧快照重新公开。相应的历史产物保留、删除时限与第三方索引处理由负责人批准；初期可改为边缘快速隐藏并跟进验证。
4. REST `/api/v1/` 提供 Hidden Gems 搜索、视频、Passport、故事和场景查询。公开版本含来源、更新时间、官方播放链接、证据覆盖与公开披露。服务端按 JSON schema 限定字段，缓存携带版本并可失效，提供分页、稳定 ID、输入校验、限速与 404/410。MCP 只读工具 `search_hidden_gems`、`get_video_passport`、`get_creator_story`、`recommend_for_scene`、`create_playlist_plan` 复用这些能力。
5. 测试、预览、生产分别设 Supabase 项目/schema 权限、Stripe 模式、回调、存储、AI 配额和密钥。服务密钥只在服务端。备份恢复、日志告警与对账从试点门槛开始，数据库和账本变更采用可追溯迁移和验证。


## A9 语言策略

WORLDVIEW Phase 1 采用英语单语 UI 和英语标准内容；不建设多语言网站、locale 路由、翻译 Passport 或 hreflang 新版本。创作者原始语言和来源文本保留。Agent 查询可用任意语言，内部以 canonical tag IDs 和经验证的跨语言检索匹配，REST/MCP 返回英语，Agent 自行本地化给终端用户。现有繁中/日文历史 URL 按 legacy 资产保护，逐 URL 审核后才可迁移。完整规则见 [语言策略](../product/LANGUAGE-AND-AGENT-STRATEGY.md)。


### 语言数据模型补充

- videos 保存 original_title、original_description、original_language；英语标准展示字段单独保存，不能覆盖原始资料。
- canonical_tags 使用稳定、语言无关的 ID，英语 label/definition 是唯一规范展示文本。
- retrieval_aliases 只用于内部语义检索或查询归一化，不生成多语言页面或多语言 Passport。
- video_tags 将作品与 canonical tag IDs 关联，并记录证据和置信度。
- REST/MCP 返回 content_language=en、original_language 和 canonical tag IDs。


## A10 观众播放与连续性 · Proposed / Pending Validation

| 方向 | 状态和验证门槛 |
|---|---|
| 官方 YouTube 链接与合规 iframe | 产品边界已确定。V2 验证起播、错误回退、控件/广告及 Referer，保持可见的原始官方链接。 |
| 私人 WORLDVIEW 库 | **Proposed**。V3 验证工作 ID、账户边界、两个设备的同步冲突与删除。选定服务和保留期限前需要测试及数据政策审批。 |
| 位置恢复 | **Pending Validation**。仅评估符合政策的嵌入会话事件、离开和重进、时间精度及用户同意。不能将用户的 YouTube 私人观看历史作为数据源。 |
| 手机到电视 | **Pending Validation**。验证官方应用 handoff、Cast、TV code、AirPlay 和回退。原生客户端、远程控制和跨 app 位置同步等待 V4 实证和负责人决策。 |

完整工程边界和验证矩阵见 [工程主计划](../engineering/DEVELOPMENT-AND-DEPLOYMENT-PLAN.md#观众播放与跨设备边界) 与 [验证入口](../engineering/VERIFICATION.md)。
