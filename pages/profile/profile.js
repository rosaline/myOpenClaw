// pages/profile/profile.js
const app = getApp();

Page({
  data: {
    nickname: '',
    monthStats: { total: 0 },
    expenseCount: 0,
    teamCount: 0
  },

  onShow() {
    this.loadData();
  },

  loadData() {
    const nickname = wx.getStorageSync('nickname') || '用户';
    const monthStats = app.getMonthStats();
    const expenseCount = app.globalData.expenses.length;
    const teamCount = app.globalData.teams.length;
    
    this.setData({
      nickname,
      monthStats,
      expenseCount,
      teamCount
    });
  },

  onShareAppMessage() {
    return {
      title: '分账宝 - 团队记账小程序',
      path: '/pages/index/index'
    };
  }
});
