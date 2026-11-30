# Antigravity 内部长视频样板

2026-12-01（Asia/Shanghai） · 内部运行可行性 · **Pending Validation**

## 本轮实际结果

| 检查 | 结果 |
|---|---|
| 既有记录 | 负责人确认此前只有方案，Antigravity 已反馈能力与成本可行性。WORLDVIEW 尚无成功调用、模型选择、素材传输、时间码、用量或报告记录。 |
| Mac CLI | `/Users/xbbhome/.gemini/bin/agy --version` 返回 `1.5.20`；本机执行 `agy acp --help` 和隔离 ACP v1 `initialize`。返回 `image=true`、`audio=false`、`embeddedContext=true`，未声明视频能力。进程仅握手，零模型回合。 |
| TUI 输入 | 官方 CLI 文档对交互提示区列出剪贴板视频，支持 MP4、MOV、WebM 和 AVI。本机尚无这条路径的长视频实测。 [Google CLI 媒体说明](https://antigravity.google/docs/cli/prompting/) |
| 非交互输入 | 官方 Headless 示例的 NDJSON `message.content` 是文本。VPS Headless 文本能力不代表视频附件或原生 YouTube URL 可用。当前没有验证 CLI Headless/ACP 的直接视频输入。 [Google Headless 说明](https://antigravity.google/docs/cli/headless/) · [ACP 初始化规范](https://agentclientprotocol.com/protocol/v1/initialization) |
| 第一方候选 | Northern Lights，`8Ldj86ZIUT0`。12-01 02:39:47 +08:00 oEmbed HTTP 200，来源标题含 “3.5 Hours” 和 “4K”，频道为 A Living Reverie of Nature。未登录 watch 页包含 `LOGIN_REQUIRED`。本次也未从频道公开列表确认该作品的实际可见性、精确时长或公开播放权限。仓库和候选素材目录无获准源文件。 [YouTube 原视频](https://www.youtube.com/watch?v=8Ldj86ZIUT0) · [冷启动第一方来源](../operations/COLD-START-OPERATIONS-PLAN.md#2-第一个客户a-living-reverie-of-nature) |
| 运行状态 | `preflight_blocked`。缺少可以明确入参的授权长视频、合规输入路径与现有额度内实跑条件。未提交任何模型调用，没有选定模型或产生报告、错误回包、媒体时间戳和模型费用。 |
| 内部数据 | 对真实长视频的八维结论仍缺证，全部为 Not Assessed。 [本地 Passport 样例](../../worldview/data/worldview/passports/northern.json)记录元数据和缺失项。 |

复查本机握手可使用 `python3 scripts/probe-antigravity-acp.py /Users/xbbhome/.gemini/bin/agy`。探针使用单独临时目录、精简进程环境、12 秒超时，不发送登录或分析请求。只关闭自身启动的探针。Channel4 的进程、目录与认证保持独立。

## 首次批准样板的操作

1. 记录作业 ID、操作者角色、起始时间、状态和证据位置。从 YouTube Studio 或授权的只读资格资料核对 public、非 live/upcoming、来源频道、时长及播放状态。记录素材来源、授权范围、保留期限和现有额度。采用创作者主动提供的源文件时优先 1080p 或原始更高规格。无需从 YouTube 下载视频。候选不符合时用另一部具有实物和相同授权记录的真实长视频。
2. 使用单独的 TECHAI8 内部 Antigravity 环境。已知交互候选按 CLI 文档操作：打开独立会话，确认产品表面、CLI 版本和实际模型，在提示区用平台支持的粘贴命令附上获准的视频。确认附件由 CLI 识别为视频再提交。远程 VPS、仅文本路径或工具读到链接只能作为独立候选记录。不要切换其他项目会话或复制个人认证。开始前记录准确输入方式、媒体时长/分辨率/音轨、模型版本、约定超时和用量边界。
3. 按下文报告要求提交一次受控运行。按实际工作负载设置超时，按影片长度与输入限制决定是否用获准源文件的分段。每段保存绝对偏移、实际分析范围和 modality。授权源的分段保留源规格。明确样本选择，记录检查点和重试次数。发生账户、用量、素材权限或未知收费问题时，先确认原因再决定是否重试。
4. 将原始结果、执行状态、开始和结束、运行版本、输入、用量、重试、检查点和失败状态仅存于受限的内部作业位置。对面向评审的摘要做脱敏。日志不得包含 token、认证文件或不公开的路径和参与者资料。审毕按已批准期限清理临时材料。
5. Codex 复核时间码是否真实且在时长内，抽查各 modality 与章节，逐一核对结论、相互矛盾、幻觉、样本与整片的差别和场景标签。如果关键证据缺失，回写 Not Assessed 或保持草稿。通过后归一为 [Passport JSON](VIDEO-PASSPORT-CONTRACT.md)，再单独申请发布批准。

## 报告采集与失败分类

每份 AI-only 草稿保存八个维度和各自状态。至少分别说明有无语音/音乐/自然音、音量和切换、节奏与疑似循环、画面变动与转场、适合与不适合的场景。用实际时点与可复核范围支持结论。将电影全片的分段抽样与实际连续覆盖分开；分析不足时标明起止区间、置信度和限制。仅标题、描述或封面的内容列作元数据。

| 阶段 | 状态及重试条件 |
|---|---|
| 预检 | `preflight_blocked` · 缺权利、资格、已确认输入方式或现有额度。补证后重开。 |
| 媒体输入 | `unsupported_input` · 传输/格式不支持。改用有证据的输入。 `video_too_long` · 长度/体积受限。许可范围内测试分段。 |
| 执行 | `auth_error` · 需要隔离认证的操作员处理。 `model_error` · 保存脱敏错误。 `timeout` · 保存检查点。仅在真实成本边界内有限重试。 |
| 结果 | `parse_error` · 保存原始输出并复核结构。 `quality_failed` · 缺证据、覆盖不实或事实错误，拒绝发布并修正。 `qa_passed` · 内部通过，可转换并申请发布。 |

**后续适配器条件。** 非交互长视频传输与模型运行可复现后，再实现 validate_input、prepare_analysis、run_analysis、collect_output、normalize_result、validate_schema、record_usage 和 cleanup。作业记录保留 ID、检查点、超时和重试。 个人 Antigravity 认证保持内部；公众处理、正式两次免费额度和生产 API 的条款及成本审批继续按工程主计划执行。

## 内部分析请求模板

> Analyze only the attached, authorized long-form video. Record the actual input surface, model/version and overall duration where available. In the result, identify the source and the analyzed versus unassessed intervals separately for visual, audio and transcript. Make clear how you selected samples and report absolute timecodes.
>
> Return a finding or an explicit Not Assessed status for Visual Identity, Audio Identity, Temporal Experience, Artistic Originality, Emotional Experience, Scene Suitability, Production Quality and Discovery Potential. Cite which segment and modality support every finding, give its confidence and record limitations. Check speech, music, ambient sound, audio transitions, visible changes, pacing, cuts and possible loops. Separate direct observations from any inference about repetition, audience experience or creator intent. Use canonical scene IDs only when assessed evidence supports the fit, with caveats. Use no audience, creator or editorial claims unless the corresponding source was explicitly supplied. Save this as an internal AI-only draft for separate verification.

操作者将模型原始回包和用量与 Job ID 关联。若 CLI 不提供所需字段，在记录中使用 `unknown` 或 `null` 并注明来源，不从模型的自称推断用量、版本或附件传输。
