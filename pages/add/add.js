// pages/add/add.js
const app = getApp();

Page({
  data: {
    amount: '',
    note: '',
    category: 'food',
    inputMode: 'voice',
    recording: false,
    voiceText: '',
    splitType: 'equal',
    payer: '',
    splitters: [],
    members: ['我', '张三', '李四', '王五'],
    categories: [],
    canSubmit: false
  },

  onLoad(options) {
    this.setData({
      categories: app.globalData.categories,
      payer: wx.getStorageSync('nickname') || '我'
    });
    
    // 如果有ID参数，是编辑模式
    if (options.id) {
      this.loadExpense(options.id);
    }
    
    this.updateCanSubmit();
  },

  loadExpense(id) {
    const expense = app.globalData.expenses.find(e => e.id === id);
    if (expense) {
      this.setData({
        amount: expense.amount.toString(),
        category: expense.category,
        note: expense.note,
        payer: expense.payer,
        splitType: expense.splitType || 'equal',
        splitters: expense.splitters || [],
        inputMode: 'text'
      });
    }
  },

  onAmountInput(e) {
    this.setData({ amount: e.detail.value });
    this.updateCanSubmit();
  },

  onNoteInput(e) {
    this.setData({ note: e.detail.value });
  },

  switchMode(e) {
    this.setData({ inputMode: e.currentTarget.dataset.mode });
  },

  selectCategory(e) {
    this.setData({ category: e.currentTarget.dataset.id });
    this.updateCanSubmit();
  },

  onPayerChange(e) {
    const payer = this.data.members[e.detail.value];
    this.setData({ payer });
  },

  selectSplitType(e) {
    const splitType = e.currentTarget.dataset.type;
    if (splitType === 'equal') {
      // 均分时默认选所有人
      this.setData({
        splitType,
        splitters: [...this.data.members]
      });
    } else {
      this.setData({ splitType });
    }
  },

  toggleSplitter(e) {
    const member = e.currentTarget.dataset.member;
    let splitters = [...this.data.splitters];
    const index = splitters.indexOf(member);
    
    if (index > -1) {
      splitters.splice(index, 1);
    } else {
      splitters.push(member);
    }
    
    this.setData({ splitters });
  },

  // 语音识别（模拟）
  toggleRecord() {
    if (this.data.recording) {
      // 停止录音
      this.setData({ 
        recording: false,
        voiceText: '今天中午吃饭花了 125 块' // 模拟识别结果
      });
      
      // 尝试解析金额
      this.parseVoiceResult(this.data.voiceText);
    } else {
      // 开始录音
      this.setData({ recording: true });
      
      // 模拟5秒后自动停止
      setTimeout(() => {
        if (this.data.recording) {
          this.toggleRecord();
        }
      }, 5000);
    }
  },

  parseVoiceResult(text) {
    // 简单解析金额
    const amountMatch = text.match(/(\d+(?:\.\d+)?)\s*元?/);
    if (amountMatch) {
      this.setData({ amount: amountMatch[1] });
    }
    
    // 根据关键词识别品类
    const keywords = {
      food: ['吃', '饭', '餐饮', '午餐', '晚餐', '早餐'],
      transport: ['车', '交通', '打车', '地铁', '公交'],
      hotel: ['住', '酒店', '住宿'],
      shopping: ['买', '购物', '东西'],
      entertainment: ['玩', '娱乐', '游戏', '电影']
    };
    
    for (const [cat, words] of Object.entries(keywords)) {
      if (words.some(w => text.includes(w))) {
        this.setData({ category: cat });
        break;
      }
    }
    
    this.updateCanSubmit();
  },

  updateCanSubmit() {
    const canSubmit = this.data.amount && this.data.category;
    this.setData({ canSubmit });
  },

  submitExpense() {
    if (!this.data.canSubmit) return;
    
    const expense = {
      amount: parseFloat(this.data.amount),
      category: this.data.category,
      note: this.data.note,
      payer: this.data.payer,
      splitType: this.data.splitType,
      splitters: this.data.splitters.length > 0 
        ? this.data.splitters 
        : this.data.members,
      splitAmount: parseFloat(this.data.amount) / (
        this.data.splitters.length > 0 
          ? this.data.splitters.length 
          : this.data.members.length
      )
    };
    
    // 保存
    app.addExpense(expense);
    
    wx.showToast({
      title: '记账成功',
      icon: 'success'
    });
    
    // 返回首页
    setTimeout(() => {
      wx.navigateBack();
    }, 1500);
  }
});
