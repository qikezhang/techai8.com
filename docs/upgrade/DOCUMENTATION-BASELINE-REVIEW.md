# WORLDVIEW 文档基线交接与验收

2026-11-28（Asia/Shanghai） · `qikezhang/techai8.com` · `codex/techai8-worldview-phase0` · 起点 `3732473`

初始盘点为 53 份第一方 Markdown，含 39 份 `docs/`、4 份根文档、9 份历史内容和 1 份 Hugo 文章模板。本报告加入后为 54 份，其中 `docs/` 40 份。七份旧文档正文及其四个原路径移除已归入原有归档目录。第三方主题文档及构建产物不计数。检查也覆盖两版原型 HTML、JS/CSS、脚本、字体、图片与截图。

入场有 128 个未跟踪路径、4 个已跟踪修改、4 个旧文档原路径删除，无暂存变更。核对每个初始路径及应保留文件。既有交付中校正文档与 VIP 本地原型的列表语义，保留构建脚本、安全检查、其余原型资源和全部截图。

## 全量文档分类

A 为当前权威。B 为执行文件与辅助说明。C 为本期验收与证据。D 为历史审计快照。E 为受保护的历史文档或内容。F 为已隔离的旧指令或待替换旧模板。同一行列出性质相同的文件，仍逐文件计数。

