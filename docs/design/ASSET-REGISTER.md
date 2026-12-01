# DESIGN-SPRINT-01 素材台账

核对日期为 2026-11-28（Asia/Shanghai）。素材用于本地负责人评审。第一方频道与试点材料范围以[冷启动运营计划](../operations/COLD-START-OPERATIONS-PLAN.md)第 2 节为依据。公开投放、社交图、裁切和 API 素材再分发需逐项确认。

| 资产 ID / 文件 | 作者与原始来源 | 处理和版位 | Alt / 状态 |
|---|---|---|---|
| `PILOT-A-COVER` · `countryside-640.webp`、`countryside-1280.webp` | A Living Reverie of Nature，`S2DIbEwcqyc`，YouTube 无文字静态缩略图。源图时间码未知。[缩略图](https://i.ytimg.com/vi/S2DIbEwcqyc/maxres1.jpg) | 640×360、1280×720 WebP，约 42/118 KiB。保留 16:9，首页、VIP、Discover、Passport、Story 与频道页使用。 | “Source thumbnail with a starry mountain valley, waterfalls and a firelit room.” 仅限本地评审。 |
| `PILOT-B-COVER` · `northern-640.webp`、`northern-1280.webp` | A Living Reverie of Nature，`8Ldj86ZIUT0`，YouTube 无文字静态缩略图。源图时间码未知。[缩略图](https://i.ytimg.com/vi/8Ldj86ZIUT0/maxres1.jpg) | 640×360、1280×720 WebP，约 44/128 KiB。保留 16:9，Discover、Passport、Story 与频道页使用。 | “Source thumbnail showing an aurora, icy coastline, waterfalls and a fireplace.” 仅限本地评审。 |
| `TYPE-INSTRUMENT` · `instrument-serif.woff2`、`instrument-serif-italic.woff2` | Instrument Serif Project Authors，2022。Google Fonts 的拉丁字形发布版，SIL OFL 1.1。[字体源码与许可](https://github.com/google/fonts/tree/main/ofl/instrumentserif) | 每个约 15 KiB，随原型自托管，完整[许可证](sprint-01/assets/instrument-serif-OFL.txt)随附。 | 英文编辑标题，非拉丁字形由系统回退。 |
| `MARK-A/B/C` · `style.css` | 本轮设计候选，CSS 几何。 | 黑白、反白、16px、32px、Passport 封面署名和 Studio 导航版。 | 图形在有字标处为装饰。最终形态与商标相似性待审。 |
| `CAPTURE-01` · `screenshots/*.webp` | 本地原型截图，Chromium。 | 1440/390px 全页与 360–1920px 首屏。保留页面中的首方和样例说明。 | 截图继承每项素材的本地评审使用范围。 |

## 元数据来源与缺口

| 作品 | 2026-11-28 可证实 | 后续需补 |
|---|---|---|
| Scottish Starlit Countryside | YouTube oEmbed HTTP 200，原始标题 `Find Your Quiet Place 🌙 \| 4K Starry Countryside Ambience for Sleep & Reading (3.5 Hours)`，作者 A Living Reverie of Nature，官方缩略图 HTTP 200。[原视频](https://www.youtube.com/watch?v=S2DIbEwcqyc) | YouTube Studio 核实确切时长、发布日期、公开与嵌入状态、曝光和授权范围。 |
| Northern Lights | YouTube oEmbed HTTP 200，原始标题 `Let the World Slow Down 🌌 \| 4K Northern Lights & Ocean Ambience (3.5 Hours)`，同一作者，官方缩略图 HTTP 200。[原视频](https://www.youtube.com/watch?v=8Ldj86ZIUT0) | 同上。 |

无登录 watch 页的 HTTP 状态为 200，但响应中的播放器状态为 `LOGIN_REQUIRED`。oEmbed 含 iframe 描述。两类结果支持来源元数据核对，播放、嵌入可用性与原视频语言仍待 Studio 核验。`3.5 hours` 仅按原始标题呈现。未取得时间码对应素材、创作者采访、贡献者公开资料与研究引文。仅抓取静态图片和页面元数据。

第一方素材的授权联系人为频道负责人。正式授权日期、有效期、允许裁切、公开/分享/API 范围与撤回联系人在 O1 补齐。撤回时先更新素材登记，并替换原型和截图中的对应素材。未来公开副本由发布及撤回流程更新。
