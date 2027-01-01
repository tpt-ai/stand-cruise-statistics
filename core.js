// Stand cruise statistics: per-plot basal area and trees per acre, mean, standard error, confidence interval,
// sampling error and plots needed. Standard forest sampling formulas. Pure functions, testable in Node.
// Variable-radius (Bitterlich) plots: each tree tallied counts BAF sq ft/acre, trees/acre = BAF / tree basal area.
// Fixed-area plots: per-acre value = sum over the plot / plot acres.
(function (root) {
  var BA_PER_IN2 = 0.005454;  // sq ft of basal area per sq in of DBH: 0.005454 × DBH²

  function lgamma(z) {
    var g = 7, c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
      -176.61503916999385, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    z -= 1;
    var x = c[0];
    for (var i = 1; i < g + 2; i++) x += c[i] / (z + i);
    var t = z + g + 0.5;
    return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
  }

  // Continued fraction for the regularized incomplete beta function (Numerical Recipes style)
  function betacf(a, b, x) {
    var qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap;
    if (Math.abs(d) < 1e-300) d = 1e-300;
    d = 1 / d;
    var h = d;
    for (var m = 1; m <= 300; m++) {
      var m2 = 2 * m;
      var aa = m * (b - m) * x / ((qam + m2) * (a + m2));
      d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300;
      c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300;
      d = 1 / d; h *= d * c;
      aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2));
      d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300;
      c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300;
      d = 1 / d;
      var del = d * c; h *= del;
      if (Math.abs(del - 1) < 1e-12) break;
    }
    return h;
  }

  function betaInc(a, b, x) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    var bt = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x));
    return x < (a + 1) / (a + b + 2) ? bt * betacf(a, b, x) / a : 1 - bt * betacf(b, a, 1 - x) / b;
  }

  // Student t quantile for two-sided confidence level (e.g. 0.95) and degrees of freedom
  function tCritical(conf, df) {
    function twoSidedP(t) { return 1 - betaInc(df / 2, 0.5, df / (df + t * t)); }
    var lo = 0, hi = 100;
    for (var i = 0; i < 200; i++) {
      var mid = (lo + hi) / 2;
      if (twoSidedP(mid) < conf) lo = mid; else hi = mid;
    }
    return (lo + hi) / 2;
  }

  function basalArea(dbhIn) { return BA_PER_IN2 * dbhIn * dbhIn; }

  // Per-plot values per acre from a tally.
  // plot: { trees: [dbhIn, ...] } for measured trees, or { count: n } for tally-only variable-radius counts.
  // design: { type: "variable", baf } or { type: "fixed", acres }
  function plotPerAcre(plot, design) {
    var trees = plot.trees || [];
    var count = plot.trees ? trees.length : plot.count;
    if (design.type === "variable") {
      // each tallied tree adds BAF sq ft/acre; trees/acre = BAF / tree basal area
      var tpa = plot.trees ? trees.reduce(function (s, d) { return s + design.baf / basalArea(d); }, 0) : NaN;
      return { ba: design.baf * count, tpa: tpa, count: count };
    }
    var sumBa = plot.trees ? trees.reduce(function (s, d) { return s + basalArea(d); }, 0) : NaN;
    return { ba: sumBa / design.acres, tpa: count / design.acres, count: count };
  }

  // Mean, SD, standard error, confidence interval and sampling error for a list of per-acre values.
  // totalPlots (optional): number of plots in the stand; applies finite population correction.
  function stats(values, conf, totalPlots) {
    var n = values.length;
    if (n < 2) throw new Error("Enter at least two plots");
    var mean = values.reduce(function (s, v) { return s + v; }, 0) / n;
    var ss = values.reduce(function (s, v) { return s + (v - mean) * (v - mean); }, 0);
    var sd = Math.sqrt(ss / (n - 1));
    var se = sd / Math.sqrt(n);
    var fpc = totalPlots && totalPlots > n ? Math.sqrt(1 - n / totalPlots) : 1;
    se *= fpc;
    var df = n - 1;
    var t = tCritical(conf, df);
    var err = t * se;
    return { n: n, mean: mean, sd: sd, cv: sd / mean * 100, se: se, t: t, df: df, fpc: fpc,
      ciLow: mean - err, ciHigh: mean + err, errPct: err / mean * 100 };
  }

  // Plots needed so the error is within errPct at the confidence level, from the CV of the current sample.
  function plotsNeeded(cvPct, errPct, conf) {
    var n = 2;
    for (var i = 0; i < 50; i++) {
      var t = tCritical(conf, n - 1);
      var next = Math.ceil(Math.pow(t * cvPct / errPct, 2));
      if (next < 2) next = 2;
      if (next === n) break;
      n = next;
    }
    return n;
  }

  var api = { basalArea: basalArea, plotPerAcre: plotPerAcre, stats: stats, plotsNeeded: plotsNeeded, tCritical: tCritical, betaInc: betaInc, lgamma: lgamma };
  if (typeof module !== "undefined") module.exports = api;
  root.StandCruise = api;
})(typeof window !== "undefined" ? window : globalThis);
