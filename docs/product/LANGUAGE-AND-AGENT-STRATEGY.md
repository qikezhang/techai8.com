# WORLDVIEW 语言与 Agent 检索策略

- 版本：V1.2
- 日期：2026-12-01
- 状态：已确认的第一阶段产品决策
- 适用范围：WORLDVIEW 新产品、Creator Studio、Contributor Portal、Video Passport、公开 API/MCP 和新 SEO 页面

## 1. 核心决策

**WORLDVIEW Phase 1 is English-only：只提供英语产品体验和英语标准交付。**

不建设繁体中文、简体中文、日文、西班牙语、葡萄牙语或其他语言的网站版本。英语是公开网站、创作者工作台、体验贡献者入口、Video Passport、Creator Story、开发者文档和标准 API 内容的唯一规范展示语言。

产品重点不是运营多语言网站，而是服务好全球创作者、Agent 和搜索引擎。

### 英文提示词

UI、帮助、AI Discovery 模板和 Passport 标准交付仅用英文。可编辑提示词保留观众自己填写的原文。场景仍使用语言无关的 canonical ID。Agent 可以接收任意语言的自然提问、检索一套英语知识资料，并负责与终端用户沟通。

## 2. 明确不做的事项

第一阶段不建设：

- 网站语言切换器。
- 中文、日文或其他语言的独立 UI。
- /zh-hant/、/ja/、/es/ 等 WORLDVIEW 新语言路由。
- 同一 Passport 的多语言页面版本。
- 多语言 Creator Studio 或 Contributor Portal。
- 多语言客服、营销文案和翻译交付承诺。
- WORLDVIEW 新页面的 hreflang 语言互链。
- 以翻译网站页面作为 SEO 增长策略。

不因为 Agent 的请求语言不同，就生成或存储整套重复的本地化视频档案。

## 3. 必须保留的历史内容

当前 Hugo 网站已有繁体中文和日文历史页面。这些属于既有网站资产，不等于 WORLDVIEW 继续提供多语言产品。

- 不在本次设计冲刺中删除历史语言页面。
- 不批量关闭旧语言路由。
- 不把所有旧语言 URL 统一重定向到英文首页。
- 旧 URL 的保留、等价 301、410 或内容归档，必须先按 URL 清单核查 Search Console、外链和等价目标，再单独批准。
- Channel3 GDrive 两个 OAuth 页面是独立应用资产，保持原 URL 和内容，不纳入语言改版。

WORLDVIEW 新产品以英语根路径和英文 canonical 页面为准。旧语言页面在迁移决策完成前按 legacy 资产处理。

## 4. 创作者原始语言与英语交付

创作者提交的视频可以使用任何语言；是否能完成分析取决于模型对该视频语言、音轨和素材的实际支持情况。

数据层保留：

- YouTube 原始标题。
- 原始描述和创作者提供的文字。
- 原始频道名称。
- 原始内容语言（BCP 47 language tag，已知时记录）。
- 原始来源 URL 和来源时间。
- 原始引文和采访回答（按授权范围保存）。

标准产品交付统一为英语：

- AI Video Intelligence Report：英语。
- Creator Story：英语。
- Original Editorial Story：英语。
- Video Passport：英语。
- Agent 公开结构化说明：英语。

原始标题、频道名称和获准引用可以按原文展示，并标明它们是创作者原始资料；这不构成完整的多语言网站支持。不得自动翻译后把译文冒充创作者原话。第一阶段不承诺翻译服务。

## 5. Agent 跨语言检索

Agent 可以用任何语言提交自然语言检索需求。例如：

- “找一个适合酒店大堂播放的、安静但不俗套的自然氛围视频。”
- “Find an understated nature ambience for a boutique hotel lobby.”
- “ホテルのラウンジに合う、落ち着いた自然映像を探して。”

系统应尽可能理解这些请求并匹配同一套内容数据，但不因此生成多语言网站或多语言 Passport。

实现原则：

