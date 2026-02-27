# 支援未来（Support the Future）MVP 实现说明

## 页面与模块映射
- Onboarding: `miniprogram/pages/onboarding`
- Home（Swiper + 打卡 + 深度复盘）: `miniprogram/pages/home`
- Data（因果热力图 + 指标 + 信箱归档）: `miniprogram/pages/data`
- Profile（管理 + 导出）: `miniprogram/pages/profile`

## 数据模型（对应云开发 NoSQL）
- `Users`: `_id`, `maxGoalsAllowed`, `createdAt`
- `Goals`: `_id`, `userId`, `goalName`, `goalCategory`, `duration`, `persona_3_quarter`, `status`, `createdAt`
- `Checkins`: `_id`, `goalId`, `userId`, `date`, `isCompleted`, `createdAt`
- `Journals`: `_id`, `userId`, `date`, `userContent`, `aiResponse`, `createdAt`

> MVP 中，前端通过 `miniprogram/utils/store.js` 进行本地存储模拟，便于先完成交互闭环。

## AI 接入点
- `cloudfunctions/generatePersona`
- `cloudfunctions/getMicroFeedback`
- `cloudfunctions/generateDeepResponse`

可将三者替换为实际模型 API 调用，保持输入输出协议不变。
