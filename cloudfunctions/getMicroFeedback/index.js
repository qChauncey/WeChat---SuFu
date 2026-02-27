const rulePool = {
  addition: ['动作在变熟练，继续。', '今天的加法，明天会复利。', '平台期正常，你在穿越它。'],
  subtraction: ['少一次妥协，多一点轻松。', '诱惑会来，但你更稳。', '你在把控制权拿回来。'],
  project: ['里程碑前最枯燥，也最关键。', '收尾虽繁琐，但进度真实。', '每次提交，都在逼近完成。']
};

exports.main = async (event) => {
  const { goalCategory, streak = 1 } = event;
  const items = rulePool[goalCategory] || ['继续行动，结果会说话。'];
  const selected = items[(streak - 1) % items.length];

  return {
    feedback: `${selected}`.slice(0, 30)
  };
};
