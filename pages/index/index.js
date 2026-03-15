// pages/index/index.js
const app = getApp();

Page({
  data: {
    expenses: [],
    monthStats: {
      total: 0,
      categoryStats: {}
    },
    lastMonth: 0,
    categories: []
  },

  onLoad() {
    this.setData({
      categories: app.globalData.categories
    });
  },

  onShow() {
    this.loadData();
  },

  loadData() {
    const expenses = app.globalData.expenses;
    const monthStats = app.getMonthStats();
    
    // 计算上月支出（模拟数据）
    const lastMonth = monthStats.total * 0.85;
    
    this.setData({
      expenses,
      monthStats,
      lastMonth
    });
  },

  getCategory(categoryId) {
    return app.globalData.categories.find(c => c.id === categoryId) || {};
  },

  formatAmount(amount) {
    return (amount || 0).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  },

  formatDate(dateStr) {
    const date = new Date(dateStr);
    return `${date.getMonth() + 1}月${date.getDate()}日`;
  },

  goToAdd() {
    wx.navigateTo({
      url: '/pages/add/add'
    });
  },

  editExpense(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/add/add?id=${id}`
    });
  }
});
