// pages/home/home.js
var calculator = require('../../utils/calculator');
var app = getApp();

Page({
  data: {
    tier1: '10%', tier2: '15%', tier3: '20%',
    rate1: '5%',  rate2:  '8%', rate3: '10%',
    baseSettlement: 1000,
    lastP: '--',
    lastQ: '--'
  },

  onShow: function() {
    var gd = app.globalData;
    this.setData({
      tier1: (gd.tiers.tier1 * 100).toFixed(0) + '%',
      tier2: (gd.tiers.tier2 * 100).toFixed(0) + '%',
      tier3: (gd.tiers.tier3 * 100).toFixed(0) + '%',
      rate1: (gd.rates.rate1 * 100).toFixed(0) + '%',
      rate2: (gd.rates.rate2 * 100).toFixed(0) + '%',
      rate3: (gd.rates.rate3 * 100).toFixed(0) + '%',
      baseSettlement: gd.settlements[0]
    });

    // 计算末次结果
    try {
      var results = calculator.runSimulation(
        gd.settlements, gd.grossMarginRates, gd.tiers, gd.rates
      );
      var last = results[results.length - 1];
      this.setData({
        lastP: calculator.fmtPct(last.P),
        lastQ: calculator.fmtPct(last.Q)
      });
    } catch (e) {
      console.error('[Simulation] Failed to compute results:', e);
      wx.showToast({ title: '演算加载异常', icon: 'none' });
    }
  },

  goParams: function() {
    wx.switchTab({ url: '/pages/params/params' });
  },

  goResult: function() {
    wx.switchTab({ url: '/pages/result/result' });
  }
});
