# TECHAI8 / WORLDVIEW 项目状态

2026-12-01（Asia/Shanghai） · `qikezhang/techai8.com` · `/Volumes/xbb-home/github/techai8.com` · `codex/techai8-worldview-phase0`。本轮起点 `74df5e3`，继续使用 [Draft PR #1](https://github.com/qikezhang/techai8.com/pull/1)。

| 阶段 | 结果 |
|---|---|
| Phase 0 / DESIGN-SPRINT-01 | 原始高保真、A/B/C、工作台、内容样板和 72 张截图保留。视觉方向签收待负责人。 [设计与补充验收](docs/design/DESIGN-REVIEW-REPORT.md) |
| P0 AI Discovery | AI-first 产品规范、双范围 Prompt Generator、首页和独立原型补充完成。 [本地验证](docs/engineering/VERIFICATION.md) |
| P1 视频知识生产 | Mac Antigravity CLI 1.5.20 已完成 ACP 握手。长视频输入、授权源、实际模型回合和八维报告为 **Pending Validation**。 [实际证据与操作单](docs/engineering/ANTIGRAVITY-VIDEO-PILOT.md) |
| P2 公开知识层 | 本地 Hugo HTML、Passport JSON/Schema、样例 Story、Discover 和 Agent 入口。样板只有可核实元数据，八维保留未评估。公开样板仍待批准。 [数据契约](docs/engineering/VIDEO-PASSPORT-CONTRACT.md) |
| P3 AI 推荐实测 | 5 场景 × 2 组 × 4 平台人工方案就绪。缺已批准可访问样板与授权人工会话，本轮全部 Not Tested。 [方案与记录](docs/engineering/EXTERNAL-AI-DISCOVERY-TEST.md) |
| P4/P5 / Viewer V1–V4 | 创作者生产服务、REST/MCP、官方 iframe 矩阵、收藏、设备同步和电视衔接按路线图推进。 [路线图](docs/ROADMAP.md) |
| 发布 | 本轮仅本地 `worldview` Hugo 环境。生产变更按独立审批。 [部署](DEPLOYMENT.md) · [Channel3 保护](docs/engineering/CHANNEL3-OAUTH-PROTECTION.md) |

## Pending Owner Approval

1. 签收 AI-first 设计补充、品牌方向和原高保真。
2. 确认第一方长视频的公开视频资格、素材许可、可调用的隔离内部执行条件，以及批准公开样板用于小样本人工验证。
3. 另行批准 Cloudflare 放行、公开材料与抓取策略，以及正式商业模型条款、年龄、地区、权利、项目级付费服务、预算、研究、定价和退款。

## Creator Studio Beta

`codex/worldview-creator-studio-beta` 已实现 Creator Studio、Supabase 迁移与 Edge Functions、持久化任务、VPS 媒体处理和私有 Passport 交付路径。隔离数据库、Hugo 构建和 VPS 合成素材已验证。托管 Preview、生产发布、真实测试用户及 Antigravity 视频回合继续等待对应环境和输入。 [发布记录](docs/engineering/CREATOR-STUDIO-BETA-RELEASE.md)
