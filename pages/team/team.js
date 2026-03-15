// pages/team/team.js
const app = getApp();

Page({
  data: {
    teams: [],
    showCreateModal: false,
    newTeamName: '',
    newMemberName: '',
    newMembers: []
  },

  onShow() {
    this.loadTeams();
  },

  loadTeams() {
    const teams = app.globalData.teams.map(team => {
      // 计算每团队的记账笔数
      const expenseCount = app.globalData.expenses.filter(e => 
        e.teamId === team.id
      ).length;
      return { ...team, expenseCount };
    });
    
    this.setData({ teams });
  },

  createTeam() {
    this.setData({
      showCreateModal: true,
      newTeamName: '',
      newMemberName: '',
      newMembers: []
    });
  },

  closeModal() {
    this.setData({ showCreateModal: false });
  },

  stopPropagation() {},

  onTeamNameInput(e) {
    this.setData({ newTeamName: e.detail.value });
  },

  onMemberNameInput(e) {
    this.setData({ newMemberName: e.detail.value });
  },

  addMember() {
    if (!this.data.newMemberName) return;
    
    const members = [...this.data.newMembers, this.data.newMemberName];
    this.setData({
      newMembers: members,
      newMemberName: ''
    });
  },

  removeMember(e) {
    const member = e.currentTarget.dataset.member;
    const members = this.data.newMembers.filter(m => m !== member);
    this.setData({ newMembers: members });
  },

  confirmCreate() {
    if (!this.data.newTeamName) {
      wx.showToast({ title: '请输入团队名称', icon: 'none' });
      return;
    }
    
    const members = this.data.newMembers.length > 0 
      ? this.data.newMembers 
      : ['我'];
    
    app.createTeam({
      name: this.data.newTeamName,
      members,
      icon: '💼'
    });
    
    this.setData({ showCreateModal: false });
    this.loadTeams();
    
    wx.showToast({ title: '创建成功', icon: 'success' });
  },

  showTeamDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({ title: '团队详情开发中', icon: 'none' });
  }
});
