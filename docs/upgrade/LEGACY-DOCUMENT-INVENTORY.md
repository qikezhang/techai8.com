# 主仓库旧文档与历史资产清单

- 基线：3732473
- 归档日期：2026-11-27
- 范围：仅限 qikezhang/techai8.com 主仓库

## 1. 已归档的旧根目录文档

以下六份旧科技媒体文档已移动到 docs/archive/legacy-tech-media-2025/。加上静态图片目录说明，共七份。正文保持原始 Git 字节，只有顶部一份归档标记，文件含来源和当前替代链接。历史指针只可追溯。校验方法见 [归档清单](../archive/legacy-tech-media-2025/ARCHIVE-MANIFEST.md)。

| 原路径 | 来源提交 | 新归档路径 | 处理 |
|---|---|---|---|
| README.md | f4cf032 | docs/archive/legacy-tech-media-2025/README.md | 已由新根 README 取代 |
| DEPLOYMENT.md | 19374b7 | docs/archive/legacy-tech-media-2025/DEPLOYMENT.md | 已由新部署说明和部署审计取代 |
| PROJECT-STATUS.md | 19374b7 | docs/archive/legacy-tech-media-2025/PROJECT-STATUS.md | 已由新项目状态取代 |
| TECHAI8-INTEGRATION-SUMMARY.md | f4cf032 | docs/archive/legacy-tech-media-2025/TECHAI8-INTEGRATION-SUMMARY.md | 历史整合记录 |
| LANGUAGE-CLEANUP-SUMMARY.md | f4cf032 | docs/archive/legacy-tech-media-2025/LANGUAGE-CLEANUP-SUMMARY.md | 历史多语言配置记录 |
| IMAGE-GUIDE.md | e1a9681 | docs/archive/legacy-tech-media-2025/IMAGE-GUIDE.md | 有效图片原则已吸收至新艺术指导 |
| static/img/posts/ai-image-generation-guide/README.md | e1a9681 | docs/archive/legacy-tech-media-2025/STATIC-IMAGE-DIRECTORY-README.md | 旧静态目录说明，示例图片路径并非真实文件 |

## 2. 仍保留的历史代码和资产

| 路径 | 当前处理 |
|---|---|
| content/ 下现有文章和三语页面 | 保留，R1 做 URL 和内容回归 |
| static/img/ | 保留，使用前核实素材来源、权利和引用 |
| data/topics.yaml、data/media_map.json | 保留，复用前核实数据用途 |
| layouts/ 下旧 shortcodes | 先核对使用情况，再决定迁移或移除 |
| themes/mainroad/ | 旧主题目录，当前未启用；先核对 git 历史和依赖再决定是否清理 |
| create-comparison-chart.html | 保留，确认是否有外部引用后再决定去留 |
| static/img/posts/ai-image-generation-guide/README.md | 已移动至 docs/archive/legacy-tech-media-2025/STATIC-IMAGE-DIRECTORY-README.md；其中图片路径是示例占位，不是实际资源 |

## 3. 必须保留的公开 URL

| URL | 当前证据 | 要求 |
|---|---|---|
| /、/zh-hant/、/ja/、/en/ | Phase 0 实测 | 保留语言入口和兼容别名 |
| /about/、/zh-hant/about/、/ja/about/ | Sitemap 和公开响应 | 改版时保留或明确迁移 |
| /news/openai-gpt4-turbo-update/ | HTTP 200 | 保留旧文章 URL |
| /zh-hant/guides/ai-productivity-workflow/ | HTTP 200 | 保留旧文章 URL |
| /ja/reviews/apple-vision-pro-review/ | HTTP 200 | 保留旧文章 URL |
| /channel3/ | HTTP 200 | 独立 OAuth 资产，永久保护 |
| /channel3/privacy/ | HTTP 200 | 独立 OAuth 资产，永久保护 |

## 4. 已退役的旧文章 URL

以下四个旧路径在 Phase 0 检查中返回 404，源码已在历史提交中移出内容树：

- /post/welcome/
- /post/chatgpt-tips/
- /post/machine-learning-basics/
- /post/ai-image-generation-guide/

若有历史流量或外链且内容权利完整，应评估恢复原文或设置等价 301。没有等价目标时，保持 404/410 也比统一跳转首页更合适。任何处理需先核查 Search Console 和历史链接。

## 5. Channel3 特别保护

提交 06b1e3f（2026-09-24）在 content/ 引入 Channel3 说明。3732473 将其改为当前两个固定静态路径。它们不属于 WORLDVIEW 的旧内容清理范围。详细规则见 docs/engineering/CHANNEL3-OAUTH-PROTECTION.md。

## 6. 现有繁中/日文历史 URL 处理原则

现有 /zh-hant/ 和 /ja/ 内容属于旧网站历史资产。WORLDVIEW 不新增多语言版本，但在完成 Search Console、外链和等价目标审计前，不删除这些 URL、不关闭旧语言路由，也不批量重定向到英语首页。每个 URL 的保留、301 或 410 需单独记录并由负责人批准。

## 7. 归档完成状态

六份旧根目录文档与一份图片目录说明已完成归档和核验。根 README、PROJECT-STATUS 和 DEPLOYMENT 已替换为当前 TECHAI8 / WORLDVIEW 文档入口。所有当前开发应遵循 docs/PROJECT-SPECIFICATIONS.md。
