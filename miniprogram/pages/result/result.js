// pages/result/result.js
var calculator = require('../../utils/calculator');
var app = getApp();

function getTierCls(g) {
  if (g >= 0.2) return 'tier-3';
  if (g >= 0.15) return 'tier-2';
  if (g >= 0.1) return 'tier-1';
  return 'tier-0';
}

function getFCls(f) {
  if (f >= 0.2) return 'rate-high';
  if (f >= 0.1) return 'rate-mid';
  if (f > 0) return 'rate-low';
  return 'rate-neg';
}

Page({
  data: {
    finalP: '--', finalQ: '--', finalN: '--', finalO: '--',
    pqRows: [], rebateRows: [], tableRows: []
  },

  onShow: function() {
    var gd = app.globalData;
    var results = calculator.runSimulation(
      gd.settlements, gd.grossMarginRates, gd.tiers, gd.rates
    );

    var last = results[results.length - 1];

    // P/Q 趋势条形
    var maxP = Math.max.apply(null, results.map(function(r) { return r.P; })) || 1;
    var maxQ = Math.max.apply(null, results.map(function(r) { return r.Q; })) || 1;
    var pqRows = results.map(function(r) {
      return {
        yearLabel: 'Y' + r.year,
        pWidth: parseFloat((r.P / maxP * 100).toFixed(1)),
        pStr: calculator.fmtPct(r.P),
        qWidth: parseFloat((r.Q / maxQ * 100).toFixed(1)),
        qStr: calculator.fmtPct(r.Q)
      };
    });

    // 返利柱
    var maxL = Math.max.apply(null, results.map(function(r) { return r.L; })) || 1;
    var rebateRows = results.map(function(r) {
      return {
        yearLabel: 'Y' + r.year,
        lWidth: r.year === 1 ? 0 : parseFloat((r.L / maxL * 100).toFixed(1)),
        lStr: r.year === 1 ? '—' : calculator.fmtNum(r.L) + '万'
      };
    });

    // 演算表格
    var tableRows = results.map(function(r) {
      return {
        year: r.year,
        D: calculator.fmtNum(r.D),
        F: r.year === 1 ? '—' : calculator.fmtPct(r.F),
        fCls: r.year === 1 ? '' : getFCls(r.F),
        G: r.year === 1 ? '—' : calculator.fmtPct(r.G),
        gCls: getTierCls(r.G),
        K: r.year === 1 ? '—' : calculator.fmtPct(r.K),
        L: r.year === 1 ? '—' : calculator.fmtNum(r.L),
        P: calculator.fmtPct(r.P),
        Q: calculator.fmtPct(r.Q)
      };
    });

    this.setData({
      finalP: calculator.fmtPct(last.P),
      finalQ: calculator.fmtPct(last.Q),
      finalN: calculator.fmtNum(last.N),
      finalO: calculator.fmtNum(last.O),
      pqRows: pqRows,
      rebateRows: rebateRows,
      tableRows: tableRows
    });
  }
});
