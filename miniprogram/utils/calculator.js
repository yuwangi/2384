/**
 * 经销政策模拟演算 - 核心计算引擎
 * 实现"触发-映射-兑现"三步流程
 */

/**
 * 完整演算：给定结算额数组和参数，返回每年的完整结果
 */
function runSimulation(settlements, grossMarginRates, tiers, rates) {
  var results = [];
  var cumN = 0;
  var cumB = 0;
  var cumM = 0;

  for (var i = 0; i < settlements.length; i++) {
    var D_t = settlements[i];
    var C_t = grossMarginRates[i] || 0.35;
    var D_prev = i === 0 ? null : settlements[i - 1];
    var isFirstYear = i === 0;

    // Step1: 增长
    var E = 0, F = 0;
    if (!isFirstYear && D_prev && D_prev > 0) {
      E = D_t - D_prev;
      F = E / D_prev;
    }

    // Step2: 阶梯判定
    var G = 0;
    if (!isFirstYear) {
      if (F >= tiers.tier3) G = tiers.tier3;
      else if (F >= tiers.tier2) G = tiers.tier2;
      else if (F >= tiers.tier1) G = tiers.tier1;
      else G = 0;
    }

    // Step2b: 返利比例映射
    var K = 0;
    if (!isFirstYear) {
      if (G >= tiers.tier3) K = rates.rate3;
      else if (G >= tiers.tier2) K = rates.rate2;
      else if (G >= tiers.tier1) K = rates.rate1;
      else K = 0;
    }

    // Step3: 返利金额（特殊基数规则）
    var L = 0;
    if (!isFirstYear && K > 0) {
      if (F <= 0) {
        L = D_t * K;
      } else {
        L = D_prev * K;
      }
    }

    // 汇总
    var M = D_t + L;
    var B = M * (1 - C_t);

    cumN += D_t;
    cumB += B;
    cumM += M;

    var O = cumN - cumB;
    var P = cumN > 0 ? O / cumN : 0;
    var Q = cumM > 0 ? cumN / cumM : 0;

    results.push({
      year: i + 1,
      D: D_t, E: E, F: F, G: G, K: K, L: L,
      M: M, B: B, C: C_t,
      N: cumN, O: O, P: P, Q: Q
    });
  }
  return results;
}

/**
 * 情景生成：高增长/波动/停滞
 */
function generateScenario(type, baseAmount) {
  var base = baseAmount || 1000;
  var arr = [base];
  for (var i = 1; i < 10; i++) {
    var prev = arr[i - 1];
    var rate;
    if (type === 'high') {
      rate = 0.22 + Math.random() * 0.08;
    } else if (type === 'volatile') {
      rate = i % 2 === 1 ? 0.25 : -0.05;
    } else {
      rate = -0.02 + Math.random() * 0.06;
    }
    arr.push(Math.round(prev * (1 + rate)));
  }
  return arr;
}

/**
 * 格式化百分比
 */
function fmtPct(val, digits) {
  var d = digits || 2;
  return (val * 100).toFixed(d) + '%';
}

/**
 * 格式化数字（两位小数）
 */
function fmtNum(val) {
  if (val == null) return '--';
  return val.toFixed(2);
}

/**
 * 获取增长率对应的档位标签
 */
function getTierLabel(g) {
  if (g >= 0.2) return '高档';
  if (g >= 0.15) return '中档';
  if (g >= 0.1) return '低档';
  return '无档';
}

module.exports = {
  runSimulation: runSimulation,
  generateScenario: generateScenario,
  fmtPct: fmtPct,
  fmtNum: fmtNum,
  getTierLabel: getTierLabel
};
