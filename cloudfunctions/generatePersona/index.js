exports.main = async (event) => {
  const { goalName, goalCategory, duration } = event;
  const categoryLabel = {
    addition: '能力增长',
    subtraction: '摆脱依赖',
    project: '里程碑推进'
  }[goalCategory] || '稳定执行';

  return {
    persona: `我已经完成了${goalName}的大约四分之三。过去${duration}里，我靠可重复的日程推进自己，重点在${categoryLabel}。我仍会疲惫，但不再和情绪谈判，而是用行动对齐结果。`
  };
};
