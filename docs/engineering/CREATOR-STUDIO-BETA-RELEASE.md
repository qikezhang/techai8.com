# Creator Studio Beta 发布记录

2026-12-01，Asia/Shanghai

| 状态 | 范围 | 证据 |
| --- | --- | --- |
| Done | Hugo Creator Studio，Supabase 认证接入与私有上传，三项数据库迁移和两个 Edge Functions | 注册、登录、找回密码、频道挑战、视频预检、报告访问和 VIP 状态使用真实服务接口。准入默认关闭 |
| Verified | 隔离 PostgreSQL | 站点 10 个、频道 2 个、第 11 个被拒、同频道两账号共享、幂等、未验证用户、UTC、租约与重试、RLS、审核和清理后才向本人交付、COMPED 与撤销 |
| Verified | Hugo 本地构建与回归 | production、preview、worldview 产物通过 Channel3 构建检查。Chromium 60 个响应式检查、20 个 axe A/AA 检查、10 个文本缩放检查，以及已配置登录界面的 390px 检查、旧路由、Sitemap、提示词和 Passport/Story。认证界面检查未发送 Auth 请求 |
| Verified | VPS 依赖及隔离媒体夹具 | OpenMontage 固定提交 `08e2151fa02de28a5d6a312b3d575692bf147ad7`，PostgreSQL 可用，Antigravity CLI 报告 `1.5.20`。合成媒体处理和清理见下表 |
| Pending Validation | 托管 Supabase、Edge 与浏览器认证 | 需要隔离项目、Turnstile、邮件、YouTube 元数据配额，以及测试和生产的回调与 Secret |
| Pending Validation | Antigravity 视频输入 | VPS 隔离账户的 ACP v1 握手完成。CLI 宣告 image 和 embedded context，未宣告 audio 或 video。实际视频附件、模型回合、额度和八维结果仍待受控实测 |
| Blocked | Cloudflare Preview、生产发布、真实创作者演练 | 当前可用连接尚未提供已核实的 Pages 与 Supabase 管理访问。仍需实际可收信的专用测试身份、获准频道与原片及适用的 Antigravity 套餐或书面授权 |
| Deferred | 真人研究、支付和公开发布 | VIP 购买入口显示暂未开放，订单开关默认关闭。COMPED 不产生真实支付。真实 Passport 的公开发布另需授权 |

## VPS 隔离媒体实测

测试仅使用 FFmpeg 生成的 124 秒合成视频及音轨。作业证据 ID 为 `7a5bdfd3-afe3-45ec-ae56-3b6f08b533e2`。

| 项目 | 实测 |
| --- | --- |
| 最高源规格抽检 | 120.000 秒，1280×800，8 fps。FFV1 无损样本，FLAC 48 kHz 单声道 |
| 720p 作业副本 | 124.010 秒，1152×720，H.264，AAC 48 kHz 单声道 |
| Bundle | 12 个带音轨片段及 12 张对应帧，18,271,678 字节，通过时间码、覆盖和 SHA-256 校验 |
| 抽检样本删除 | 1 个文件，75,350,211 字节 |
| 源及工作文件删除 | 6 个文件，70,456,812 字节。系统可用字节从 69,618,843,648 增至 69,689,335,808 |
| Bundle 测试清理 | 25 个文件，18,265,230 字节，回执为 COMPLETE，无错误。清理后系统可用 69,707,661,312 字节 |

VPS 专用账户为 `techai8-worldview`，专属目录 `/var/lib/techai8-worldview/scratch` 权限为 0700。Channel4 的 VPS 当前仓库 SHA 为 `4dc944adf9d7276ffd3944b70d7e35182d3706ff`，工作树有修改。复用现装工具时以只读方式访问该工具链。OpenMontage 原生分析器处理授权本地文件。YouTube URL 只用于元数据和官方播放；原片从创作者上传的私有对象进入媒体队列。Q1 与 Q2 各允许一个活跃租约，VPS 项目的最低可用空间为 20 GiB。

