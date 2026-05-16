// pages/input/input.js
var app = getApp();

function getGrowthInfo(cur, prev) {
  if (prev == null || prev === 0) return { str: '—', cls: 'tag-neutral' };
  var r = (cur - prev) / prev;
  var str = (r >= 0 ? '+' : '') + (r * 100).toFixed(1) + '%';
  var cls = r >= 0.2 ? 'tag-high' : r >= 0.1 ? 'tag-mid' : r > 0 ? 'tag-low' : 'tag-neg';
  return { str: str, cls: cls };
}

Page({
  data: {
    rows: [],
    fillBase: '1000',
    fillRate: '20'
  },

  _amounts: [],

  onLoad: function() { this._syncFromStore(); },
  onShow: function() { this._syncFromStore(); },

  _syncFromStore: function() {
    this._amounts = app.globalData.settlements.slice();
    this._rebuildRows();
  },

  _rebuildRows: function() {
    var rows = this._amounts.map(function(val, i) {
      var g = i === 0 ? { str: '—', cls: 'tag-neutral' } : getGrowthInfo(val, this._amounts[i - 1]);
      return { year: i + 1, display: String(val), growthStr: g.str, cls: g.cls };
    }.bind(this));
    this.setData({ rows: rows });
  },

  onFillBaseInput: function(e) { this.setData({ fillBase: e.detail.value }); },
  onFillRateInput: function(e) { this.setData({ fillRate: e.detail.value }); },

  onAmountInput: function(e) {
    var idx = e.currentTarget.dataset.index;
    var val = parseFloat(e.detail.value) || 0;
    this._amounts[idx] = val;
    this._rebuildRows();
  },

  fillLinear: function() {
    var base = parseFloat(this.data.fillBase) || 1000;
    var rate = parseFloat(this.data.fillRate) || 20;
    var step = base * rate / 100;
    for (var i = 0; i < 10; i++) {
      this._amounts[i] = Math.round(base + step * i);
    }
    this._rebuildRows();
    wx.showToast({ title: '等差填入完成', icon: 'success' });
  },

  fillCompound: function() {
    var base = parseFloat(this.data.fillBase) || 1000;
    var rate = parseFloat(this.data.fillRate) / 100 || 0.2;
    for (var i = 0; i < 10; i++) {
      this._amounts[i] = Math.round(base * Math.pow(1 + rate, i));
    }
    this._rebuildRows();
    wx.showToast({ title: '等比填入完成', icon: 'success' });
  },

  handleReset: function() {
    this._amounts = app.globalData.settlements.slice();
    this._rebuildRows();
    wx.showToast({ title: '已重置', icon: 'none' });
  },

  handleSave: function() {
    for (var i = 0; i < 10; i++) {
      if (!this._amounts[i] || this._amounts[i] < 0) {
        wx.showToast({ title: '第' + (i + 1) + '年结算额不能为空或负数', icon: 'none' });
        return;
      }
    }
    app.globalData.settlements = this._amounts.slice();
    app.saveData();
    wx.showToast({ title: '保存成功 ✓', icon: 'success' });
    setTimeout(function() {
      wx.switchTab({ url: '/pages/result/result' });
    }, 800);
  }
});
