# 当前规范与文档权威顺序

2026-12-01。团队按领域使用下表中的唯一主文档。支持性设计、流程和证据引用其规则。确定变更时先改所属主文档，再更新受影响的验收、文案与索引。

| 领域 | 唯一权威文档 | 管辖内容 |
|---|---|---|
| 观众产品 | [WORLDVIEW-BASELINE](product/WORLDVIEW-BASELINE.md) | AI-first 三个核心能力、Prompt Generator、辅助发现、场景与播放 |
| 商业与创作者规则 | [PRODUCT-AND-BUSINESS-PLAN](product/PRODUCT-AND-BUSINESS-PLAN.md) | 产品关系、三条分发路径与 GEO、准入与免费额度、Video Passport 维度、VIP、价格和广告边界、编辑独立和披露 |
| 语言与 Agent 内容 | [LANGUAGE-AND-AGENT-STRATEGY](product/LANGUAGE-AND-AGENT-STRATEGY.md) | 英语 UI、提示词与标准输出、原始语言字段、跨语言检索 |
| 工程实现 | [DEVELOPMENT-AND-DEPLOYMENT-PLAN](engineering/DEVELOPMENT-AND-DEPLOYMENT-PLAN.md) | API、媒体、播放、账户、额度、交易、发布与实现门槛 |
| Passport 数据契约 | [VIDEO-PASSPORT-CONTRACT](engineering/VIDEO-PASSPORT-CONTRACT.md) | 八维 JSON、来源、范围、发布白名单及 HTML/REST/MCP 一致性 |
| 运行构建与发布 | [DEPLOYMENT](../DEPLOYMENT.md) | Cloudflare Pages、本地构建命令、预览/生产证据和回滚门槛 |
| 独立 Channel3 资产 | [CHANNEL3-OAUTH-PROTECTION](engineering/CHANNEL3-OAUTH-PROTECTION.md) | 固定源码与 URL、构建、部署与回滚保护 |
| 运营 | [COLD-START-OPERATIONS-PLAN](operations/COLD-START-OPERATIONS-PLAN.md) | 观众样板、创作者招募、真人研究、成本和合规运营 |
| 视觉方向 | [VISUAL-DESIGN-PLAN](design/VISUAL-DESIGN-PLAN.md) | 视觉层级、交互、响应式与品牌原则 |
| 设计交付和放行 | [VISUAL-DESIGN-EXECUTION-BRIEF](design/VISUAL-DESIGN-EXECUTION-BRIEF.md) | Sprint 交付要求、观众设计差异验收和负责人签收 |
| 项目范围与历史保护 | [PROJECT-UPGRADE-AND-ARCHIVE-PLAN](upgrade/PROJECT-UPGRADE-AND-ARCHIVE-PLAN.md) | 仓库、路径、迁移限制和归档 |
| 计划与依赖 | [ROADMAP](ROADMAP.md) | P0–P5 主线、设计门槛、V1–V4 与 R1–R6 后续交付 |

## 如何处理冲突

1. 先判定冲突所属领域。产品与商业规则优先于设计文案、运营话术、工程重复描述和所有原型样例。场景 ID 和观众阶段范围由观众主文档定义。
2. 工程主计划规定实现约束。架构记录中的 Proposed / Pending Validation 只是待验证方案。平台授权、隐私、媒体权利、商业条款和生产变更按审批门槛执行。Channel3 的独立保护适用于所有阶段。
3. 该领域中的正式负责人批准和已验证证据决定能否发布。**Pending Owner Approval** 标记未批准的产品、价格、预算、法律、条款或部署决策。**Pending Validation** 标记未确认的实现和设备能力。按授权范围继续独立任务。
4. 研发状态由路线图维护，根目录项目状态提供日期与证据。高保真原型、截图、软件输出和审计快照只证明各自已测试的内容。
5. 旧站历史页面是保护和回归对象。归档与历史快照只用于追溯。已有繁中/日文 URL 单独取证，审批之后按 URL 处置。

开发者从 [AGENTS](../AGENTS.md) 和 [文档入口](README.md) 启动。历史与现行文件的逐项分类见 [文档盘点](upgrade/DOCUMENTATION-BASELINE-REVIEW.md)。
