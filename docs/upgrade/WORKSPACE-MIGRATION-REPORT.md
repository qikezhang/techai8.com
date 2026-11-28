# TECHAI8 工作区迁移记录

> Phase 0 历史快照。当前阶段和执行要求见 [项目状态](../../PROJECT-STATUS.md) 与 [权威索引](../PROJECT-SPECIFICATIONS.md)。

- 日期：2026-11-27
- 状态：迁移完成
- 规范工作区：/Volumes/xbb-home/github/techai8.com
- GitHub remote：https://github.com/qikezhang/techai8.com.git

## 1. 迁移结果

- 活动工作区位于外置硬盘。
- 旧路径 /Users/xbbhome/Documents/GitHub/techai8.com 是指向规范工作区的符号链接。
- 外置卷为 APFS，可读写。
- Codex / Antigravity 应直接打开规范工作区。

## 2. 备份状态

用户已明确要求删除迁移时创建的两份重复备份，现均已删除：

- 内置盘旧工作区备份。
- 外置盘迁移前副本。

不要依赖这两份本地备份。GitHub 已提交历史可用于已提交代码的版本回溯；当前未提交文档需在审阅后单独提交。

## 3. Git 与构建

- 基线分支 main。
- 基线提交 3732473。
- Blowfish submodule：a1a29be725cd35dc0946f8a67eac0f83663283f7（v2.89.1）。
- Hugo Extended 0.148.2。
- 英文 35 页、繁中 33 页、日文 35 页。
- Channel3 两个静态文件保留并通过构建检查。

## 4. 必须保留的页面

- static/channel3/index.html
- static/channel3/privacy/index.html

当前生产 URL：

- https://techai8.com/channel3/
- https://techai8.com/channel3/privacy/

两个页面属于独立 Google OAuth 应用，不属于 WORLDVIEW 的可删除旧内容。

## 5. 当前规范文档入口

- docs/README.md
- docs/PROJECT-SPECIFICATIONS.md
- docs/product/PRODUCT-AND-BUSINESS-PLAN.md
- docs/engineering/DEVELOPMENT-AND-DEPLOYMENT-PLAN.md
- docs/operations/COLD-START-OPERATIONS-PLAN.md
- docs/design/VISUAL-DESIGN-PLAN.md
- docs/design/VISUAL-DESIGN-EXECUTION-BRIEF.md
- docs/upgrade/PROJECT-UPGRADE-AND-ARCHIVE-PLAN.md

## 6. 后续使用要求

- 外置硬盘必须保持连接并正常挂载。
- 不要在内置盘重新克隆第二份活动工作区。
- 如果外置卷未挂载，停止写操作。
- 旧路径只作为兼容符号链接。
- 所有开发在独立分支进行；不得未经批准推送 main 或部署生产。
