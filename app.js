(function () {
  var BUY_URL = "https://tpt12.gumroad.com/l/stand-cruise-statistics"; // placeholder: check the listing exists before publishing
  var $ = function (id) { return document.getElementById(id); };
  ["buyTop", "buyModal"].forEach(function (id) { $(id).href = BUY_URL; });
  var SAMPLE = { baf: "10", conf: "95", counts: "12, 9, 14, 11, 10, 13, 8, 12" };

  function lock(feature) {
    $("mTitle").textContent = feature + " is in the full version";
    $("mText").textContent = "The free demo gives the mean, standard deviation, confidence interval and sampling error for one variable-radius tally. The full version adds plots needed for a target error, trees per acre from DBH, fixed-area plots, export and saved cruises.";
    $("modal").hidden = false;
  }
  $("mClose").onclick = function () { $("modal").hidden = true; };
  document.querySelectorAll("button.locked").forEach(function (b) {
    b.onclick = function () { lock(b.getAttribute("data-feature")); };
  });

  function num(id) { var v = $(id).value; return v === "" ? NaN : Number(v); }

  function parseCounts(text) {
    var parts = text.split(/[,\s]+/).filter(function (s) { return s !== ""; });
    return parts.map(Number);
  }

  function render() {
    $("error").hidden = true;
    var baf = num("baf"), conf = num("conf") / 100;
    var counts = parseCounts($("counts").value);
    var values, s;
    try {
      if (!(baf > 0)) throw new Error("Basal area factor must be above zero");
      if (!(conf > 0.5 && conf < 1)) throw new Error("Confidence level must be between 50 and 99.9");
      if (counts.length < 2) throw new Error("Enter at least two plot counts, separated by commas");
      if (counts.some(function (c) { return !(isFinite(c) && c >= 0 && Math.floor(c) === c); })) throw new Error("Plot counts must be whole numbers of trees, zero or more");
      values = counts.map(function (c) { return StandCruise.plotPerAcre({ count: c }, { type: "variable", baf: baf }).ba; });
      s = StandCruise.stats(values, conf);
    } catch (e) {
      $("error").textContent = e.message; $("error").hidden = false;
      $("kpi").innerHTML = ""; $("chart").innerHTML = ""; $("table").innerHTML = "";
      return;
    }

    $("kpi").innerHTML =
      '<div><span>Mean basal area (sq ft/acre)</span><b>' + fmtNum(s.mean, 4) + '</b></div>' +
      '<div><span>' + fmtNum(num("conf"), 3) + '% interval (sq ft/acre)</span><b>' + fmtNum(s.ciLow, 4) + ' to ' + fmtNum(s.ciHigh, 4) + '</b></div>' +
      '<div><span>Sampling error (%)</span><b>' + fmtNum(s.errPct, 3) + '</b></div>' +
      '<div><span>Plots</span><b>' + s.n + '</b></div>';

    $("chart").innerHTML = svgBars(values.map(function (v, i) {
      return { label: "Plot " + (i + 1), value: v, color: "#67e8f9" };
    }), { label: "Basal area per acre for each plot" });

    var rows = ["<tr><th>Item</th><th>Value</th></tr>",
      "<tr><td>Standard deviation (sq ft/acre)</td><td>" + fmtNum(s.sd, 4) + "</td></tr>",
      "<tr><td>Coefficient of variation (%)</td><td>" + fmtNum(s.cv, 3) + "</td></tr>",
      "<tr><td>Standard error (sq ft/acre)</td><td>" + fmtNum(s.se, 4) + "</td></tr>",
      "<tr><td>t value (" + s.df + " degrees of freedom)</td><td>" + fmtNum(s.t, 4) + "</td></tr>"];
    $("table").innerHTML = "<table>" + rows.join("") + "</table>";
  }

  function setSample() { $("baf").value = SAMPLE.baf; $("conf").value = SAMPLE.conf; $("counts").value = SAMPLE.counts; render(); }
  ["baf", "conf", "counts"].forEach(function (id) { $(id).addEventListener("input", render); });
  $("sample").onclick = setSample;
  $("clear").onclick = function () { $("baf").value = ""; $("counts").value = ""; render(); };

  setSample();
})();
