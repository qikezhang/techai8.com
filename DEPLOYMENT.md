# TECHAI8 部署与发布

生产域名为 [techai8.com](https://techai8.com/)，由 Cloudflare Pages 项目 `techai8-com` 托管。GitHub `qikezhang/techai8.com` 的 `3732473` 存在 Cloudflare Pages App 成功检查。仓库无根级 GitHub Actions workflow。观察到的链路和控制台待确认项见 [部署审计](docs/upgrade/DEPLOYMENT-AUDIT.md)。

## 本地隔离构建

使用 Hugo Extended 0.148.2、Node.js 22 或更新版本，以及已固定的 Blowfish 子模块。在规范工作区根目录执行。

```sh
git submodule update --init --recursive
BUILD_DIR="$(mktemp -d)"
HUGO_RESOURCEDIR="$BUILD_DIR/resources" ./build.sh "$BUILD_DIR/site" \
  --minify --noBuildLock --cacheDir "$BUILD_DIR/cache" --printPathWarnings
./scripts/check-channel3.sh build "$BUILD_DIR/site"
```

`build.sh` 构建后检查两个 Channel3 静态文件。常规验证使用新目录，避免已有 `public/` 内容影响结果。使用锁定的 npm 依赖生成 Creator Studio 的同源脚本。Cloudflare Preview 使用 `preview` 环境，构建为整站添加禁索引响应头。直接运行 Hugo 的任何流程也必须执行 Channel3 构建检查。

## 预览与生产门槛

1. 负责人在 Cloudflare Pages 核对 Git 连接、生产分支、部署触发、构建命令、输出目录、Hugo 版本、变量名称和回滚候选。未确认的账号配置按 **Pending Validation** 记录。
2. 文档分支评审如需跳过 Pages 自动部署，在提交主题开头使用官方 `[CF-Pages-Skip]`。正式远程预览需确认 Preview/Production 隔离及允许的分支，禁索引并关闭旧站 Analytics 和 AdSense。付费、OAuth 回调和密钥环境与生产隔离。 [Cloudflare Pages 跳过构建规则](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/#skipping-a-build-via-a-commit-message)
3. 在预览验收英语 WORLDVIEW、现有历史 URL、Sitemap、robots、性能和无障碍。生产发布须单独取得负责人明确批准。保留 SHA、Pages deployment ID、构建日志、验收和回滚目标。
4. 每次放行和回滚验收验证两个 Channel3 URL 直接 GET 200。先验证已批准的候选部署，再验证生产。下列候选是曾通过检查的公开产物。选择之前仍须核对其当前可用性和生产回滚资格。 [Channel3 保护](docs/engineering/CHANNEL3-OAUTH-PROTECTION.md) · [回滚证据与步骤](docs/upgrade/DEPLOYMENT-AUDIT.md#回滚基线)

```sh
./scripts/check-channel3.sh http https://0ea65969.techai8-com.pages.dev
./scripts/check-channel3.sh http
```

远程回滚须经批准，在 Pages 选定已核验的合格生产版本。恢复后复核主页、历史 URL、Sitemap、robots 和两个精确 OAuth 路径。真实密钥只进入批准的密钥环境。在引入任何真实密钥之前补齐 `.env` / `.env.*` ignore。

Creator Studio Beta 的测试、部署配置及未通过的发布门槛见 [Creator Studio Beta 发布记录](docs/engineering/CREATOR-STUDIO-BETA-RELEASE.md)。
