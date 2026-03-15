// app.js
App({
  globalData: {
    userInfo: null,
    teams: [],
    expenses: [],
    categories: [
      { id: 'food', name: '餐饮', icon: '🍜', color: '#FF6B6B' },
      { id: 'transport', name: '交通', icon: '🚗', color: '#4ECDC4' },
      { id: 'hotel', name: '住宿', icon: '🏨', color: '#45B7D1' },
      { id: 'shopping', name: '购物', icon: '🛍️', color: '#F7DC6F' },
      { id: 'entertainment', name: '娱乐', icon: '🎮', color: '#BB8FCE' },
      { id: 'other', name: '其他', icon: '📦', color: '#95A5A6' }
    ]
  },

  onLaunch() {
    // 初始化数据
    this.loadData();
  },

  loadData() {
    const teams = wx.getStorageSync('teams') || [];
    const expenses = wx.getStorageSync('expenses') || [];
    this.globalData.teams = teams;
    this.globalData.expenses = expenses;
  },

  saveData() {
    wx.setStorageSync('teams', this.globalData.teams);
    wx.setStorageSync('expenses', this.globalData.expenses);
  },

  // 添加记账
  addExpense(expense) {
    const newExpense = {
      id: 'exp_' + Date.now(),
      ...expense,
      createTime: new Date().toISOString()
    };
    this.globalData.expenses.unshift(newExpense);
    this.saveData();
    return newExpense;
  },

  // 获取本月统计
  getMonthStats() {
    const now = new Date();
    const thisMonth = now.getMonth();
    const thisYear = now.getFullYear();
    
    const monthlyExpenses = this.globalData.expenses.filter(e => {
      const date = new Date(e.createTime);
      return date.getMonth() === thisMonth && date.getFullYear() === thisYear;
    });

    const total = monthlyExpenses.reduce((sum, e) => sum + e.amount, 0);

    // 分类统计
    const categoryStats = {};
    this.globalData.categories.forEach(c => {
      categoryStats[c.id] = 0;
    });
    monthlyExpenses.forEach(e => {
      categoryStats[e.category] = (categoryStats[e.category] || 0) + e.amount;
    });

    return { total, categoryStats, count: monthlyExpenses.length };
  },

  // 创建团队
  createTeam(team) {
    const newTeam = {
      id: 'team_' + Date.now(),
      ...team,
      members: team.members || [],
      createTime: new Date().toISOString()
    };
    this.globalData.teams.push(newTeam);
    this.saveData();
    return newTeam;
  }
})
