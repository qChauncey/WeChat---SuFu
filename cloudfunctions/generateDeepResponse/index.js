exports.main = async (event) => {
  const { userContent, goals = [] } = event;
  const summary = goals
    .map((g) => `${g.goalName}:${g.isCompleted ? '已完成' : '未完成'}`)
    .join('，');

  return {
    response: `我看过你今天的记录。任务状态是：${summary || '暂无目标'}。\n\n你写下“${userContent.slice(0, 60)}${userContent.length > 60 ? '…' : ''}”，说明你没有逃避现实。完成的部分在巩固身份，未完成的部分也给了明天明确的切口。保持最小可执行动作，因果会继续累积。`
  };
};
