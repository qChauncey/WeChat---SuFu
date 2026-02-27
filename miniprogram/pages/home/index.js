const { getGoals, completeCheckin, saveJournal } = require('../../utils/store');

Page({
  data: {
    goals: [],
    currentIndex: 0,
    journalText: '',
    deepResponse: '',
    journalLoading: false
  },

  onShow() {
    this.reloadGoals();
  },

  reloadGoals() {
    this.setData({ goals: getGoals().filter((g) => g.status === 'active') });
  },

  onSwiperChange(e) {
    this.setData({ currentIndex: e.detail.current });
  },

  onJournalInput(e) {
    this.setData({ journalText: e.detail.value });
  },

  async onCheckin(e) {
    const { goalid, category } = e.currentTarget.dataset;
    const target = this.data.goals.find((g) => g._id === goalid);
    if (!target || target.completedToday) return;

    wx.vibrateShort();
    this.playCategorySound(category);

    const streak = target.streak + 1;
    let feedback = '今日动作有效，继续保持。';

    try {
      const response = await wx.cloud.callFunction({
        name: 'getMicroFeedback',
        data: { goalCategory: category, streak }
      });
      feedback = response?.result?.feedback || feedback;
    } catch (err) {
      console.error(err);
    }

    completeCheckin(goalid, feedback);
    this.reloadGoals();
  },

  playCategorySound(category) {
    const soundMap = {
      addition: '/assets/sounds/stamp.mp3',
      subtraction: '/assets/sounds/drop.mp3',
      project: '/assets/sounds/typewriter.mp3'
    };
    const src = soundMap[category];
    if (!src) return;
    const audio = wx.createInnerAudioContext();
    audio.src = src;
    audio.play();
  },

  async onSendJournal() {
    if (!this.data.journalText.trim()) {
      wx.showToast({ title: '请输入内容', icon: 'none' });
      return;
    }

    this.setData({ journalLoading: true, deepResponse: '' });
    try {
      const goals = this.data.goals.map((g) => ({
        goalName: g.goalName,
        persona_3_quarter: g.persona_3_quarter,
        isCompleted: g.completedToday
      }));

      const response = await wx.cloud.callFunction({
        name: 'generateDeepResponse',
        data: {
          userContent: this.data.journalText,
          goals
        }
      });
      const aiResponse = response?.result?.response || '我看到了你今天的行动，因果已经开始累积。';
      saveJournal(this.data.journalText, aiResponse);
      this.setData({ deepResponse: aiResponse, journalText: '' });
    } catch (err) {
      wx.showToast({ title: '发送失败', icon: 'none' });
      console.error(err);
    } finally {
      this.setData({ journalLoading: false });
    }
  }
});
