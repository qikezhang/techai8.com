# Channel3 GDrive 生产 OAuth 资产保护

Channel3 GDrive 是独立的 Google OAuth 应用。TECHAI8 主仓库托管其生产发布和权限验证所需的公开资料。

| 受保护的 Git 路径 | Hugo 输出路径 | 固定生产 URL |
| --- | --- | --- |
| `static/channel3/index.html` | `channel3/index.html` | `https://techai8.com/channel3/` |
| `static/channel3/privacy/index.html` | `channel3/privacy/index.html` | `https://techai8.com/channel3/privacy/` |

两份文件必须持续纳入 GitHub 版本控制。保留文件名、独立页面和固定 URL，排除在 WORLDVIEW 页面合并、旧内容归档、删除和重定向清单之外。Google Drive 权限说明和隐私政策属于 Channel3 应用，由 Channel3 负责人审阅确有必要的变更。

## 构建、发布与回滚

| 阶段 | 必须留下的验证结果 |
| --- | --- |
| 每次 Hugo 产物构建 | 运行 `./build.sh OUTPUT_DIR`，或在既有 Hugo 构建命令后运行 `./scripts/check-channel3.sh build OUTPUT_DIR`。检查两个源文件受 Git 跟踪，两个输出非空且与对应源文件逐字节一致。构建或校验失败则拦截产物。发布构建使用全新的产物目录，避免上次文件掩盖漏产出 |
| 每次生产部署及部署验收 | 运行 `./scripts/check-channel3.sh http`，在发布记录中保留两条 URL 及各自的 HTTP 状态。使用直接 GET，禁止将跳转等同于 HTTP 200。任一路径失败则该版本验收失败 |
| 每次回滚检查 | 先在候选部署的 HTTPS origin 运行 `./scripts/check-channel3.sh http HTTPS_ORIGIN`。两个路径都返回 HTTP 200 才能选用。实际恢复后再次运行生产检查并记录结果 |

`OUTPUT_DIR` 指 Hugo 实际生成的产物目录。`http` 模式默认检查 `https://techai8.com`，候选域名仅用于上线或回滚前的检查。现有 Cloudflare Pages 管理配置的接入状态待控制台确认，发布负责人须在当前发布流程逐次运行并记录这些检查。

## 未来确需修改时

1. 先由 Channel3 负责人在生产 Google Cloud Console 的 Google Auth Platform / Branding 核对登记的 OAuth Homepage 和 Privacy Policy URL、授权域名及当前验证状态。
2. 修改前查阅当时最新的 Google OAuth 审核要求，核对实际 Google Drive 权限和数据处理行为是否与说明一致，确认是否影响现有审核或需重新提交。[Google OAuth 2.0 政策](https://developers.google.com/identity/protocols/oauth2/policies) · [品牌验证指南](https://developers.google.com/identity/protocols/oauth2/production-readiness/brand-verification) · [OAuth 应用验证要求](https://support.google.com/cloud/answer/13464321)
3. 由 Channel3 负责人审阅明确的变更及验证影响。保留两个固定的源码路径和 URL；通过同一构建、发布和回滚检查放行。
