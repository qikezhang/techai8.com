# Phase 0 仓库与工作区审计

> Phase 0 历史快照。当前阶段和执行要求见 [项目状态](../../PROJECT-STATUS.md) 与 [权威索引](../PROJECT-SPECIFICATIONS.md)。

日期 2026-11-27（Asia/Shanghai）。本文件是 Phase 0 初始快照；原始方案现已迁入 docs/ 对应领域目录，旧科技媒体说明已归档。当前权威入口见 [文档索引](../README.md)。范围限 `qikezhang/techai8.com` 及其主站公开响应。生产、抓取和账户权限见 [部署审计](DEPLOYMENT-AUDIT.md)。

## 工作区与分支

| 检查 | 实测 |
| --- | --- |
| `pwd -P`、`df -h .`、`mount` | `/Volumes/xbb-home/github/techai8.com`，`/dev/disk7s1` 挂载于 `/Volumes/xbb-home`，本地 APFS，约 1.4 TiB 可用 |
| 旧路径 | `/Users/xbbhome/Documents/GitHub/techai8.com` 为符号链接，物理目标同上 |
| `git remote -v` | fetch/push 均为 `https://github.com/qikezhang/techai8.com.git` |
| `git branch -avv`、`git ls-remote origin` | 初始 `main`、`origin/main`、GitHub `refs/heads/main` 均为 `3732473db8059bb3e54036a10b78891d88173059`。本地与跟踪分支差异 `0 0`。远程同名 Phase 0 分支未返回 |
| 工作区、任务与服务 | 无已跟踪修改或暂存项，单工作树、完整历史、无 stash 或未完成 Git 操作。初始有 7 个未跟踪文件、1 个忽略的锁及忽略的 `public/`。早期进程快照出现 Hugo，关联检查时已退出，复查常见开发端口无监听。未确认本仓库有常驻服务；宿主机另有未关联 Cloudflare 进程，未读取配置或操作 |
| 分支 | 从已确认 `main` 新建并切换到 `codex/techai8-worldview-phase0`，HEAD 保持 `3732473` |
| Blowfish | `git ls-tree HEAD themes/blowfish` 与已初始化子模块一致，gitlink `a1a29be725cd35dc0946f8a67eac0f83663283f7`，`v2.89.1`，子模块工作区干净 |

初始未跟踪项完整清单与六份规范逐行阅读记录如下。SHA-256 列取前 16 位，验收同时比对了完整摘要。此表是 Phase 0 开始时的快照；空的 .augment-guidelines 占位文件后来已移除，六份原始方案已按当前文档索引迁移或归档。

| 原路径 | 行数 | SHA-256 前缀 |
| --- | ---: | --- |
| `.augment-guidelines` | 0 | 空文件。主仓库 Git 历史无此路径记录，用途待确认 |
| `TECHAI8-PROJECT-UPGRADE-AND-ARCHIVE-PLAN.md` | 293 | `3aa36c53e47f5db59` |
| `TECHAI8-WORLDVIEW-RD-Deployment-Plan.md` | 1,107 | `41e2fdee0ebd9749` |
| `TECHAI8-WORLDVIEW-Cold-Start-Operations-Plan.md` | 935 | `5b27ea1b425a57db4` |
| `TECHAI8-WORLDVIEW-VISUAL-DESIGN-PLAN.md` | 511 | `6af76b09996069d1` |
| `ENVIRONMENT-READINESS-AUDIT.md` | 340 | `1f3e42922419e94f` |
| `WORKSPACE-MIGRATION-REPORT.md` | 71 | `e2a87526c7f3ab64` |

当前规范、历史材料和冲突见 [规范索引](../PROJECT-SPECIFICATIONS.md)。上表中的根目录文件名是 Phase 0 原始读取时的快照；四份当前方案现已迁入 docs/engineering、docs/operations、docs/design 和 docs/upgrade，六份旧科技媒体说明已移入 docs/archive/legacy-tech-media-2025。旧工作区兼容入口只核验符号链接及目标。两份旧备份按迁移记录已删除。已提交基线可从 Git 回溯，当前整理后的文档和脚本仍需负责人审阅后固化。

## Hugo 构建

执行 [隔离构建命令](../engineering/VERIFICATION.md)。Hugo `v0.148.2+extended+withdeploy`（darwin/arm64），Node `v24.21.0`，Python `3.14.3`。构建返回 0，仅出现 Hugo 0.144.0 起弃用 front matter `lang` 的警告。三篇活动文章使用此字段，R1 迁移时保持各自 URL 和语言。

| 产出 | EN | ZH-HANT | JA |
| --- | ---: | ---: | ---: |
| Pages | 35 | 33 | 35 |
| Static files | 13 | 13 | 13 |
| Aliases | 8 | 7 | 8 |

共生成 146 个文件。两份 Channel3 HTML 与源码经 `cmp` 验证逐字节一致。核验首页、Sitemap、Robots 和三语内容产出。后续构建用同一隔离命令复核。

## 技术和资产清单

