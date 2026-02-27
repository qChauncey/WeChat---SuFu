const GOALS_KEY = 'stf_goals';
const CHECKINS_KEY = 'stf_checkins';
const JOURNALS_KEY = 'stf_journals';

function today() {
  return new Date().toISOString().slice(0, 10);
}

function read(key, fallback = []) {
  return wx.getStorageSync(key) || fallback;
}

function write(key, value) {
  wx.setStorageSync(key, value);
}

function normalizeGoal(goal) {
  const date = today();
  return {
    ...goal,
    completedToday: goal.lastCheckinDate === date,
    streak: goal.streak || 0,
    bestStreak: goal.bestStreak || goal.streak || 0
  };
}

function getGoals() {
  return read(GOALS_KEY).map((goal) => normalizeGoal(goal));
}

function getActiveGoals() {
  return getGoals().filter((goal) => goal.status === 'active');
}

function addGoal(goal) {
  const goals = read(GOALS_KEY);
  const entity = {
    _id: `${Date.now()}_${Math.floor(Math.random() * 10000)}`,
    userId: getApp().globalData.userId,
    status: 'active',
    createdAt: Date.now(),
    streak: 0,
    bestStreak: 0,
    feedback: '',
    ...goal
  };
  goals.push(entity);
  write(GOALS_KEY, goals);
  return normalizeGoal(entity);
}

function completeCheckin(goalId, feedback) {
  const date = today();
  const goals = read(GOALS_KEY).map((goal) => {
    if (goal._id !== goalId) return goal;
    const newStreak = goal.lastCheckinDate === date ? (goal.streak || 0) : (goal.streak || 0) + 1;
    return {
      ...goal,
      lastCheckinDate: date,
      streak: newStreak,
      bestStreak: Math.max(goal.bestStreak || 0, newStreak),
      feedback
    };
  });

  const checkins = read(CHECKINS_KEY);
  const existingIndex = checkins.findIndex((c) => c.goalId === goalId && c.date === date);
  const payload = {
    _id: existingIndex >= 0 ? checkins[existingIndex]._id : `${Date.now()}_${Math.floor(Math.random() * 10000)}`,
    goalId,
    userId: getApp().globalData.userId,
    date,
    isCompleted: true,
    createdAt: Date.now()
  };
  if (existingIndex >= 0) {
    checkins[existingIndex] = payload;
  } else {
    checkins.push(payload);
  }

  write(GOALS_KEY, goals);
  write(CHECKINS_KEY, checkins);
}

function archiveGoal(goalId) {
  const goals = read(GOALS_KEY).map((goal) => {
    if (goal._id !== goalId) return goal;
    return { ...goal, status: 'archived' };
  });
  write(GOALS_KEY, goals);
}

function saveJournal(userContent, aiResponse) {
  const journals = read(JOURNALS_KEY);
  journals.push({
    _id: `${Date.now()}_${Math.floor(Math.random() * 10000)}`,
    userId: getApp().globalData.userId,
    date: today(),
    userContent,
    aiResponse,
    createdAt: Date.now()
  });
  write(JOURNALS_KEY, journals);
}

function getJournals() {
  return read(JOURNALS_KEY);
}

function getCheckinsByGoal(goalId) {
  return read(CHECKINS_KEY).filter((checkin) => checkin.goalId === goalId);
}

function exportJournalText() {
  const journals = getJournals();
  return journals
    .map((j) => `${j.date}\n[用户]\n${j.userContent}\n[未来回信]\n${j.aiResponse}`)
    .join('\n\n');
}

module.exports = {
  getGoals,
  getActiveGoals,
  addGoal,
  completeCheckin,
  archiveGoal,
  saveJournal,
  getJournals,
  getCheckinsByGoal,
  exportJournalText
};