| 类别 | 文件 | 状态、重叠或误读风险，以及处理 |
|---|---|---|
| A | [AGENTS](../../AGENTS.md) | 当前 Codex 入口。项目先读权威索引，已修正 Phase 0/高保真/R1 顺序。 |
| A | [DEPLOYMENT](../../DEPLOYMENT.md) | 当前唯一运行说明。旧部署流程已隔离；保留账户级核验缺口。 |
| A | [PROJECT-SPECIFICATIONS](../PROJECT-SPECIFICATIONS.md) | 唯一领域权威索引。收回设计对商业准入的重复管辖。 |
| A | [ROADMAP](../ROADMAP.md) | 当前阶段、依赖、验收与状态。旧设计列表只保留时间范围。 |
| A | [WORLDVIEW-BASELINE](../product/WORLDVIEW-BASELINE.md) | 唯一观众主文档。替换过度简化的服务摘要。 |
| A | [PRODUCT-AND-BUSINESS-PLAN](../product/PRODUCT-AND-BUSINESS-PLAN.md) | 唯一商业与创作者规则。更新推广期门禁、广告和证据规范。 |
| A | [LANGUAGE-AND-AGENT-STRATEGY](../product/LANGUAGE-AND-AGENT-STRATEGY.md) | 唯一语言与跨语言内容边界。场景数据引用观众主文档。 |
| A | [DEVELOPMENT-AND-DEPLOYMENT-PLAN](../engineering/DEVELOPMENT-AND-DEPLOYMENT-PLAN.md) | 当前工程主计划。替换重复价格和进度，以产品和路线图为准。 |
| A | [CHANNEL3-OAUTH-PROTECTION](../engineering/CHANNEL3-OAUTH-PROTECTION.md) | 现行独立 OAuth 保护。文件和 URL 均需保留，构建、发布和回滚门槛持续适用。 |
| A | [COLD-START-OPERATIONS-PLAN](../operations/COLD-START-OPERATIONS-PLAN.md) | 当前运营流程，商业和场景规则引用产品主文档。 |
| A | [VISUAL-DESIGN-PLAN](../design/VISUAL-DESIGN-PLAN.md) | 当前视觉与体验方向。去除和首页专项规范重复的英语文案。 |
| A | [VISUAL-DESIGN-EXECUTION-BRIEF](../design/VISUAL-DESIGN-EXECUTION-BRIEF.md) | 当前设计交付、观众差异和签收验收，标明原原型完成范围。 |
| A | [PROJECT-UPGRADE-AND-ARCHIVE-PLAN](PROJECT-UPGRADE-AND-ARCHIVE-PLAN.md) | 当前范围、工作区、历史保护和归档规则。阶段顺序引用路线图。 |
| B | [根 README](../../README.md) · [文档 README](../README.md) | 当前简明入口。跳转产品、规范和实际状态。 |
| B | [PROJECT-STATUS](../../PROJECT-STATUS.md) | 2026-11-28 状态摘要。保留基线 SHA，里程碑以路线图为准。 |
| B | [VERIFICATION](../engineering/VERIFICATION.md) | 当前工程检查入口。复用部署命令及正式约束。 |
| B | [PILOT-READINESS](../operations/PILOT-READINESS.md) | 试点摘要。内容和成本历史数字按日期读，规则服从运营主文档。 |
| B | [PAGE-BY-PAGE-DESIGN-SPEC](../design/PAGE-BY-PAGE-DESIGN-SPEC.md) | 保留原型实作状态和待设计差异，不能把示例当成已实现。 |
| B | [HOMEPAGE-MESSAGING-AND-CREATOR-CONVERSION](../design/HOMEPAGE-MESSAGING-AND-CREATOR-CONVERSION.md) | 当前文案与状态契约。移除旧频道关系和付费历史限制，保留原型证据。 |
| B | [VISUAL-DESIGN-SYSTEM](../design/VISUAL-DESIGN-SYSTEM.md) · [COMPONENT-CATALOG](../design/COMPONENT-CATALOG.md) | 视觉参数及组件参考。原型 token 和样例状态按设计签收更新。 |
| B | [CONTENT-ART-DIRECTION](../design/CONTENT-ART-DIRECTION.md) · [RESPONSIVE-AND-ACCESSIBILITY](../design/RESPONSIVE-AND-ACCESSIBILITY.md) | 素材、视口与无障碍操作参考。正式门槛见视觉计划和设计任务书。 |
| C | [DESIGN-DECISIONS](../design/DESIGN-DECISIONS.md) · [DESIGN-REVIEW-REPORT](../design/DESIGN-REVIEW-REPORT.md) | 保留历史方向和已测样例，将观众补充和待签收独立标记。 |
| C | [ASSET-REGISTER](../design/ASSET-REGISTER.md) | 局部素材台账，分开记录来源与公开许可缺口。 |
| C | [ARCHITECTURE-DECISIONS](ARCHITECTURE-DECISIONS.md) | 决策和待验证提案。要求以工程计划为准。 |
| C | [LEGACY-DOCUMENT-INVENTORY](LEGACY-DOCUMENT-INVENTORY.md) · [本报告](DOCUMENTATION-BASELINE-REVIEW.md) | 当前追踪台账和证据。现行保护要求以范围规范及 Channel3 规则为准。 |
| D | [PHASE-0-ACCEPTANCE-REPORT](PHASE-0-ACCEPTANCE-REPORT.md) · [PHASE-0-REPOSITORY-AUDIT](PHASE-0-REPOSITORY-AUDIT.md) | 保留 Phase 0 验收和仓库快照，首部显式标注时间和现行入口。 |
| D | [DEPLOYMENT-AUDIT](DEPLOYMENT-AUDIT.md) · [ENVIRONMENT-READINESS-AUDIT](ENVIRONMENT-READINESS-AUDIT.md) · [WORKSPACE-MIGRATION-REPORT](WORKSPACE-MIGRATION-REPORT.md) | 保留部署、环境与迁移证据。当前操作以根部署说明为准。 |
| E | [档案索引](../archive/README.md) · [归档清单](../archive/legacy-tech-media-2025/ARCHIVE-MANIFEST.md) | 归档元数据和哈希，入口仅供追溯。 |
| E/F | [旧 README](../archive/legacy-tech-media-2025/README.md) · [旧 DEPLOYMENT](../archive/legacy-tech-media-2025/DEPLOYMENT.md) · [旧 PROJECT-STATUS](../archive/legacy-tech-media-2025/PROJECT-STATUS.md) | 旧科技媒体、部署与状态指令。还原原文，替换原工作入口。 |
| E/F | [TECHAI8-INTEGRATION-SUMMARY](../archive/legacy-tech-media-2025/TECHAI8-INTEGRATION-SUMMARY.md) · [LANGUAGE-CLEANUP-SUMMARY](../archive/legacy-tech-media-2025/LANGUAGE-CLEANUP-SUMMARY.md) | 旧集成和多语操作。原文保留，旧工作规则已隔离。 |
| E/F | [IMAGE-GUIDE](../archive/legacy-tech-media-2025/IMAGE-GUIDE.md) · [STATIC-IMAGE-DIRECTORY-README](../archive/legacy-tech-media-2025/STATIC-IMAGE-DIRECTORY-README.md) | 旧图片指令及示例，保留原文和当前素材规范链接。 |
| E | [英文首页](../../content/_index.en.md) · [繁中首页](../../content/_index.zh-hant.md) · [日文首页](../../content/_index.ja.md) · [英文介绍](../../content/about.md) · [繁中介绍](../../content/about.zh-hant.md) · [日文介绍](../../content/about.ja.md) | 历史科技媒体产品文案，不作为新产品开发说明。保留全部原文及路由。 |
| E | [繁中指南](../../content/guides/ai-productivity-workflow.zh-hant.md) · [英文新闻](../../content/news/openai-gpt4-turbo-update.en.md) · [日文评测](../../content/reviews/apple-vision-pro-review.ja.md) | 历史文章。全文保留，以历史 URL 台账跟踪。 |
| B/F | [Hugo post 模板](../../archetypes/post.md) | 历史文章模板，未作为 WORLDVIEW 内容模型。保留现有 Hugo 行为，R1 采用工程规范的数据契约。 |

## 规则收敛记录

