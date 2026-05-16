// app.js - 全局数据存储
App({
  globalData: {
    // 增长阶梯阈值
    tiers: { tier3: 0.20, tier2: 0.15, tier1: 0.10 },
    // 返利比例
    rates: { rate3: 0.10, rate2: 0.08, rate1: 0.05 },
    // 十年期结算额（万元）
    settlements: [1000, 1200, 1400, 1700, 2000, 2300, 2100, 2500, 2800, 3200],
    // 各年毛利率
    grossMarginRates: [0.35, 0.35, 0.35, 0.35, 0.35, 0.35, 0.35, 0.35, 0.35, 0.35]
  },

  onLaunch: function() {
    // 从本地存储恢复数据
    try {
      var saved = wx.getStorageSync('simulator_data');
      if (saved) {
        if (saved.tiers) this.globalData.tiers = saved.tiers;
        if (saved.rates) this.globalData.rates = saved.rates;
        if (saved.settlements && saved.settlements.length === 10) this.globalData.settlements = saved.settlements;
        if (saved.grossMarginRates && saved.grossMarginRates.length === 10) this.globalData.grossMarginRates = saved.grossMarginRates;
      }
    } catch (e) {
      console.error('[Storage] Failed to read cached data:', e);
    }
  },

  saveData: function() {
    try {
      wx.setStorageSync('simulator_data', {
        tiers: this.globalData.tiers,
        rates: this.globalData.rates,
        settlements: this.globalData.settlements,
        grossMarginRates: this.globalData.grossMarginRates
      });
    } catch (e) {
      console.error('[Storage] Failed to save data:', e);
      wx.showToast({ title: '数据保存失败', icon: 'error' });
    }
  },

  resetData: function() {
    this.globalData.tiers = { tier3: 0.20, tier2: 0.15, tier1: 0.10 };
    this.globalData.rates = { rate3: 0.10, rate2: 0.08, rate1: 0.05 };
    this.globalData.settlements = [1000, 1200, 1400, 1700, 2000, 2300, 2100, 2500, 2800, 3200];
    this.globalData.grossMarginRates = [0.35, 0.35, 0.35, 0.35, 0.35, 0.35, 0.35, 0.35, 0.35, 0.35];
    try { 
      wx.removeStorageSync('simulator_data'); 
    } catch (e) {
      console.error('[Storage] Failed to clear cached data:', e);
    }
  }
});
