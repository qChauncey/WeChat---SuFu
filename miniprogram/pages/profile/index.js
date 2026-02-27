const { getGoals, archiveGoal, exportJournalText } = require('../../utils/store');

Page({
  data: {
    goals: []
  },

  onShow() {
    this.setData({ goals: getGoals() });
  },

  onArchive(e) {
    archiveGoal(e.currentTarget.dataset.goalid);
    this.setData({ goals: getGoals() });
  },

  onExport() {
    const text = exportJournalText();
    wx.setClipboardData({
      data: text || '暂无可导出的日记',
      success: () => wx.showToast({ title: '已复制', icon: 'success' })
    });
  }
});
