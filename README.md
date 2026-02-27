# WeChat---SuFu

微信小程序 **「支援未来（Support the Future）」** MVP 脚手架。

## 已实现
- 极简暗色 UI 框架与页面路由。
- 目标创建页（名称 / 分类 / 周期 + 3/4 人设生成）。
- 首页 Swiper 目标卡片 + 大按钮打卡 + 震动 + 微反馈。
- 今日时空总结输入与综合回信展示。
- 可视化数据页：目标切换、因果热力图、核心指标（Streak/Best/Rate）与信箱归档时间轴。
- 个人页目标归档、因果图谱入口与日记导出（复制到剪贴板）。
- 三个云函数入口（Persona / 微反馈 / 深度回信）。

## 目录
- `miniprogram/`: 小程序前端
- `cloudfunctions/`: 云函数
- `docs/`: 实现说明

## 下一步建议
1. 接入真实云开发数据库（替换 `utils/store.js` 的本地存储模拟）。
2. 接入真实 LLM API（DeepSeek/GPT/通义千问）。
3. 补充音频资源：`/assets/sounds/*.mp3`。
