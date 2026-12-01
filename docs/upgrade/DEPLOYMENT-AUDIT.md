# 生产部署、搜索与回滚审计

> Phase 0 历史快照。当前阶段和执行要求见 [项目状态](../../PROJECT-STATUS.md) 与 [权威索引](../PROJECT-SPECIFICATIONS.md)。

日期 2026-11-27（Asia/Shanghai）。依据主仓库公开 GitHub API、DNS、TLS、HTTP 和本地构建。账号内检查列于文末。

## 确认的生产链路

`qikezhang/techai8.com@main` 的两个提交各出现同一 Cloudflare GitHub App 的成功检查。App slug 为 `cloudflare-workers-and-pages`，检查名为 `Cloudflare Pages`，详情指向 Pages 项目 `techai8-com`。这确认 GitHub 提交与该 Pages 构建/发布服务有关联。最近部署的公开别名、项目域、生产主域均返回同一产物。代码为 Hugo + Blowfish，生产 artefact 的首页、本地静态 OAuth 页、语言首页及 JSON 搜索索引的字节比对可复现。实际构建命令、运行环境和触发配置仍需控制台记录。

| GitHub 检查 | 时间（UTC） | 对应的 Pages 响应 |
| --- | --- | --- |
| [当前 `3732473` check-runs](https://api.github.com/repos/qikezhang/techai8.com/commits/3732473db8059bb3e54036a10b78891d88173059/check-runs) | 2026-09-23 19:12:02 | [0ea65969.techai8-com.pages.dev](https://0ea65969.techai8-com.pages.dev/) 的首页和两条 OAuth 路径均 200 |
| [前一 `06b1e3f` check-runs](https://api.github.com/repos/qikezhang/techai8.com/commits/06b1e3f3b250064ebba86d8496562253c47f2f5f/check-runs) | 2026-09-23 19:04:46 | [0bf0c7d4.techai8-com.pages.dev](https://0bf0c7d4.techai8-com.pages.dev/) 首页 200，两条 OAuth 路径均 404 |
| `a3073f1` | 公开检查数为 0 | 缺部署记录 |

对 HTTP 解压响应取 SHA-256 前 16 位。下表三域指 `techai8.com`、`techai8-com.pages.dev` 及当前部署别名 `0ea65969.techai8-com.pages.dev`。

| GET URL | 三域状态/响应 | 本地构建 |
| --- | --- | --- |
| `/` | 200、31,772 字节、`84496e25d2650cd2` | 字节一致 |
| `/channel3/` | 200、2,465 字节、`18d3e981982e3f5f` | 字节一致 |
| `/channel3/privacy/` | 200、5,550 字节、`05840da37964e44b` | 字节一致 |
| `/sitemap.xml`、三语 sitemap | 主域与项目域均 200、字节一致 | loc 列表一致。远端 lastmod 为 `2026-09-24T03:11:14+08:00`，与当前提交作者时间一致。本地为 `2025-08-28T22:35:20+08:00`。R1 校验 `enableGitInfo`、checkout 深度和各页 lastmod 来源 |
| `/zh-hant/`、`/ja/`、`/index.json` | 主域与项目域均 200 | 字节一致 |

主仓库当前树及 Git 历史无根级 `.github/workflows/`。`themes/mainroad/.github/workflows/ci-test.yml` 位于未启用主题目录。GitHub [工作流](https://api.github.com/repos/qikezhang/techai8.com/actions/workflows)、[运行](https://api.github.com/repos/qikezhang/techai8.com/actions/runs) 和 [Deployments](https://api.github.com/repos/qikezhang/techai8.com/deployments) 公开列表为 0。GitHub Pages `has_pages=false`，其 Pages 端点 404。GitHub Webhooks、Actions 权限和安装详情端点匿名返回 401。GitHub App Checks 已正面证明 Cloudflare 发布集成；仓库没有 Wrangler、Netlify、Vercel 或 VPS 配置。专用 Pages 域与生产内容对照支持 Pages 托管结论，额外 VPS、Tunnel、Deploy Hook 或中间 Worker 是否存在仍需账户证据。旧 [原部署文档](../archive/legacy-tech-media-2025/DEPLOYMENT.md) 的 GitHub Actions → Cloudflare VPS 记载已过时。

## DNS、SSL 与边缘

- 公开 DNS 查询 `dig @1.1.1.1`。权威 NS 为 `angela.ns.cloudflare.com.` 与 `lloyd.ns.cloudflare.com.`。apex 和 www 显示 Cloudflare 代理 IP，IPv4 `104.21.41.249`、`172.67.196.244`，有 AAAA，公开查询无 CNAME 结果。代理记录可能展开，真实记录目标和注册商归属从控制台确认。
- `http://techai8.com/` 301 到 HTTPS。apex HTTPS 200、curl 验证通过，TLS 1.3。样本证书 CN 为 `techai8.com`、签发者 Google Trust Services WE1、2027-01-07 01:19:32 UTC 到期。边缘证书模式、自动续期配置、源站 TLS 方式待权限核验。
- 主站首页与 OAuth 的 `server: cloudflare`、`cf-cache-status: DYNAMIC`、`cache-control: public, max-age=0, must-revalidate`、`X-Frame-Options: DENY` 和 `X-Content-Type-Options: nosniff` 已实测。robots 样本为 `REVALIDATED`、`max-age=14400`。HSTS 在 apex 样本中未观测到。边缘和内容策略分别核验。
- [www 首页](https://www.techai8.com/) 为 HTTP 200 的 Coming Soon、含 `noindex`。`www/channel3/` 返回同一占位响应，`www/sitemap.xml` 样本 401。后续先查 DNS、Worker/Pages 绑定和来访依赖，再由负责人批准统一 www 跳转策略。现有 OAuth URL 使用 apex。

## Analytics、索引与爬虫

- GA4 tag 在三语首页及抽样文章的线上 HTML 中存在。可见脚本证明配置已出现在页面，实际采集、所有权、同意配置、内部测试过滤及数据保留需 Google Analytics 权限。
- apex DNS 有两条 Google site verification TXT（值不载入本文），抽样 HTML 未见验证 meta。TXT 有效性、属性归属、已提交 sitemap、索引覆盖、人工处置和历史点击需 Search Console 权限。公开检索样本未返回足以确认索引覆盖的结果，不能由此断定收录状态。
- Sitemap 索引至 `/en/sitemap.xml`、`/zh-hant/sitemap.xml`、`/ja/sitemap.xml`，每语 4 个 loc。生产与本地 URL 集合相同。主页/About 组有双向 sitemap hreflang，3 篇旧文章是各语独立条目。落地页 canonical 均为 apex；现有和退役 URL 见 [历史清单](LEGACY-DOCUMENT-INVENTORY.md)。
- [生产 robots](https://techai8.com/robots.txt) 有 Cloudflare Managed 段及 `Content-Signal: search=yes,ai-train=no,use=reference`。本地与 Pages 裸域只含通用 Allow 和 sitemap，确认主域存在 Cloudflare 区域级策略差异。通用 Allow、使用信号、HTTP 边缘放行与实际被索引分别记录。

| 抓取身份 | 公开规则观察 | 验证缺口 |
| --- | --- | --- |
| Googlebot（含 Googlebot-Video）、Bingbot | 无单列禁用，适用通用 `Allow: /` | 用平台抓取报告和已验证 bot 日志确认访问、索引和视频覆盖 |
| OAI-SearchBot、Claude-SearchBot | 无单列禁用，适用通用规则 | 实际 Cloudflare 放行和被检索引用均待实测 |
| ChatGPT-User、Claude-User、Claude-Agent | 无单列禁用 | 用户发起请求、浏览器访问与搜索机器人按不同规则和日志验证。本轮独立 Web 获取工具对首页得到 403，本机 curl 和内置浏览器成功；缺服务端事件，无法定位规则 |
| GPTBot、ClaudeBot、Google-Extended、GoogleOther、KimiBot、Baiduspider、PetalBot 等 | 线上规则明确 `Disallow: /`，另有其他被列出的 crawler | Google-Extended 是用途 token，Google 搜索对 Googlebot 的控制独立。真实边缘处理与规则来源须查事件和配置 |

按 R6 分别验证搜索、用户发起的 Agent 读取、训练三个用途。训练维持禁用，候选检索机器人通过小范围政策评审和实际可读性测试。参考 [Cloudflare Managed robots](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/)、[Google 爬取控制](https://developers.google.com/search/docs/fundamentals/gen-ai-controls)、[OpenAI Crawlers](https://developers.openai.com/api/docs/bots)、[Anthropic Crawlers](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)。

## 回滚基线

[Channel3 GDrive 永久保护规则](../engineering/CHANNEL3-OAUTH-PROTECTION.md)适用于每次部署验收和回滚。部署后及回滚恢复后，运行 `./scripts/check-channel3.sh http` 并记录两个生产 URL 的直接 HTTP 200；选择回滚目标前，对候选部署运行 `./scripts/check-channel3.sh http HTTPS_ORIGIN`，两条路径均通过才可选用。

1. 生产变更前，由管理员核对 Pages 部署列表中 `0ea65969` 的 production designation、完整部署 ID、SHA、当前自定义域、构建日志和保留期限。选择已通过两条 OAuth、三语旧文章、Sitemap 与首页验证的版本，记录为可回滚候选。当前公开别名可读，需控制台确认是否仍可作回滚目标。
2. 只读备份生产域名、边缘规则与可见构建参数，记录 Pages 版本/构建日志，归档已批准的可复现源码与构建产物到批准的存储。敏感变量只记录名称和归属。保留 `3732473`、Blowfish gitlink、Hugo 版本、构建指令和 OAuth 哈希。迁移前的两份旧备份已删除。
3. 先在批准的隔离环境验证恢复和响应矩阵。生产回滚仅获授权后由操作人执行，通过 [Pages Rollbacks](https://developers.cloudflare.com/pages/configuration/rollbacks/) 选已验证的生产版本。前一别名 `0bf0c7d4` 的任一 OAuth URL 会返回 404，不满足目标。若历史部署不可用，经审批以固定基线重新构建和恢复。回滚后检查 apex、2 条 OAuth、三语内容、Sitemap、robots、边缘缓存、HTTPS。DNS/边缘规则如曾改动则使用单独版本与操作记录恢复。
4. 此轮完成了公开证据与候选筛选，本地构建及回退验收条件已验证或记录。角色权限、生产目标可用性、远程回滚演练仍待确认。

## 需要负责人提供的最小权限或脱敏证据

| 系统 | 范围与读证据 |
| --- | --- |
| Cloudflare Pages `techai8-com` | Pages 项目/部署和日志只读。核对生产分支、Git 连接、触发范围、build command/root/output、Hugo 版本、环境变量名称、版本历史、回滚候选及 Deploy Hooks 是否存在。若有 Worker 路由、Tunnel/VPS，仅查主域相关绑定和来源 |
| Cloudflare zone `techai8.com` | DNS、SSL/TLS、Cache/Redirect/Worker routes、WAF/Bot/AI Crawl Control 和安全事件只读。核对 apex/www 的真实记录、证书模式、Edge bot 规则与来源。注册商只需负责人提供主域 NS/续期归属确认 |
| GitHub `qikezhang/techai8.com` | 由 repo 管理员提供 Settings 中 Actions、Installed Apps（Pages 授权范围）、Webhooks 事件/最近投递、保护和 environments 的只读展示或脱敏导出。无需提供 token、Webhook URL 或 secret |
| Google Analytics | 对应 GA4 属性 Viewer，查看 Web Data Stream、实时/历史是否收数、域名和现有 consent 设置，由负责人提供属性归属信息 |
| Search Console | 仅检查已存在的域属性或 URL-prefix 属性。提供只读报告以及首页、三篇旧文章的 URL Inspection 结果、Sitemap 和抓取状态，必要时由有权限的用户代查 |
| Google Cloud OAuth | 如须核验应用公开主页、Privacy、授权域绑定，由负责人提供两个 URL 与验证状态的脱敏画面。生产回归仅检查既有公开页面和路径 |


## 后续产品语言决策（2026-11-27）

本审计中的三语 Sitemap、hreflang 和三语回滚检查描述的是 Phase 0 时现有旧站的实际部署快照。WORLDVIEW 新产品现已确定英语单语：新页面不生成本地化版本或 hreflang。旧繁体中文和日文 URL 仍作为 legacy SEO 资产，发布/回滚时按 URL 清单检查，不得未经批准批量删除或重定向。搜索抓取与 Agent 跨语言 API 检索是不同路径，Agent API/MCP 的标准输出为英语。
