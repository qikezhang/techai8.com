# WORLDVIEW Video Passport 数据契约

版本 1.0.0 · 2026-12-01。延续原 Video Intelligence JSON 的 `video_id`、八维 `dimensions`、`evidence`、`coverage`、`provenance`。[JSON Schema](../../worldview/schema/video-passport.schema.json) · [Northern Lights 样例](../../worldview/data/worldview/passports/northern.json)

| 内容 | 规则 |
|---|---|
| 身份 | `canonical_url`、`source_video_id`、官方 `source_video_url`、英语标题与原始标题、创作者频道、准确时长和原始语言。未核实的时长和语言用 `null`。 |
| 场景 | `canonical_scene_ids` 使用 [稳定词表](../product/WORLDVIEW-BASELINE.md#scene-taxonomy-v1)。已评估且有证据才能发布正向标签。声音、运动、节奏、时长和设备在相应维度中表述。TV/large-screen 属于设备。 |
| 八个维度 | Visual Identity、Audio Identity、Temporal Experience、Artistic Originality、Emotional Experience、Scene Suitability、Production Quality、Discovery Potential。每项有 `status`、`summary`、`evidence_refs`、`confidence`、`review_status`、`limitations`。 |
| 证据 | 每条有唯一 `id`、modality、起止秒数、可追溯观察和来源。仅已核验且与结论相关的时间点可展示为确认事实。引用必须解析到本记录。元数据可不含时间码，AI 媒体观察必须落在相同 modality 的已分析区间内。 |
| 覆盖 | 按 visual、audio、transcript 分别保存 `analyzed_ranges` 和 `not_checked_ranges`。已知时长时，范围按起止秒数连续分配至两个列表之一，禁止重叠。找不到文本轨道时，标为未覆盖并解释。时长未知时使用 `null` 和缺口说明，避免猜测区间。 |
| 来源 | `ai`、`human`、`creator`、`editorial`、`source_metadata`、`unverified` 各自归因。未评估/未核验的维度不给置信度，不把来源统一折算成一个分数。 |
| 运行与审核 | `provenance` 记录 provider、model、model version、input mode、created time 和公开来源核查日期。无实际运行时，模型相关字段为 `null`。审核状态与 AI 置信度分别记录。 |
| 故事与披露 | `creator_story` 记录 canonical、标题、摘要、正文、来源和证据引用。样例允许清楚标注的编辑说明；发布的 Creator Story 要有创作者来源与授权。Audience Experience 与 Editorial Review 各自归因。首方关系、逐视频商业委托和研究补偿独立披露。 |
| 发布 | `publication_status` 与 `updated_at` 明确版本状态。公开字段通过严格 Schema 白名单和编辑审核。执行日志、不公开的原始授权文本、参与者资料、认证、账户、测试路径和成本明细只在内部记录中。 |

## 静态表达与迁移

每个作品在 HTML 显示汇总、来源、范围、记录状态和证据，JSON 通过 `rel=alternate` 指向同源输出。Hugo 两个输出直接读取同一文件。Creator Story 也读取同一快照。将来发布器按记录版本创建批准快照，更新/撤回时同步 HTML、JSON、搜索索引、REST 和 MCP，避免维护平行字段或泄露旧草稿。Schema 的未知字段拒绝规则适用于嵌套对象。

本地样板的来源是 YouTube oEmbed 元数据。视频时长、音轨和节奏没有实测，八项均为 `not_assessed`。它是可校验的公开数据形态演示，当前只通过本地禁索引构建提供。

## 数据验证

运行 [语义检查器](../../scripts/check-worldview-passport.cjs)。覆盖身份、八维、场景词表、重复/缺失引用、私人字段、来源、媒体时间码、覆盖、模型归因与审核状态。构建后检查 JSON 与数据源逐字段一致，并用 [浏览器测试](../../scripts/verify-worldview.cjs) 检查 HTML 和 Story 内容、canonical、MIME 类型、官方链接及互链。

验收真实分析时，QA 抽看源视频片段验证时间点、视听结论、矛盾、幻觉和场景，并逐项记录结果。Schema 不能确认声明与实际素材一致。