## 本地重验

```sh
./scripts/verify-creator-studio.sh
./build.sh /path/to/local-preview --environment preview --minify --noBuildLock
./build.sh /path/to/local-production --environment production --minify --noBuildLock
```

PostgreSQL 测试使用临时实例及独立的 Auth 和 Storage 接口表。模型、QA 和报告在 SQL 状态测试中使用夹具。部署和真实验收应核对托管 Auth、RLS、邮件、Storage TUS 以及真实媒体的模型分析。

## 发布接入

- 保持 Preview 与 Production 分属获准的 Supabase 项目。按顺序应用 `supabase/migrations/`，部署 `creator-studio` 和 `creator-studio-worker`。验证真正的邮箱确认和 PKCE 回调，Turnstile 要求由 Supabase Auth 服务端执行。
- Cloudflare Pages 使用 Hugo Extended 0.148.2 和 Node.js 22 或更新版本。构建命令为 `./build.sh public --minify`。设置公开的 `HUGO_STUDIO_SUPABASE_URL`、`HUGO_STUDIO_SUPABASE_PUBLISHABLE_KEY`、`HUGO_STUDIO_TURNSTILE_SITE_KEY`。通过验证的 Google 登录可配置 `HUGO_STUDIO_GOOGLE_OAUTH=true`。浏览器配置只接受 Supabase publishable key。
- Edge Secrets 包含 `CREATOR_STUDIO_ALLOWED_ORIGINS`、`YOUTUBE_METADATA_API_KEY` 和媒体、分析、QA 三个独立的 `CREATOR_*_WORKER_TOKEN`。worker 在受限进程环境中只持有对应角色令牌，VPS 不需要 Supabase service role。启用前校验 Upload 存储配额和源文件大小上限。
- 处理第一次真实作业前，记录实际的 AI 服务提供方、保留条款、访问与删除渠道、用途授权、预算和可复现的视频附件路径。在 `system_limits` 配置实际披露文本、版本和成本边界，先在隔离试点中启用 `FIRST_PARTY`。面向外部创作者的 `PUBLIC` 模式需有覆盖该用途的服务条款或书面授权。 [Google Antigravity 套餐](https://antigravity.google/docs/plans/) · [Google Antigravity 条款](https://antigravity.google/terms)
- 在 VPS 的 TECHAI8 独立身份下使用 Python 3.12、FFmpeg/FFprobe、固定的 OpenMontage 包和 `webrtcvad-wheels==2.0.14.post1`。Q1 周期执行 `studio_worker.py prepare`。QA 进程定期执行 `cleanup-due`，在审核通过后立即清理，失败保留最多 24 小时。
- Q2 用 `analysis-claim` 校验 Bundle。操作员在隔离的官方 CLI 会话中核实附件可见后，通过 `analysis-start` 预授权模型成本。观察实际提交后用 `analysis-confirm-start` 记录模型已开始。期限内执行 `analysis-renew` 续租。以 `analysis-result` 提交实际回包或记录未知效果。未知效果由操作员对账，不自动重复调用。Codex 对真实分析证据逐项复核，`qa-result` 校验 Passport 和覆盖范围并触发媒体清理。
- 真实 Preview 通过后更新 PR #1 证据和正式审查，合并并核对新部署 SHA。选定回滚候选前执行 `./scripts/check-channel3.sh http <candidate>`，发布及恢复后直接检查生产两条路径。
- 现有公开基线 SHA 对应 `3732473db8059bb3e54036a10b78891d88173059` 的成功 GitHub 检查，部署候选 ID `0ea65969-f0b7-46a1-921b-f92a4db756f9`。候选和生产的两条 Channel3 路径均返回 200。Cloudflare 管理面仍需复核候选的回滚资格。当前生产 `/creator-studio/` 返回 404。

[现有 TECHAI8 PR #1](https://github.com/qikezhang/techai8.com/pull/1) · [Channel4 PR #456](https://github.com/qikezhang/channel4/pull/456)
