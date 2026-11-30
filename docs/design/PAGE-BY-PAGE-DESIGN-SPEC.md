# 页面原型与视口计划

本文件描述英语单语产品的页面信息结构和视口检查。Agent 可跨语言查询，但所有页面和标准结果均为英语。高保真执行顺序与交付标准见 [视觉设计执行任务书](VISUAL-DESIGN-EXECUTION-BRIEF.md)。prototype.html 是早期低保真结构稿；当前高保真评审入口为 [DESIGN-SPRINT-01](sprint-01/index.html)，交互状态和截图见 [设计验收报告](DESIGN-REVIEW-REPORT.md)。

| 页面 | 路径建议 | 结构与验收重点 |
|---|---|---|
| TECHAI8 首页 | / | 首屏主行动为 **Create My AI Discovery Prompt**，样板 Passport 和辅助 Discover 为次入口；继续呈现 Story、Agent、创作者和信任披露 |
| AI Discovery | /ai-discovery/ | 自然语言、可选场景与媒体偏好、双范围、英文模板、编辑、复制反馈和清空 |
| WORLDVIEW Discover | /discover/ | 七个目的父场景与子类，搜索、鲜度、视觉/声音/时长筛选，作品卡、选择理由和官方播放入口 |
| Hidden Gems | /hidden-gems/ | Fresh Finds、Hidden Gems、Discovered；入选理由、曝光状态和编辑披露 |
| Video Passport | /video/{slug}/ | 作品、官方播放、八维分析、证据时间线、故事、体验、来源、授权、相关发现和同源 JSON 和 AI Discovery 入口 |
| Creator Stories | /stories/ | 作品封面、创作起点、制作、用户体验、编辑总结和 Passport |
| Creator Profile | /creators/{slug}/ | 授权的创作者资料、作品、故事和频道链接 |
| Creator VIP | /for-creators/ | 样板 Passport、每日两个免费 AI-only 分析、AI-only 与 VIP 差异、拟匹配体验者简介、种子优惠券、付款启动真人体验和故事、US$3.99/US$10 和推荐优惠 |
| Creator Studio | /creator/ 或独立主机 | Dashboard、18+ 账户资格、频道控制权验证、公开视频资格检查、每日免费额度、AI-only 分析和收录、公开授权、额度耗尽、VIP 升级、拟匹配体验者、优惠券核销、付款后生产时间线、采访、故事审核、最终交付、推荐奖励 |
| Contributor Portal | 独立入口 | 18+ 贡献者资格、任务、说明、报酬、同意书、体验表单、授权和提交状态 |
| Agent / Developer | /developers/ | 公开 HTML 和 JSON、未来 REST/MCP、数据字段、来源、授权、更新频率、跨语言 query / 英语结果和可复用视频理解价值 |
| Trust / Methodology | /about/ 等 | 编辑独立、AI、付费委托、研究披露、隐私和版权 |

## 核心视口

| 视口 | 重点 |
|---|---|
| 首页桌面 1440px | 刊头、主作品、发现动作和编辑节奏 |
| 首页手机 390px | 母品牌、标题、主动作、单列作品和移动导航 |
| Passport 桌面 1440px | 封面、资料区、八维、证据侧栏和披露 |
| Passport 手机 390px | 标题、封面、分析、时间码、来源和披露自然单列 |
| Studio 桌面 1440px | 导航、当前订单、下一步动作、报告和账单 |
| VIP 桌面/手机 | 交付内容、价格、限制和 CTA 清晰 |
| Contributor 桌面/手机 | 任务说明、报酬、同意和提交步骤清楚 |

## 视口验收

至少测试 360、390、768、1024、1440、1920px。检查英语文字长度、导航、卡片比例、表格、时间码、键盘焦点、200% 放大和 reduced-motion。对原始非英语标题只检查系统字体 fallback。另用中、日、西等不同语言查询 Agent 检索，确认返回英语内容。正式设计需要截图索引和问题清单。


## 创作者转化

[首页与转化规范](HOMEPAGE-MESSAGING-AND-CREATOR-CONVERSION.md) 维护英语文案、频道门禁、免费额度、AI-only 状态及 VIP 付款前后的页面状态。[产品与商业方案](../product/PRODUCT-AND-BUSINESS-PLAN.md) 维护准入及商业规则。

## 观众页面设计差异

