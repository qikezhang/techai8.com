# TECHAI8.com 项目升级与文档归档计划

- 版本：V1.9
- 日期：2026-11-28
- 范围：仅限 GitHub 仓库 qikezhang/techai8.com 及其网站、配置、内容、部署和文档
- 规范工作区：/Volumes/xbb-home/github/techai8.com
- 当前开发分支：codex/techai8-worldview-phase0
- 基线提交：3732473

## 1. 目标

将现有 techai8.com 多语言科技媒体网站有序升级为 TECHAI8 Infinity 8 / WORLDVIEW。保留 Hugo + Blowfish、Git 历史、历史内容、现有语言 URL、公开 URL、SEO 资产和独立 OAuth 应用页面；WORLDVIEW 新产品统一英语单语；把旧科技媒体方案归档；建立一套唯一、清晰、可持续维护的新项目文档。

本计划只涉及上述主仓库。不得因为目录或品牌名称相似而扫描、修改、迁移或引用其他独立项目。

## 2. 产品范围

TECHAI8 是母品牌。WORLDVIEW 面向观众提供免费的慢视频场景发现、播放与内容理解。Creator Studio 管理逐视频服务。产品细则由 [观众基线](../product/WORLDVIEW-BASELINE.md) 和 [商业规范](../product/PRODUCT-AND-BUSINESS-PLAN.md) 维护。

## 3. 规范工作区与技术基线

- 外置卷：/Volumes/xbb-home，APFS。
- 唯一活动工作区：/Volumes/xbb-home/github/techai8.com。
- 旧路径 /Users/xbbhome/Documents/GitHub/techai8.com 是兼容符号链接。
- GitHub remote：https://github.com/qikezhang/techai8.com.git。
- Hugo Extended 0.148.2。
- Blowfish submodule v2.89.1。
- 现有历史网站包含 English、繁體中文、日本語；WORLDVIEW 新产品只使用英语，不新增多语言 UI 或页面。

外置卷未挂载时停止写操作，不得自动在内置盘建立第二份活动工作区。

## 4. 当前有效文档

所有当前规范位于 docs/，唯一入口为 docs/README.md。

- docs/product/：产品与商业。
- docs/engineering/：研发与部署、Channel3 保护和验证。
- docs/operations/：冷启动运营。
- docs/design/：视觉规范、执行任务书、组件和原型。
- docs/upgrade/：项目升级、环境、仓库、部署、迁移、归档和 Phase 0 证据。
- docs/archive/：旧科技媒体历史文档，仅供追溯。

根目录 README.md、PROJECT-STATUS.md、DEPLOYMENT.md 是面向开发者的简短入口，不复制详细方案正文。

## 5. 旧文档归档

已将以下旧科技媒体文档移动到 docs/archive/legacy-tech-media-2025/：

- README.md
- DEPLOYMENT.md
- PROJECT-STATUS.md
- TECHAI8-INTEGRATION-SUMMARY.md
- LANGUAGE-CLEANUP-SUMMARY.md
- IMAGE-GUIDE.md

归档副本顶部标记 ARCHIVED — LEGACY REFERENCE ONLY，注明原路径、来源提交、原始用途和归档日期。历史文档中无关的外部项目指针已从归档副本省略。

旧图片指南的有效原则已吸收进 docs/design/CONTENT-ART-DIRECTION.md。旧部署说明已由根目录 DEPLOYMENT.md 和 docs/upgrade/DEPLOYMENT-AUDIT.md 取代。旧 README 和项目状态已由根目录新文件取代。

不删除旧文章、图片、历史 URL 或 Git 历史。内容资产迁移须按 docs/upgrade/LEGACY-DOCUMENT-INVENTORY.md 审核。

## 6. 必须保护的资产

### 6.1 Channel3 GDrive 独立 OAuth 应用

永久保留：