发现并处理 15 项相互冲突、重复维护或缺失边界的规则。状态标注限定历史证据的有效范围。

| # | 原差异 | 当前归口 |
|---:|---|---|
| 1 | 交接摘要与工程目标偏重付费分析和交付 | 观众基线定义发现、播放、内容理解。商业方案定义 Creator Studio 职责。 |
| 2 | 工程与设计各列六场景，原型混合目的和设备 | 观众词表七个父类。景别、设备等作为独立属性。旧原型仅证据。 |
| 3 | 外部观看缺乏移动、跨端与继续播放约定 | 观众 V1–V4，区分官方能力、私有资料同步和待验证的进度/电视。 |
| 4 | 旧 AdSense 路径容易被当作官方播放器收入 | 商业方案明确 YouTube 广告、嵌入站点收益边界及独立 VIP 收入。 |
| 5 | 首页、路线图一频道一账户，产品和工程允许多个运营人员 | 一个账户绑定一个频道。频道可由多个账户分别验证。 |
| 6 | 路线图 15 分钟，验证规范 30 分钟 | 以 30 分钟一次性挑战码为准。 |
| 7 | 限速说明在账户和频道维度不一致 | 按账户及频道每小时 3 次。工程另限定同频道并发一个待处理挑战。 |
| 8 | 免费资格混用未付费账号、未付费频道与注册创作者 | 依据本轮推广要求，已注册、邮箱验证、频道验证且视频合格。VIP 历史不改准入。每天按频道共享两个，UTC 日切。 |
| 9 | 频道绑定约束单独依赖 `(user_id, channel_id)` | 数据库限制同一账号最多一个当前绑定，频道可多人绑定。额度按频道/日期原子记账，频道/视频全局去重。 |
| 10 | AI 管线门禁文字遗漏原子预留且提到下载步骤 | 用授权媒体路径，完成验证、资格、预算和原子预留，再按合规门槛启动。 |
| 11 | 媒体条款、Preview 和 Paid Services 容易被理解为已可商用 | 官方 URL 功能先评估。商用、年龄、地区、权利、账单和批准都满足才开正式服务。 |
| 12 | 发布说明中的“各语言”容易触发新产品本地化 | 新标准内容只英语。跨语言检索、原始来源和旧 URL 按各自规范保留。 |
| 13 | Phase 0、原型完成、设计签收及 R1 启动状态混用 | 原型有证据，设计补充与签收待办，R1 尚未开始，路线图统一。 |
| 14 | 历史部署说明与实际 Pages 链路并存 | 根部署文档是唯一操作入口。旧部署和审计只追溯。 |
| 15 | 归档重复标记，正文、原对象和哈希混用 | 七份正文逐字节匹配原 Git blob。更正六个哈希，保留清晰归档头。 |

## 实测与交接

- Hugo Extended 0.148.2 / Blowfish v2.89.1 隔离构建成功，EN 35、zh-Hant 33、ja 35 页。16 个历史入口、站点地图及 OAuth 输出路径均存在且非空。遗留 front matter 的 `lang` 弃用警告保留。Channel3 两份构建结果逐字节匹配，两条生产 URL 与既有候选域的两条 URL 分别直接 GET 200。候选的账号级回滚资格待确认。
- 原型交互与键盘检查、30 个文档链接到的原型路由和动态锚点、192 个布局组合、6 个 200% 文本放大、axe-core 4.10.3 的 17 个手机页面均通过。修复本地 VIP 列表重复包装。72 张原始截图逐张保留。原型和素材随 Draft PR 提供评审，正式产品展示须核对授权。详见 [设计验收](../design/DESIGN-REVIEW-REPORT.md)。
- 本轮核验 426 处本地引用，含路径、锚点、原型入口、截图与脚本，无失效项。70 个外部目标得到 69 个 HTTP 200 和 1 个已知历史 404。旧 Git 正文保留历史路径和链接。英文新闻的外部 OpenAI 更新链接现返回 404，保留该历史文章，由后续逐 URL 内容审查处理。工程中的未来路由以候选路径呈现。
- 频道和验证码、UTC 并发、Gemini、支付、真机播放和进度、真实 Agent 检索未接生产。所有 Pending Owner Approval 与 Pending Validation 按 [项目状态](../../PROJECT-STATUS.md) 和 [路线图](../ROADMAP.md) 进入下一阶段。
- Git 空白检查仅对旧项目状态原始 Markdown 和字体 OFL 原始许可保留行尾空白例外。两者按 Git 来源或入场哈希核验，避免为了通过格式检查改写原件。
- 恢复本轮文档可在独立分支以审阅后的 Git revert 回退整个交接提交。关闭 Draft PR 可终止当前评审。生产回滚独立走 [部署审批和 Channel3 验收](../../DEPLOYMENT.md#预览与生产门槛)。
