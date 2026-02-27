# 云函数说明

当前提供 3 个云函数入口：

- `generatePersona`: 创建目标时生成 3/4 进度人设。
- `getMicroFeedback`: 打卡后按分类与 streak 输出 30 字以内微反馈。
- `generateDeepResponse`: 结合今日目标完成状态 + 日记文本生成综合复盘。

> 以上为 MVP 默认实现（规则 + 模板），可替换为 DeepSeek/GPT/通义千问等 API。
