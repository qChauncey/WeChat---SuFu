const { addGoal, getActiveGoals } = require('../../utils/store');

Page({
  data: {
    goalName: '',
    goalCategory: 'addition',
    duration: '3个月',
    durations: ['3个月', '半年', '1年'],
    loading: false,
    welcomeText: ''
  },

  onGoalNameInput(e) {
    this.setData({ goalName: e.detail.value.trim() });
  },

  onCategoryChange(e) {
    this.setData({ goalCategory: e.detail.value });
  },

  onDurationChange(e) {
    this.setData({ duration: this.data.durations[e.detail.value] });
  },

  async submitGoal() {
    const { goalName, goalCategory, duration } = this.data;
    if (!goalName) {
      wx.showToast({ title: '请填写目标名称', icon: 'none' });
      return;
    }

    this.setData({ loading: true, welcomeText: '' });
    try {
      const app = getApp();
      const activeCount = getActiveGoals().length;
      const defaultMax = app.globalData.defaultMaxGoals;
      const hardCap = app.globalData.maxGoalCap;

      if (activeCount >= hardCap) {
        wx.showToast({ title: `最多仅支持${hardCap}个并行目标`, icon: 'none' });
        return;
      }

      if (activeCount >= defaultMax) {
        wx.showToast({ title: `当前默认建议并行${defaultMax}个目标`, icon: 'none' });
      }

      const response = await wx.cloud.callFunction({
        name: 'generatePersona',
        data: { goalName, goalCategory, duration }
      });

      const persona = response?.result?.persona || '我已经走过了大半路程，日常执行稳定而克制。';
      addGoal({ goalName, goalCategory, duration, persona_3_quarter: persona });
      this.setData({
        welcomeText: `连接成功：${persona}`,
        goalName: ''
      });
      wx.showToast({ title: '目标已创建', icon: 'success' });
    } catch (err) {
      wx.showToast({ title: '创建失败，请检查云函数', icon: 'none' });
      console.error(err);
    } finally {
      this.setData({ loading: false });
    }
  }
});
