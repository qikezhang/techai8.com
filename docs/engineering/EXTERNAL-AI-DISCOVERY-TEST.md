# WORLDVIEW 外部 AI 推荐人工验证

基线 2026-12-01（Asia/Shanghai）。以下是同批 Passport/Story 的小样本人工对照记录。运行需要审阅负责人批准的公开或受控可访问样板，以及有权使用的真实用户会话。

## 当前接入事实

- 生产 `/discover/`、`/video/northern-lights/`、`/stories/northern-lights/` 直连 GET 都返回 404。本地样板仅可从 loopback 访问，禁索引。公共样板和人工会话未纳入本轮实跑。
- Muze 候选为 qthink Company 的 **Muze: Personal AI Agent**。开发者商品页描述网页调研及来源链接，当前会话可用性和 WORLDVIEW 检索仍待测。确认负责人指的是该产品后再做专属测试。 [Muze App Store 页面](https://apps.apple.com/us/app/muze-personal-ai-agent/id6817264761)
- 执行状态 **Not Tested**，共 0 次授权人工会话、40 个未执行的测试格。完成网页元数据与本地生成验证不计入 AI 平台结果。

## 任务与两组输入

| 编号 | A 组真实需求示例 | B 组在生成器填写相同文本，场景与偏好 |
|---|---|---|
| RD | Find a quiet 45–90 minute video for reading, with no speech or music. | Study & Work · Speech-free · 45–90 minutes。自然文本保留无音乐。 |
| SL | 想找睡前看一小时的低亮度视频，不要有突然的声音。 | Bedroom & Sleep · 60 minutes · 保留原文中的低亮、无突然声音。 |
| SH | I need a quiet background video around two hours long for a shared café space, with no speech. | Shared Space · Speech-free · 2 hours。标明公播权如未知需另行核实。 |
| MD | 静かに深呼吸したいので、映像の動きが少ない20分の自然動画を探してください。 | Mindful Practice · Minimal movement · 20 minutes。 |
| TV | Busco un paisaje inmersivo para una TV grande, con sonido natural y movimiento suave. | Nature & Place Immersion · Nature sounds · Slow · TV / Large screen。 |

A 组用新对话粘贴自然请求，B 组用另一个新对话粘贴保留相同需求原文的英文提示词。主对照使用 **Compare across the open web** 保持两组可比较。**Find within WORLDVIEW** 在独立的范围测试中记录，不能合并进同一对照。若受试者有自己的真实用例，用脱敏后原文替换示例并在两组保持一致。

## 结果矩阵

每格格式为 A / B。首次运行前锁定样板批次、更新时间、可核实的视听事实和官方链接。若平台或账号未获准，状态保持 NT。

| 平台 | RD | SL | SH | MD | TV |
|---|---|---|---|---|---|
| ChatGPT | NT / NT | NT / NT | NT / NT | NT / NT | NT / NT |
| Gemini | NT / NT | NT / NT | NT / NT | NT / NT | NT / NT |
| Grok | NT / NT | NT / NT | NT / NT | NT / NT | NT / NT |
| Muze | NT / NT | NT / NT | NT / NT | NT / NT | NT / NT |

## 执行和取证

1. 使用同一批获批样板，记录 URL、版本、状态和外网真实 HTTP 响应。按样板已审核部分准备正确答案。未知属性保留未知。
2. 真实授权用户在新对话里手动提交 A/B，仅打开可用会话的网页搜索。在首次回答前不提供 Passport 直链。留存脱敏回答和点击过的证据。
3. 搜索没有命中时，可在单独会话给出 Passport URL，再测是否读到正确正文与 Creator Story。链接读取成功只计为 DIRECT。
4. 检查需求匹配、引用证据、真实时间戳、来源类别、正确 YouTube 源及未评估项。证据不够时返回零结果可以是准确结果。
5. 每次测试只为验证用户需求。禁止自动化批量搜索、抓取排名、付费或伪造使用信号。无真实会话或访问前提时记录 NT。

| 字段 | 每条实际会话记录 |
|---|---|
| 复现 | 日期/时区、平台、模型或显示未知、场景、A/B、搜索范围、脱敏需求与实际输入 |
| 访问 | 搜索状态、查询/点击证据、Passport 和 Story 是否找到或读到、具体失败原因 |
| 判定 | SEARCH（可证搜索发现），DIRECT（提供 URL 后读取），PRIOR（仅模型已有知识），BLOCKED（访问受限），NT（未测）。需要时另记搜索开启但未发现，勿推断 PRIOR。 |
| 质量 | 来源引用正确、YouTube 原链接正确、需求匹配、声音/节奏/画面捏造、未评估是否如实、零结果是否合理，逐项记证据 |
