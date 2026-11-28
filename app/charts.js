// NipponStat chart helpers — plain SVG, no libraries.
window.NIPPON_CHARTS = (function () {
  var VERMI = "#c1272d";
  var NAVY = "#1f3a5f";
  var TEAL = "#2e6f6a";
  var GREY = "#8a8272";

  function sparkline(values, width, height, colour) {
    var peak = Math.max.apply(null, values);
    var floor = Math.min.apply(null, values);
    var span = (peak - floor) || 1;
    var points = values.map(function (v, i) {
      var x = (i / (values.length - 1)) * (width - 2) + 1;
      var y = height - 3 - ((v - floor) / span) * (height - 6);
      return x.toFixed(1) + "," + y.toFixed(1);
    }).join(" ");
    var last = values[values.length - 1];
    var lastY = height - 3 - ((last - floor) / span) * (height - 6);
    return '<svg class="kpi-spark" width="' + width + '" height="' + height + '" viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="Trend"><polyline points="' + points + '" fill="none" stroke="' + colour + '" stroke-width="1.8"/><circle cx="' + (width - 1) + '" cy="' + lastY.toFixed(1) + '" r="2.6" fill="' + colour + '"/></svg>';
  }

  function lineChart(seriesA, seriesB, labels, width, height) {
    var padL = 44, padR = 12, padT = 12, padB = 26;
    var all = seriesA.values.concat(seriesB ? seriesB.values : []);
    var peak = Math.max.apply(null, all);
    var floor = Math.min.apply(null, all);
    var span = (peak - floor) || 1;
    var lo = floor - span * 0.08;
    var hi = peak + span * 0.08;
    var innerW = width - padL - padR;
    var innerH = height - padT - padB;
    function xy(i, v) {
      var x = padL + (i / (seriesA.values.length - 1)) * innerW;
      var y = padT + (1 - (v - lo) / (hi - lo)) * innerH;
      return [x, y];
    }
    function pathOf(series) {
      var d = series.values.map(function (v, i) {
        var p = xy(i, v);
        return (i === 0 ? "M" : "L") + p[0].toFixed(1) + " " + p[1].toFixed(1);
      }).join(" ");
      return '<path d="' + d + '" fill="none" stroke="' + series.colour + '" stroke-width="2.2"/>';
    }
    var grid = "";
    var ticks = 4;
    var ti = 0;
    while (ti <= ticks) {
      var gv = lo + ((hi - lo) * ti) / ticks;
      var gy = padT + (1 - (gv - lo) / (hi - lo)) * innerH;
      grid += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (width - padR) + '" y2="' + gy.toFixed(1) + '" stroke="#e3dccb" stroke-width="1"/><text x="' + (padL - 6) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#4c463d">' + gv.toFixed(1) + '</text>';
      ti += 1;
    }
    var xlabels = "";
    var li = 0;
    while (li < labels.length) {
      var lx = padL + (li / (labels.length - 1)) * innerW;
      xlabels += '<text x="' + lx.toFixed(1) + '" y="' + (height - 6) + '" text-anchor="middle" font-size="11" fill="#4c463d">' + labels[li] + '</text>';
      li += 2;
    }
    var second = seriesB ? pathOf(seriesB) : "";
    var dot = "";
    var lastP = xy(seriesA.values.length - 1, seriesA.values[seriesA.values.length - 1]);
    dot = '<circle cx="' + lastP[0].toFixed(1) + '" cy="' + lastP[1].toFixed(1) + '" r="4" fill="' + seriesA.colour + '"/>';
    return '<svg viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="Line chart">' + grid + pathOf(seriesA) + second + dot + xlabels + '</svg>';
  }

  function barChart(values, labels, width, height, colour) {
    var padL = 44, padB = 26, padT = 12;
    var peak = Math.max.apply(null, values);
    var innerW = width - padL - 8;
    var bw = innerW / values.length;
    var bars = values.map(function (v, i) {
      var clamped = v < 0 ? 0 : v;
      var h = ((clamped / peak) * (height - padT - padB));
      var x = padL + i * bw + 3;
      var y = height - padB - h;
      return '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + (bw - 6).toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + colour + '"/>';
    }).join("");
    var baseline = '<line x1="' + padL + '" y1="' + (height - padB) + '" x2="' + (width - 8) + '" y2="' + (height - padB) + '" stroke="#1c1a17" stroke-width="1.5"/>';
    var labs = labels.map(function (l, i) {
      var x = padL + i * bw + bw / 2;
      return '<text x="' + x.toFixed(1) + '" y="' + (height - 8) + '" text-anchor="middle" font-size="10" fill="#4c463d">' + l + '</text>';
    }).join("");
    return '<svg viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="Bar chart">' + bars + baseline + labs + '</svg>';
  }

  return { sparkline: sparkline, lineChart: lineChart, barChart: barChart, VERMI: VERMI, NAVY: NAVY, TEAL: TEAL, GREY: GREY };
})();
