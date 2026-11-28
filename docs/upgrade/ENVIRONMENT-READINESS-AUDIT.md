# TECHAI8 / WORLDVIEW 环境就绪度复核

> Phase 0 历史快照。当前阶段和执行要求见 [项目状态](../../PROJECT-STATUS.md) 与 [权威索引](../PROJECT-SPECIFICATIONS.md)。

- 日期：2026-11-27
- 设备：zqkmacmini.lan
- 范围：仅限 qikezhang/techai8.com 主仓库和公开站点
- 状态：允许继续文档、设计和本地研发；生产发布仍需权限与配置验收。

## 1. 工作区

- 外置卷：/Volumes/xbb-home，APFS，可读写。
- 规范工作区：/Volumes/xbb-home/github/techai8.com。
- 旧路径：/Users/xbbhome/Documents/GitHub/techai8.com，符号链接指向规范工作区。
- 外置卷未挂载时停止写操作，不得在内置盘创建第二份活动仓库。

## 2. Git 基线

- 仓库：qikezhang/techai8.com。
- Remote：https://github.com/qikezhang/techai8.com.git。
- 当前开发分支：codex/techai8-worldview-phase0。
- Phase 0 基线 HEAD：3732473。
- 本地主 main 和 origin/main 在 Phase 0 检查时一致。
- Git 完整历史；Blowfish submodule 固定在 v2.89.1。
- Phase 0 之后，build.sh 增加 Channel3 构建校验；文档、审计和原型在当前分支未提交。不得使用 git clean 或覆盖式 reset。

最新工作树状态以实际 git status 为准；本报告是 2026-11-27 的环境快照。

## 3. 本地构建

- Hugo Extended 0.148.2。
- Node 24.21.0。
- Python 3.14.3。
- macOS arm64。
- 最近隔离构建：英文 35 页、繁中 33 页、日文 35 页。
- Channel3 两个构建输出与源文件逐字节一致。
- 当前线上两个 Channel3 URL 均 HTTP 200。
- 仍有 Hugo front matter lang 弃用警告，R1 内容迁移时修复。

工程命令见 docs/engineering/VERIFICATION.md。

## 4. 线上和部署证据

- https://techai8.com/ 返回 HTTP 200。
- https://techai8.com/sitemap.xml 返回 HTTP 200。
- https://techai8.com/channel3/ 返回 HTTP 200。
- https://techai8.com/channel3/privacy/ 返回 HTTP 200。
- Cloudflare Pages 项目为 techai8-com。
- GitHub Cloudflare Pages App 检查已确认提交与 Pages 构建关联。
- 历史部署别名 0bf0c7d4 的两条 Channel3 路径曾返回 404；当前部署别名 0ea65969 和正式主域返回 200。
- 精确 Build command、输出目录、生产分支、触发范围、环境变量名称、Pages 账号回滚设置仍待控制台只读核验。

详细证据见 docs/upgrade/DEPLOYMENT-AUDIT.md。

## 5. 搜索和 Analytics

- 生产 robots.txt 由 Cloudflare Managed 内容管理。
- 当前明确禁止 GPTBot、ClaudeBot、Google-Extended、GoogleOther、KimiBot 等部分 crawler；通用 Allow 不代表所有 AI crawler 可访问。
- AI training 保持禁用；搜索、用户发起的 Agent 访问和训练必须分开评估。
- GA4 tag 可见，但数据流归属、实际收数和内部测试过滤待 GA4 Viewer 核验。
- Search Console 属性、Sitemap 提交、索引覆盖和人工处置待只读权限核验。
- www.techai8.com 当前返回 Coming Soon / noindex，占位行为待负责人决定；现有 OAuth URL 使用 apex 域名。

## 6. 安全与遗留配置

- 主仓库 .gitignore 仍缺少 .env / .env.* 忽略规则；在引入 Stripe、Supabase、Gemini 密钥前必须补齐并检查历史提交。
- AdSense Publisher ID 是 ca-pub-XXXXXXXXXX 占位值，不得启用。
- 三篇旧文章仍调用旧 ad shortcode，HTML 会生成 adsbygoogle 脚本；R1 应停用旧广告输出并验证。
- main 当前未开启 GitHub branch protection；正式发布前配置 PR 和构建检查。
- 不得将任何 secret 写入 Git、报告或截图。

## 7. Channel3 历史和当前状态

两个静态页面在提交 3732473（2026-09-24）首次加入 GitHub：

- static/channel3/index.html
- static/channel3/privacy/index.html

在该提交的父版本中没有这两个文件。当前源文件、Hugo 构建输出和正式 URL 已核对一致。它们是独立 Google OAuth 应用的生产公开资料，必须按 docs/engineering/CHANNEL3-OAUTH-PROTECTION.md 永久保留。

## 8. 当前允许与禁止

允许：
- 文档整理和归档。
- 视觉设计原型。
- 本地隔离构建和测试。
- 在独立分支进行不影响生产的工程基线工作。

禁止：
- 未经批准推送 main 或生产部署。
- 修改生产 DNS、Cloudflare、Google OAuth、支付或数据库配置。
- 删除 Channel3、历史文章和公开 URL。
- 运行会清理未跟踪文件的破坏性 Git 命令。
- 未获授权下载或复制 YouTube 视频。