**AI-first 补充待负责人签收。** 播放和设备扩展为后续设计。

| 入口 | 补充状态 |
|---|---|
| 首页 / Discover | 首页导向生成器，辅助 Discover 按使用目的组织父子类和媒体属性。为空时给出相关场景与清空动作。 |
| Passport | 原生播放器点击启动、可读的来源和时间码、Watch on YouTube 回退、加载与失败。播放器边界外放收藏和分享。 |
| 手机到电视 | YouTube 官方打开路径、条件性引导、无可用设备/应用回退及向原页返回。 |
| WORLDVIEW 私人收藏与播放列表（V3） | 保存、移除、重新排序、同步待定/失败、跨设备打开和登录提示。 |
| 继续播放（V3/V4，Pending Validation） | 作品重开、可用时确认时间和来源、位置不可用时从头开始。 |

[设计执行与独立验收](VISUAL-DESIGN-EXECUTION-BRIEF.md#观众体验补充任务)

## DESIGN-SPRINT-01 高保真实现

[首页](sprint-01/index.html)是评审入口。`?page=…` 为本地原型定位，表中的建议路径仍供 R1 实施时使用。

| 页面 | 已设计布局与可演示状态 |
|---|---|
| [首页](sprint-01/index.html) | 刊头、首屏口号和使命、作品图、可信度声明；随后为 Why We Exist、AI、People、Creators、Agents、真实样板、样板 Passport、七步创作者旅程、Agent 接口价值、发现与故事、最终提交入口。桌面图文并排，手机先读使命、动作和可信度声明。 |
| [Discover](sprint-01/index.html?page=discover) | 搜索与六类筛选组合、计数、清空、无结果、示例加载错误及重试。样板的确切发布日期和相对曝光待核验。 |
| [Hidden Gems](sprint-01/index.html?page=gems) | Fresh Finds 展示两部已知样板和可见封面发现理由。Hidden Gems 与 Discovered 包含可导航的空状态。 |
| [Video Passport](sprint-01/index.html?page=passport) | 首屏保留标题、出处、标签、YouTube 与分享。阅读区提供八维折叠项、来源/时间/覆盖/置信/人工复核、候选时间点、体验与创作者故事、原创编辑解读、披露、ChatGPT Search 和相关作品。手机保留同一阅读顺序及非固定章节导航。 |
| [Creator Stories](sprint-01/index.html?page=stories) / [Story](sprint-01/index.html?page=story) | 图文索引、长文、创作起点、制作问题、体验待取得、编辑观察、来源、Passport 和 YouTube。 |
| [Creator Profile](sprint-01/index.html?page=profile) | 第一方频道名称、简述、官方频道、作品与故事。 |
| [Creator VIP](sprint-01/index.html?page=vip) | 样板先行、预览与委托范围、七步旅程、三档价格、编辑独立与最终 CTA。 |
| [Creator Studio](sprint-01/index.html?page=studio) | 工作台首页、频道控制权验证挑战码、已验证状态、公开视频与频道归属预检说明、YouTube URL 提交、每日免费额度、AI-only 预览、VIP 升级、优惠券、付款后生产和交付。手机工作台导航可折叠。 |
| [Creator Referral](sprint-01/index.html?page=referral) | 本地演示链接、待完成、已解锁、已兑换三个样例状态，以及价格、个人信息边界和规则待定项。 |
| [Contributor Portal](sprint-01/index.html?page=contribute) | 任务说明、12–15 分钟和 US$3 拟定样例、必要研究同意、体验与采访问题、独立授权开关、提交后和补偿状态。 |
| [Agent / Developer](sprint-01/index.html?page=agent) | 本地查询、四种语言输入示例、英文 JSON、空结果、REST 路径及 MCP 工具路线、来源和授权。英文界面完全一致。 |
| [Trust / Methodology](sprint-01/index.html?page=trust) | 目录跳转至方法、编辑独立、AI、研究、委托、隐私、条款、版权与联系。政策文案与公开联系渠道待签核。 |
| [A/B/C 品牌评审](sprint-01/index.html?page=brand) | 黑白及反白、16/32px、独立符号、刊头、Passport 署名、Studio 导航和非英语原始字符的系统回退。 |

截图、已验证场景和待签收事项见[设计验收报告](DESIGN-REVIEW-REPORT.md)。
