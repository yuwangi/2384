// pages/params/params.js
var app = getApp();

Page({
  data: {
    tier3Val: 20, tier2Val: 15, tier1Val: 10,
    tier3Show: 20, tier2Show: 15, tier1Show: 10,
    rate3Val: 10, rate2Val: 8, rate1Val: 5,
    rate3Show: 10, rate2Show: 8, rate1Show: 5,
    gmrList: []
  },

  onLoad: function() { this._syncFromStore(); },
  onShow: function() { this._syncFromStore(); },

  _syncFromStore: function() {
    var gd = app.globalData;
    var gmrList = gd.grossMarginRates.map(function(r, i) {
      return { year: i + 1, val: r, display: (r * 100).toFixed(0) + '%' };
    });
    this.setData({
      tier3Val: Math.round(gd.tiers.tier3 * 100),
      tier2Val: Math.round(gd.tiers.tier2 * 100),
      tier1Val: Math.round(gd.tiers.tier1 * 100),
      tier3Show: Math.round(gd.tiers.tier3 * 100),
      tier2Show: Math.round(gd.tiers.tier2 * 100),
      tier1Show: Math.round(gd.tiers.tier1 * 100),
      rate3Val: gd.rates.rate3 * 100,
      rate2Val: gd.rates.rate2 * 100,
      rate1Val: gd.rates.rate1 * 100,
      rate3Show: (gd.rates.rate3 * 100).toFixed(1),
      rate2Show: (gd.rates.rate2 * 100).toFixed(1),
      rate1Show: (gd.rates.rate1 * 100).toFixed(1),
      gmrList: gmrList
    });
  },

  onTier3Change: function(e) { this.setData({ tier3Val: e.detail.value, tier3Show: e.detail.value }); },
  onTier2Change: function(e) { this.setData({ tier2Val: e.detail.value, tier2Show: e.detail.value }); },
  onTier1Change: function(e) { this.setData({ tier1Val: e.detail.value, tier1Show: e.detail.value }); },
  onRate3Change: function(e) { this.setData({ rate3Val: e.detail.value, rate3Show: parseFloat(e.detail.value).toFixed(1) }); },
  onRate2Change: function(e) { this.setData({ rate2Val: e.detail.value, rate2Show: parseFloat(e.detail.value).toFixed(1) }); },
  onRate1Change: function(e) { this.setData({ rate1Val: e.detail.value, rate1Show: parseFloat(e.detail.value).toFixed(1) }); },

  incGmr: function(e) {
    var idx = e.currentTarget.dataset.index;
    var list = this.data.gmrList;
    var val = Math.min(0.99, list[idx].val + 0.01);
    list[idx].val = val;
    list[idx].display = (val * 100).toFixed(0) + '%';
    this.setData({ gmrList: list });
  },

  decGmr: function(e) {
    var idx = e.currentTarget.dataset.index;
    var list = this.data.gmrList;
    var val = Math.max(0.01, list[idx].val - 0.01);
    list[idx].val = val;
    list[idx].display = (val * 100).toFixed(0) + '%';
    this.setData({ gmrList: list });
  },

  handleSave: function() {
    var d = this.data;
    if (d.tier1Val >= d.tier2Val || d.tier2Val >= d.tier3Val) {
      wx.showToast({ title: '阶梯阈值需满足：第一档 < 第二档 < 第三档', icon: 'none' });
      return;
    }
    if (parseFloat(d.rate1Val) >= parseFloat(d.rate2Val) || parseFloat(d.rate2Val) >= parseFloat(d.rate3Val)) {
      wx.showToast({ title: '返利比例需满足：第一档 < 第二档 < 第三档', icon: 'none' });
      return;
    }
    var gd = app.globalData;
    gd.tiers = { tier3: d.tier3Val / 100, tier2: d.tier2Val / 100, tier1: d.tier1Val / 100 };
    gd.rates = { rate3: parseFloat(d.rate3Val) / 100, rate2: parseFloat(d.rate2Val) / 100, rate1: parseFloat(d.rate1Val) / 100 };
    gd.grossMarginRates = d.gmrList.map(function(item) { return item.val; });
    app.saveData();
    wx.showToast({ title: '参数已保存 ✓', icon: 'success' });
  },

  handleReset: function() {
    app.resetData();
    this._syncFromStore();
    wx.showToast({ title: '已恢复默认', icon: 'none' });
  }
});
