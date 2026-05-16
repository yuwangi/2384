// pages/scenario/scenario.js
var calculator = require('../../utils/calculator');
var app = getApp();

function buildCompareRows(key, highRes, volRes, stagRes) {
  var vals = highRes.map(function(r) { return r[key]; })
    .concat(volRes.map(function(r) { return r[key]; }))
    .concat(stagRes.map(function(r) { return r[key]; }));
  var maxVal = Math.max.apply(null, vals) || 1;

  return highRes.map(function(r, i) {
    return {
      yearLabel: 'Y' + (i + 1),
      highW: parseFloat((highRes[i][key] / maxVal * 100).toFixed(1)),
      volW:  parseFloat((volRes[i][key]  / maxVal * 100).toFixed(1)),
      stagW: parseFloat((stagRes[i][key] / maxVal * 100).toFixed(1)),
      highStr: calculator.fmtPct(highRes[i][key]),
      volStr:  calculator.fmtPct(volRes[i][key]),
      stagStr: calculator.fmtPct(stagRes[i][key])
    };
  });
}

Page({
  data: {
    pRows: [], qRows: [],
    summaryHigh: {}, summaryVol: {}, summaryStag: {}
  },

  onLoad: function() { this._compute(); },
  onShow: function() { this._compute(); },

  refresh: function() { this._compute(); wx.showToast({ title: '情景已刷新', icon: 'success' }); },

  _compute: function() {
    var gd = app.globalData;
    var base = gd.settlements[0] || 1000;

    var highAmts  = calculator.generateScenario('high', base);
    var volAmts   = calculator.generateScenario('volatile', base);
    var stagAmts  = calculator.generateScenario('stagnant', base);

    var highRes  = calculator.runSimulation(highAmts,  gd.grossMarginRates, gd.tiers, gd.rates);
    var volRes   = calculator.runSimulation(volAmts,   gd.grossMarginRates, gd.tiers, gd.rates);
    var stagRes  = calculator.runSimulation(stagAmts,  gd.grossMarginRates, gd.tiers, gd.rates);

    var pRows = buildCompareRows('P', highRes, volRes, stagRes);
    var qRows = buildCompareRows('Q', highRes, volRes, stagRes);

    var sumHigh = highRes[9];
    var sumVol  = volRes[9];
    var sumStag = stagRes[9];

    function totalL(res) {
      return calculator.fmtNum(res.reduce(function(s, r) { return s + r.L; }, 0)) + '万';
    }

    this.setData({
      pRows: pRows,
      qRows: qRows,
      summaryHigh: { P: calculator.fmtPct(sumHigh.P), Q: calculator.fmtPct(sumHigh.Q), totalL: totalL(highRes) },
      summaryVol:  { P: calculator.fmtPct(sumVol.P),  Q: calculator.fmtPct(sumVol.Q),  totalL: totalL(volRes) },
      summaryStag: { P: calculator.fmtPct(sumStag.P), Q: calculator.fmtPct(sumStag.Q), totalL: totalL(stagRes) }
    });
  }
});