1. 使用 [场景分类及 canonical IDs](WORLDVIEW-BASELINE.md#scene-taxonomy-v1)。活动目的独立于自然景别、声音、时长和设备偏好。父类、子类和跨语言同义词都指向同一稳定词表。
2. 规范标签名称以英语维护。
3. 可为检索建立多语言同义词、查询归一化或跨语言向量表示。这些是内部检索元数据，不是用户可见的翻译内容。
4. 语义检索可使用多语言 embedding 或经验证的 query normalization；必须用实际跨语言测试集验证，不可假设自动有效。
5. Agent 请求中的自然语言 query 可以是任意语言。
6. API/MCP 返回的标准内容字段统一为英语。
7. Agent 自行将结果翻译或介绍给终端用户；WORLDVIEW 不提供按用户语言生成 Passport 的服务。

## 6. HTML / JSON / REST / MCP 数据约定

第一阶段不提供 locale 参数或多语言响应版本。

机器访问沿用 [Passport 契约](../engineering/VIDEO-PASSPORT-CONTRACT.md)。关键语言和来源属性包括：

- content_language: "en"：WORLDVIEW 标准说明语言。
- original_language：原始视频语言，未知时为 null。
- original_title：原始 YouTube 标题。
- canonical_title：如确有需要，英语编辑标题；不得覆盖原始标题。
- canonical_scene_ids：稳定场景 ID，英语标签由规范词表提供。
- source_video_url：原始 YouTube URL。提供适用的官方播放链接、场景证据与缺失状态。公开检索仅使用发布白名单，排除私人收藏、观看进度、账户状态与电视设备信息。
- updated_at：内容更新时间。

检索接口的 query 接受任意语言。查询语言可在内部自动检测或记录为非敏感检索元数据，但不要要求 Agent 传入 locale 才能得到结果。

API 输出保持英语，不根据请求语言返回重复的本地化字段。

## 7. 搜索引擎策略

WORLDVIEW 新页面：

- 英语、服务端可读的 HTML。
- 每个作品一个稳定 URL。
- 自指 canonical。
- 清晰的标题、摘要、内链和语义结构。
- 适用的 VideoObject、Article、Breadcrumb 等结构化数据。
- 英语 Sitemap。
- 不生成新的语言子目录和 hreflang。
- 页面可公开抓取的范围由 robots/Cloudflare 策略单独审批；搜索抓取、Agent 访问和 AI training 必须分开。

搜索引擎可通过英语页面索引内容；外部助手可用其网页搜索跨语言读取公开英语 HTML。未来 API/MCP 复用相同标签和经验证的跨语言索引。不能把页面 HTTP 200 等同于已被索引或会被推荐。

## 8. 设计要求

- 所有 UI 文案、按钮、错误提示、表单、导航、订单状态和帮助文字使用自然、专业的英语。
- 不出现语言切换器。
- 不为中日文字符覆盖加载大型 CJK 字体包；但原始标题或获准引用可能包含其他文字，需保留合理系统字体 fallback，避免乱码。
- 日期、时间、货币和数字采用清晰一致的格式。
- Creator Studio、Contributor Portal 和 Agent 文档同样英语优先。
- 视觉验收不再测试多语言翻译和语言切换，只测试英语可读性、原始标题 fallback、键盘、响应式和无障碍。

## 9. 何时重新考虑本地化

只有当数据证明某个语言市场带来足够的创作者提交、付费转化、复购或 Agent 检索需求，才另立本地化项目。必须有预算、负责人和维护计划，不自动扩大第一阶段范围。

## 10. 验收标准

- WORLDVIEW 新页面、产品 UI 和 AI Discovery 提示词模板只有英语版本。
- 没有新建语言切换器或 locale 路由。
- 现有历史语言 URL 未被意外删除。
- Channel3 OAuth 两个固定 URL 保持不变。
- 任意语言的代表性 Agent 查询能够映射到 canonical 标签并检索英文 Passport（需测试集验证）。
- REST/MCP 响应明确标注英语内容语言和原始视频语言。
- 搜索引擎能读取英语 HTML、canonical、Sitemap 和结构化数据。
- 不生成重复的多语言 Passport 内容。