| 资产 | 代码及观察 | R1 验收要求 |
| --- | --- | --- |
| 配置 | `config/_default/hugo.toml`、`params.toml`、`markup.toml`、3 个 `menus.*.toml`；根 `config.toml` 为空。EN 根目录、ZH-HANT `/zh-hant/`、JA `/ja/`。EN `/en/` 为兼容别名 | 三语 URL、语言切换、兼容入口回归。预览与生产配置显式分开 |
| 模板 | Blowfish `profile` 首页、`basic` 菜单和文章/SEO/Sitemap 模板，本项目有 Analytics partial 与 5 个 shortcodes。旧 `themes/mainroad/` 仍跟踪，当前未启用 | 局部覆盖在项目 `layouts/` 和 `assets/`。固定子模块和响应式主题回归 |
| Shortcodes | `cfimage` 使用 `i.techai8.com` 映射或本地回退，`data/media_map.json` 当前为空。另有 `youtube`（直接 iframe）、`comparison`、`reactions`、`ad` | 核验真实素材后接入响应式图片。新作品用点击后加载播放器，保留官方播放入口。停用已确认的旧广告输出需测试 |
| 图像与数据 | `static/img/posts/ai-image-generation-guide/` 有说明与 SVG 占位。另有主题资源、`data/topics.yaml`、Ava、Mika、Lena 三份作者 YAML | 盘点来源和授权。保留旧文章出处。新编辑身份和体验者资料须有事实和授权依据 |
| 内容 | 3 个首页、3 个 About、3 篇活动文章。空物理目录 `docs`、`rankings`、`resources`、`topics`、`tutorials` 位于 `content/`，以实际渲染 URL 为准 | [URL 资产清单](LEGACY-DOCUMENT-INVENTORY.md) 及公开探测应进入迁移回归 |
| SEO | 三语首页及三篇活动文章均有自指 canonical、OG 与 JSON-LD。首页输出 HTML/RSS/JSON。语言 sitemap 各 4 个 loc，首页和 About 互链 hreflang，抽样 HTML head 没有 hreflang link | 保留自指 canonical，正式翻译互链，保留 sitemap/RSS。禁止用空翻译或假入口。Passport 验证 Article/VideoObject 条件 |
| OAuth | 两个源码路径 `static/channel3/index.html`、`static/channel3/privacy/index.html` 循环互链并自指 canonical，部署叠代前后存在实测差异 | 逐字节、本地及 HTTPS 200 回归。禁止把二者换成 Hugo 语言路由或通用重定向 |
| 发布适配 | `static/_headers` 提供安全头及静态资源缓存，`_redirects` 仅注释。 `build.sh` 先移除原 `public/`；`start-server.sh` 绑定所有地址并含草稿 | 本轮用隔离命令。R1 使用本机绑定启动本地预览，通过版本化的构建检查再接远程预览 |

## 安全与环境隔离

- `git check-ignore -v -- .env .env.local .env.example` 无匹配。当前活动文件路径和历史文件名未见环境文件、私钥文件或服务账户 JSON 名称。对本仓库 refs 可达的 167 个 Git blob 和 156 个本轮文档前的已跟踪/非忽略工作区常规文件做本地模式扫描，跳过 12 次二进制读入，无超限文件。私钥、常见 API/支付/云 token、JWT 和明文配置模式零命中。该抽样规则覆盖常见格式，范围为主仓库，未递归主题子模块或扫描机器级凭据；无原文写入报告。R1 在接入真实凭据前补 `.env`、`.env.*` 和 `!.env.example` 并启用历史及新增差异的密钥扫描。
- 主站首页和三篇文章含 GA4 tag。配置值是公开 Measurement ID，所有权和数据流见部署审计待授权项。本地生产模式构建同样含 tag，验收时避免污染 GA4。
- `params.toml` 中 AdSense 是占位配置。三篇活动文章都有 `ad` 调用，线上和本地都实际生成 `adsbygoogle` 脚本，说明仅检查配置存在性无法判断广告是否启用。R1 在预览里停用输出并验证三篇正文和布局。近期是否产生请求、有效广告或收入要单独核对。
- 主仓库只有 `config/_default/`。未发现项目级 staging、独立测试 Analytics 或环境配置。R1 设预览隔离检查。后续 Stripe、Supabase、身份回调、存储、密钥与工作任务按环境分离。
- `main` 在公开 GitHub API 显示 `protected=false`，适用规则端点返回空数组。生产前由负责人确认 PR、构建检查及发布控制。


## 后续产品语言决策（2026-11-27）

本审计记录的三语配置、构建和 Sitemap 是 Phase 0 时的旧站现状快照。后续 WORLDVIEW 第一阶段已决定英语单语；新产品不新增翻译页面、locale 路由或 hreflang。现有繁体中文和日文历史 URL 作为 legacy 资产保留并逐 URL 审核。不得将本审计中的旧站三语基线理解为 WORLDVIEW 的新产品需求。详见 docs/product/LANGUAGE-AND-AGENT-STRATEGY.md。
