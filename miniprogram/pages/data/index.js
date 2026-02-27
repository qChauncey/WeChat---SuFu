const { getActiveGoals, getCheckinsByGoal, getJournals } = require('../../utils/store');

function formatDate(date) {
  return date.toISOString().slice(0, 10);
}

Page({
  data: {
    goals: [],
    currentGoalId: '',
    heatmapRows: [],
    hoverText: '',
    metrics: { streak: 0, best: 0, rate: '0%' },
    archives: []
  },

  onShow() {
    const goals = getActiveGoals();
    const currentGoalId = this.data.currentGoalId || (goals[0] && goals[0]._id) || '';
    this.setData({ goals, currentGoalId });
    this.rebuild(currentGoalId);
  },

  onSwitchGoal(e) {
    const { goalid } = e.currentTarget.dataset;
    this.setData({ currentGoalId: goalid, hoverText: '' });
    this.rebuild(goalid);
  },

  rebuild(goalId) {
    const goal = this.data.goals.find((item) => item._id === goalId);
    if (!goal) {
      this.setData({ heatmapRows: [], metrics: { streak: 0, best: 0, rate: '0%' }, archives: [] });
      return;
    }

    const checkins = getCheckinsByGoal(goalId);
    const doneSet = new Set(checkins.filter((c) => c.isCompleted).map((c) => c.date));
    const journals = getJournals();

    const days = [];
    const now = new Date();
    for (let i = 83; i >= 0; i -= 1) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const day = formatDate(d);
      days.push({
        date: day,
        state: doneSet.has(day) ? 'done' : 'miss'
      });
    }

    const heatmapRows = [];
    for (let i = 0; i < days.length; i += 7) {
      heatmapRows.push(days.slice(i, i + 7));
    }

    const created = new Date(goal.createdAt || Date.now());
    const totalDays = Math.max(1, Math.floor((Date.now() - created.getTime()) / (24 * 3600 * 1000)) + 1);
    const successDays = doneSet.size;
    const rate = `${Math.round((successDays / totalDays) * 100)}%`;

    const archives = journals
      .filter((j) => j.aiResponse)
      .sort((a, b) => (a.date < b.date ? 1 : -1))
      .map((j) => ({
        ...j,
        preview: `${j.userContent.slice(0, 22)}${j.userContent.length > 22 ? '…' : ''}`,
        expanded: false
      }));

    this.setData({
      heatmapRows,
      metrics: {
        streak: goal.streak || 0,
        best: goal.bestStreak || goal.streak || 0,
        rate
      },
      archives
    });
  },

  onTapCell(e) {
    const { date } = e.currentTarget.dataset;
    const journals = getJournals();
    const journal = journals.find((j) => j.date === date);
    const preview = journal ? `｜日记：${journal.userContent.slice(0, 14)}${journal.userContent.length > 14 ? '…' : ''}` : '';
    this.setData({ hoverText: `${date}${preview}` });
  },

  toggleArchive(e) {
    const { id } = e.currentTarget.dataset;
    const archives = this.data.archives.map((item) => {
      if (item._id !== id) return item;
      return { ...item, expanded: !item.expanded };
    });
    this.setData({ archives });
  }
});