- static/channel3/index.html → https://techai8.com/channel3/
- static/channel3/privacy/index.html → https://techai8.com/channel3/privacy/

不得合并到 WORLDVIEW、改名、删除、重定向或随意修改权限与隐私说明。每次构建、部署验收和回滚均检查两个路径。规则见 docs/engineering/CHANNEL3-OAUTH-PROTECTION.md。

### 6.2 网站资产

- Hugo + Blowfish 和 submodule gitlink。
- 现有历史语言内容和 URL，在逐 URL 审核前保留。
- 现有文章、图片、作者历史和公开 URL。
- 现有历史 Sitemap、RSS、JSON、canonical 和 hreflang 资产；WORLDVIEW 新页面只生成英语 canonical，不新增 hreflang。
- static/_headers、static/_redirects。
- GA4 / Search Console 配置与归属记录。
- Cloudflare Pages 项目、DNS、SSL、缓存和回滚设置。

## 7. Phase 0 状态

Phase 0 已完成本地仓库、构建、部署证据、SEO、robots、Channel3 和初步架构审计。详见：

- docs/upgrade/PHASE-0-ACCEPTANCE-REPORT.md
- docs/upgrade/PHASE-0-REPOSITORY-AUDIT.md
- docs/upgrade/DEPLOYMENT-AUDIT.md
- docs/upgrade/ARCHITECTURE-DECISIONS.md

仍需负责人提供账号只读证据或确认的事项包括 Cloudflare Pages 精确构建参数、分支触发、生产回滚候选、GA4 数据流和 Search Console 属性。未确认前不得生产发布。

## 8. 当前执行顺序

Phase 0 已完成。合并文档治理的交付后，补充场景化发现、播放和跨设备设计，并取得原高保真与补充包的负责人签收。然后按 [路线图](../ROADMAP.md) 启动 R1–R6 与 Viewer V1–V4。安全工程准备可以并行。生产发布另行批准。

## 9. 安全与发布限制

- 所有开发在独立分支进行，不直接修改 main。
- 当前 main 未启用分支保护，正式发布前应由负责人配置 PR 和构建检查。
- .gitignore 尚需补充 .env / .env.* 规则；在引入真实密钥前完成。
- AdSense Publisher ID 是占位值，不得启用；旧广告脚本需在 R1 清理。
- 不擅自修改生产 DNS、Cloudflare、OAuth、数据库或支付配置。
- 不执行 git clean、git reset --hard 等会破坏未跟踪交付的操作。
- 真实支付、付费 API、研究平台费用和外部招募须单独获批。
- 生产发布必须有 commit、deployment ID、构建日志、验收和回滚记录。

## 10. 语言范围补充

WORLDVIEW 第一阶段英语单语，Agent 可跨语言查询但 API/MCP 返回英语。现有繁体中文、日文旧 URL 属于历史 SEO 资产，不因新产品英语化而自动删除或批量重定向。具体规则见 docs/product/LANGUAGE-AND-AGENT-STRATEGY.md。

## 11. 变更记录

| 版本 | 日期 | 说明 |
|---|---|---|
| V1.0–V1.4 | 2026-11-27 | 初版升级计划、工作区迁移和项目范围澄清 |
| V1.5 | 2026-11-27 | 完成文档归档与规范目录调整；明确 Phase 0 已完成、视觉设计先于 R1 前端开发 |
| V1.6 | 2026-11-27 | 更新文档基线完成状态，区分可并行的工程准备和需设计签收的前台开发 |
| V1.7 | 2026-11-27 | 确认 WORLDVIEW 英语单语；Agent 查询跨语言，标准内容和 API 返回英语；保护现有历史语言 URL |
| V1.8 | 2026-11-27 | 修正工程、视觉和 SEO 章节中的语言范围，区分历史语言路由与新产品英语页面 |
| V1.9 | 2026-11-28 | 文档权威收敛、历史完整性复核和观众设计交接 |
