# 工程验证入口

## 当前仓库

在规范工作区执行 [隔离构建与 Channel3 检查](../../DEPLOYMENT.md#本地隔离构建)。使用 Hugo Extended 0.148.2 和 Blowfish v2.89.1，从新目录生成产物。回归三语历史 sitemap、既有文章路由、两个独立 OAuth 页面和已登记的历史 URL。新 WORLDVIEW 页面使用英语和规范 URL。Preview 禁索引，关闭站方旧 Analytics 和 AdSense，保留官方播放器行为。生产与回滚验收分别按 [Channel3 保护](CHANNEL3-OAUTH-PROTECTION.md) 执行。

验证原型先在仓库根目录启动 [本地服务](../design/DESIGN-REVIEW-REPORT.md#本地预览)，再按报告运行 [verify.cjs](../design/sprint-01/verify.cjs)。默认执行交互与布局。用 `TECHAI8_AXE` 指定已安装的 axe-core 4.10.3 脚本以加入无障碍回归。截图捕获需要独立执行 `--capture`，常规验证保留已截取的评审资产。

文档验收覆盖第一方 Markdown 链接、相对路径、锚点、原型路由、截图和脚本。以仓库路径和构建产物作为本地目标，动态原型用浏览器验证。外部权威来源检查最终 HTTP 响应及内容。历史源正文按 Git 对象逐字节校验，归档链接以历史语境解释。保留真实失败和预计路径，与现行文档链接分别记录。[本轮证据](../upgrade/DOCUMENTATION-BASELINE-REVIEW.md)

## AI-first 本地垂直切片

从仓库根目录执行 `./scripts/preview-worldview.sh`。使用独立构建产物，打开 [首页](http://127.0.0.1:8788/)、[生成器](http://127.0.0.1:8788/ai-discovery/)、[Passport](http://127.0.0.1:8788/video/northern-lights/)、[JSON](http://127.0.0.1:8788/video/northern-lights/index.json)、[Story](http://127.0.0.1:8788/stories/northern-lights/)、[Discover](http://127.0.0.1:8788/discover/) 或 [For Agents](http://127.0.0.1:8788/developers/)。同时启动原型 HTTP 服务时，打开 [独立提示词评审稿](http://127.0.0.1:8787/ai-first/?page=prompt)。

测试依赖只装在忽略的工作目录。第二终端运行测试。Mac 使用已有 Chrome，以及 Codex 随附的 Playwright。可通过 `TECHAI8_CHROME`、`TECHAI8_AXE` 指定本机位置。

```sh
npm install --prefix .worldview-work/qa --no-save --no-package-lock --ignore-scripts --no-audit --no-fund \
  axe-core@4.10.3 ajv@8.17.1 ajv-formats@3.0.1
NODE_PATH="$PWD/.worldview-work/qa/node_modules:/Applications/ChatGPT.app/Contents/Resources/cua_node/lib/node_modules" \
  node scripts/verify-worldview.cjs
NODE_PATH="$PWD/.worldview-work/qa/node_modules" \
  node scripts/check-worldview-passport.cjs
python3 scripts/probe-antigravity-acp.py /Users/xbbhome/.gemini/bin/agy
```

JSON 检查器可加构建产物的 `video/northern-lights/index.json` 路径以检查源数据逐字段一致。浏览器脚本会读取同源 JSON 与 HTML 实测。可设置 `TECHAI8_SCREENSHOTS` 至新目录，生成独立 WebP；原 72 张始终保留。

### 本轮实测结果

| 项目 | 2026-12-01 实际证据 |
|---|---|
| A · 文档 | 产品、设计、工程和路线图按 AI-first、辅助 Discover、单版英语 UI 与提示词模板、独立编辑和内部分析边界对齐；297 处相对链接/锚点通过。 |
| B · 生成器 | 本地 Hugo 和独立原型均通过空输入、仅文本、仅场景、多条件、英语模板及原样保留的非英语自由输入、双范围、可编辑输出、真实浏览器剪贴板成功、模拟拒绝和键盘清空。无登录，交互期间零网络请求、无浏览器持久化。 |
| C · Passport | JSON Schema 2020-12、人工构造的已评估分支以及 11 条拒绝分支通过。构建 JSON 与源文件一致；浏览器核对 H1、八维、证据来源、披露、canonical、MIME 和 Story 往返。真实样板为元数据优先，八项未评估。 |
| D · Antigravity | Mac CLI 1.5.20 的隔离 ACP v1 握手实测通过。没有材料通过实际长视频入参预检；模型回合、覆盖和二次视听 QA 尚待验证。 [取证与运行流程](ANTIGRAVITY-VIDEO-PILOT.md) |
| E · Hugo 与前端 | Hugo Extended 0.148.2 / Blowfish v2.89.1。默认产物与初始 145 个文件逐字节相同。隔离切片 EN 46 / zh-Hant 33 / JA 35 页。15 个历史及 sitemap 路径 200、6 个预期 404；Channel3 两份源码与构建产物逐字节一致，两个生产 URL 直连 GET 200。新页 48 个响应组合、16 个 axe A/AA 扫描、8 个 200% 文本检查。原 Sprint 01 另通过 192 个布局、17 个 axe 移动页面与 6 个文字放大检查。 |
| F · 人工平台 | 生产 Discover/Passport/Story GET 404。4 平台 × 5 场景 × 2 组，共 40 个 Not Tested。 [人工方案与记录](EXTERNAL-AI-DISCOVERY-TEST.md) |
| G · 发行范围 | WORLDVIEW 布局和内容仅由 `--environment worldview` 挂载，loopback 基址、禁索引、关闭旧站 GA 和 AdSense。自指发布 canonical 和英文 sitemap 结构本地已验证；公开索引与 VideoObject 播放资格待发布审批及源资料核实。Hugo 既有 `lang` 弃用提示保留。 |

## 观众里程碑验收

下列为开发验收，当前状态见 [Viewer V1–V4](../ROADMAP.md#viewer-experience-v1v4)。

| 阶段 | 应记录的证据 |
|---|---|
| V1 场景 | 七个父类，可读英语标签，子类归并、筛选组合、无结果与键盘可用。使用样板核对场景理由、时间与置信度。 |
| V2 官方播放 | 用桌面 Chrome、桌面 Safari、Android Chrome、iOS Safari 及平板验证用户主动播放、适当 viewport、Referer/来源、原生控件和官方回退。测试禁嵌、不可访问、网断、同意与未知广告状态。核对广告、链接、控件和标题是否可见，结果不依赖一定投放广告。 |
| V3 收藏与恢复 | 两个设备登录、添加/删除、重新排序、偏好、离线重试、会话失效和数据删除。两个账户隔离。位置另测 iframe 事件、退出/重入、广告、可恢复误差、同意和禁用路径。外部 YouTube 的观看和位置视为未知。 |
| V4 电视 | 记录实际系统、app、接收设备、连接、账号及权限。测试官方 YouTube 的投送或电视码、支持时 AirPlay、未连接/不可用/中断及回退。标明哪些组合实测能转移播放和位置。 |

测试范围应注明模拟、浏览器实测、真机和线上回归，形成场景、步骤、预期、实际、证据与负责人批准记录。

## 创作者与生产门槛

R2/R3 必须覆盖用两个独立账户验证同频道，第二频道绑定被拒绝，挑战码过期与限流，所有不合格视频零扣额度，已公开结束直播回放的单独判定，UTC 切日，共享额度并发，同视频跨账户/跨日期幂等，处理前失败释放、开始后只扣一次及成本熔断。AI-only 与 VIP 明确区分人类资料、公开授权和模型 scope。正式处理须达到 [生产 AI 门槛](DEVELOPMENT-AND-DEPLOYMENT-PLAN.md#510a-youtube-媒体获取gemini-url-分析与-api-数据政策门禁)，通过后仍需记录负责人批准的预算、使用范围与实际证据。
