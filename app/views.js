// NipponStat views — hash routing, KPI strip, explorer, prefecture map/table, sources.
window.NIPPON_VIEWS = (function () {
  var D = window.NIPPON_DATA;
  var C = window.NIPPON_CHARTS;
  var state = { indicator: "cpi", compare: "corecore", range: "1Y", transform: "index", selectedPref: "Tokyo", sortKey: 1, sortDir: -1, query: "" };

  function esc(text) {
    return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function kpiStrip() {
    var cards = D.kpis.map(function (k) {
      return '<article class="kpi"><p class="kpi-label">' + esc(k.label) + '</p>' +
        '<p class="kpi-value">' + esc(k.value) + ' <small>' + esc(k.unit) + '</small></p>' +
        '<p class="kpi-delta ' + k.tone + '">' + esc(k.delta) + '</p>' +
        C.sparkline(k.spark, 150, 30, k.tone === "down" ? C.VERMI : C.NAVY) +
        '<p class="kpi-foot">' + esc(k.foot) + '</p></article>';
    }).join("");
    return '<section aria-label="Key indicators"><div class="kpi-strip">' + cards + '</div>' +
      '<p class="tooltip-note">Updated ' + esc(D.updated) + ' &middot; Seasonally adjusted unless noted. Hover a card&rsquo;s sparkline for its 12-month path.</p></section>';
  }

  function bulletinRail() {
    var items = D.bulletins.map(function (b) {
      return '<li><span class="tag ' + b.cls + '">' + esc(b.tag) + '</span>' + esc(b.text) + '<span class="b-date">' + esc(b.date) + '</span></li>';
    }).join("");
    var rel = D.releases.map(function (r) {
      return '<li><strong>' + esc(r.date) + '</strong> — ' + esc(r.item) + ' <span class="tag ' + (r.kind === "Flash estimate" ? "flash" : r.kind === "Revised" ? "revised" : "final") + '">' + esc(r.kind) + '</span></li>';
    }).join("");
    return '<aside class="panel"><h2>Latest bulletins</h2><p class="panel-sub">Every release, as published — flash, final or revised.</p><ul class="bulletin">' + items + '</ul>' +
      '<h2 style="margin-top:18px">Release calendar</h2><p class="panel-sub">Next eight scheduled releases.</p><ul class="bulletin">' + rel + '</ul></aside>';
  }

  function transformValues(series, mode) {
    if (mode === "yoy") { return series.yoy; }
    if (mode === "mom") {
      var out = [0];
      var i = 1;
      while (i < series.values.length) {
        out.push(((series.values[i] / series.values[i - 1] - 1) * 100));
        i += 1;
      }
      return out.map(function (v) { return Math.round(v * 10) / 10; });
    }
    return series.values;
  }

  function explorerPanel() {
    var opts = Object.keys(D.series).map(function (key) {
      var sel = key === state.indicator ? " selected" : "";
      return '<option value="' + key + '"' + sel + '>' + esc(D.series[key].name) + '</option>';
    }).join("");
    var cmp = Object.keys(D.series).map(function (key) {
      var sel = key === state.compare ? " selected" : "";
      return '<option value="' + key + '"' + sel + '>' + esc(D.series[key].name) + '</option>';
    }).join("");
    var ranges = ["1Y", "5Y", "10Y", "All"].map(function (r) {
      return '<button type="button" class="chip' + (r === state.range ? " on" : "") + '" data-range="' + r + '">' + r + '</button>';
    }).join("");
    var transforms = [["index", "Index 2020=100"], ["yoy", "YoY %"], ["mom", "MoM %"]].map(function (t) {
      return '<button type="button" class="chip' + (t[0] === state.transform ? " on" : "") + '" data-transform="' + t[0] + '">' + t[1] + '</button>';
    }).join("");
    var main = D.series[state.indicator];
    var second = state.compare && state.compare !== state.indicator ? D.series[state.compare] : null;
    var aVals = transformValues(main, state.transform);
    var bVals = second ? transformValues(second, state.transform) : null;
    var chart = C.lineChart(
      { values: aVals, colour: C.VERMI },
      bVals ? { values: bVals, colour: C.NAVY } : null,
      D.months, 760, 300);
    var legend = '<div class="legend"><span><i style="background:' + C.VERMI + '"></i>' + esc(main.name) + '</span>' +
      (second ? '<span><i style="background:' + C.NAVY + '"></i>' + esc(second.name) + '</span>' : '') + '</div>';
    return '<section class="panel"><h2>Statistical Explorer</h2><p class="panel-sub">One chart, two series, three transforms — Dec 2025 to Nov 2026, monthly.</p>' +
      '<div class="controls"><label for="ind-sel">Indicator</label><select id="ind-sel">' + opts + '</select>' +
      '<label for="cmp-sel">Compare with</label><select id="cmp-sel"><option value="">— none —</option>' + cmp + '</select></div>' +
      '<div class="controls"><span class="chip-row" id="range-row">' + ranges + '</span></div>' +
      '<div class="controls"><span class="chip-row" id="transform-row">' + transforms + '</span></div>' +
      '<div class="chart-wrap">' + chart + '</div>' + legend +
      '<p class="tooltip-note">Latest: ' + esc(main.name) + ' = ' + esc(String(aVals[aVals.length - 1])) + ' (' + esc(D.months[D.months.length - 1]) + '). ' +
      'Recession shading: none in this window — the Cabinet Office dates the last recession to 2020. ' +
      'Source: Statistics Bureau of Japan; MHLW; METI.</p></section>';
  }

  function prefectureRows() {
    var rows = D.prefectures.filter(function (p) {
      return p[0].toLowerCase().indexOf(state.query.toLowerCase()) !== -1;
    });
    var key = state.sortKey;
    var dir = state.sortDir;
    rows.sort(function (a, b) { return (a[key] - b[key]) * dir; });
    var maxPop = 14180;
    return rows.map(function (p) {
      var sel = p[0] === state.selectedPref ? ' class="selected"' : "";
      var bar = Math.round((p[1] / maxPop) * 90);
      return '<tr data-pref="' + esc(p[0]) + '"' + sel + '><td>' + esc(p[0]) + '</td><td>' + p[1].toLocaleString("en-US") + '<span class="microbar" style="width:' + bar + 'px"></span></td><td>' + p[2].toFixed(1) + '%</td><td>' + p[3].toFixed(1) + '</td></tr>';
    }).join("");
  }

  function regionsPanel() {
    var tiles = D.prefectures.map(function (p) {
      var hot = p[2] >= 3.0 ? " hot" : "";
      var sel = p[0] === state.selectedPref ? " sel" : "";
      return '<button type="button" class="map-tile' + hot + sel + '" data-pref="' + esc(p[0]) + '"><b>' + esc(p[0]) + '</b>' + p[2].toFixed(1) + '% unemp.</button>';
    }).join("");
    var chosen = null;
    var fi = 0;
    while (fi < D.prefectures.length) {
      if (D.prefectures[fi][0] === state.selectedPref) { chosen = D.prefectures[fi]; }
      fi += 1;
    }
    var focus = chosen ? '<p><strong>' + esc(chosen[0]) + '</strong>: population ' + chosen[1].toLocaleString("en-US") + ' thousand · unemployment ' + chosen[2].toFixed(1) + '% · CPI index ' + chosen[3].toFixed(1) + ' (2020 = 100). Click any tile or table row to spotlight a prefecture.</p>' : "";
    return '<section class="panel"><h2>All 47 prefectures</h2><p class="panel-sub">Tap a tile to spotlight it. Population in thousands, 1 Oct 2025 estimates; unemployment Oct 2026; CPI index Nov 2026.</p>' +
      '<div class="map-grid">' + tiles + '</div>' + focus +
      '<div class="controls"><input type="search" id="pref-search" placeholder="Filter prefectures…" value="' + esc(state.query) + '" aria-label="Filter prefectures">' +
      '<button type="button" class="ghost" id="dl-csv">Download CSV</button>' +
      '<button type="button" class="ghost" id="dl-json">Download JSON</button>' +
      '<button type="button" class="vermilion" id="copy-cite">Copy citation</button></div>' +
      '<div style="overflow-x:auto"><table class="data-table"><thead><tr><th data-sort="0">Prefecture ↕</th><th data-sort="1">Population (000s) ↕</th><th data-sort="2">Unemployment ↕</th><th data-sort="3">CPI index ↕</th></tr></thead><tbody>' + prefectureRows() + '</tbody></table></div>' +
      '<div class="cite-box" id="cite-box">Suggested citation: Statistics Bureau of Japan, Population Estimates (1 Oct 2025) and Consumer Price Index (Nov 2026), via NipponStat, accessed 28 Nov 2026.</div></section>';
  }

  function economyView() {
    var gdp = C.barChart(D.gdpSeries, ["Q1", "Q2", "Q3", "Q4", "Q1", "Q2", "Q3", "Q4", "Q1", "Q2", "Q3"], 760, 260, C.NAVY);
    return '<h1 class="section-title">Economy — output, prices, jobs, trade</h1>' +
      '<p class="section-sub">Real GDP, annualised and quarterly, with the price and labour context that explains it.</p>' +
      kpiStrip() +
      '<div class="hero-grid"><section class="panel"><h2>Real GDP growth, % QoQ</h2><p class="panel-sub">2024 Q1 – 2026 Q3, Cabinet Office, seasonally adjusted annualised where noted.</p><div class="chart-wrap">' + gdp + '</div>' +
      '<p class="tooltip-note">Latest quarter (2026 Q3, 1st preliminary): +0.4% QoQ, +1.7% annualised. Private consumption +0.6%, business investment +1.1%, exports +0.8%. Second preliminary due 8 Dec.</p>' +
      '<div class="callout"><b>Read it in one line:</b> growth is steady but narrow — consumption and exports carry it while housing starts fall 7.8% YoY and the trade deficit persists.</div></section>' +
      bulletinRail() + '</div>' +
      '<div class="two-col">' + explorerPanel() +
      '<section class="panel"><h2>Why prices stay high</h2><p class="panel-sub">The three forces behind a 2.9% CPI.</p>' +
      '<p><strong>Food, less fresh:</strong> +5.8% YoY — rice prices remain 40% above a year ago after the 2024 harvest shortfall, though the pace is easing.</p>' +
      '<p><strong>Energy:</strong> +1.2% YoY — electricity subsidies hold the line; gasoline +0.9% as crude steadies.</p>' +
      '<p><strong>Services:</strong> +1.9% YoY — wage-driven: nominal cash earnings +3.2% YoY, the fastest since 1997, feeding through to dining and lodging.</p>' +
      '<p class="tooltip-note">Source: Statistics Bureau of Japan, CPI detailed tables, Oct–Nov 2026.</p></section></div>';
  }

  function homeView() {
    return '<h1 class="section-title">Japan at a glance — November 2026</h1>' +
      '<p class="section-sub">The six numbers that matter this month, then the explorer, the prefectures and the release calendar.</p>' +
      kpiStrip() +
      '<div class="hero-grid">' + explorerPanel() + bulletinRail() + '</div>' +
      '<div class="callout"><b>Headline:</b> Tokyo CPI rose 3.0% YoY in November — the capital&rsquo;s prices are the earliest signal of the national figure due 19 December. Unemployment held at 2.5% for a fourth month, and the 10-year JGB yield closed at 1.63%, its highest since 2008.</div>' +
      '<h2 class="section-title">Prefectures in brief</h2><p class="section-sub">47 prefectures, one table — population, unemployment and prices. <a href="#/regions">Open the full prefecture explorer &rarr;</a></p>' +
      regionsPanel();
  }

  function sourcesView() {
    var methods = D.methods.map(function (m) {
      return '<h3>' + esc(m.title) + '</h3><p>' + esc(m.body) + '</p>';
    }).join("");
    return '<h1 class="section-title">Sources &amp; methods</h1>' +
      '<p class="section-sub">Every figure on this site names its publisher, its vintage and its next revision.</p>' +
      '<div class="two-col"><section class="panel"><h2>Publishers</h2><p class="panel-sub">Primary sources only — no aggregators.</p>' +
      '<ul class="bulletin"><li><strong>Statistics Bureau of Japan (MIC)</strong> — CPI, Labour Force Survey, population estimates.</li>' +
      '<li><strong>Cabinet Office</strong> — GDP, machinery orders, Tankan-adjacent business surveys.</li>' +
      '<li><strong>Ministry of Health, Labour and Welfare</strong> — wages, jobs-to-applicants ratio.</li>' +
      '<li><strong>Bank of Japan</strong> — JGB yields, Tankan survey, monetary base.</li>' +
      '<li><strong>Ministry of Finance</strong> — trade statistics, fiscal balance.</li>' +
      '<li><strong>MLIT</strong> — housing starts, land prices.</li></ul>' +
      '<button type="button" class="vermilion" id="open-method">Methodology &amp; revision history</button></section>' +
      '<section class="panel"><h2>How to cite</h2><p class="panel-sub">Copy-ready, with vintage.</p>' +
      '<div class="cite-box">Statistics Bureau of Japan, Consumer Price Index (Nov 2026), via NipponStat, accessed 28 Nov 2026.</div>' +
      '<p style="margin-top:12px">All series are shown exactly as published. Where a figure is a flash estimate it is tagged <span class="tag flash">Flash</span>; where it was revised it is tagged <span class="tag revised">Revised</span> and the old value is kept in the bulletin rail.</p>' +
      '<p>Figures are rounded as published; index values are 2020 = 100. Population is in thousands as of 1 October 2025.</p></section></div>' +
      '<section class="panel" style="margin-top:16px"><h2>Methodology notes</h2>' + methods + '</section>';
  }

  function render() {
    var hash = window.location.hash || "#/";
    var route = hash.replace(/^#\/?/, "").split("/")[0] || "home";
    var view = document.getElementById("view");
    var html = "";
    if (route === "economy") { html = economyView(); }
    if (route === "regions") { html = '<h1 class="section-title">Prefectures — all 47</h1><p class="section-sub">Population, unemployment and prices, sortable and downloadable.</p>' + regionsPanel(); }
    if (route === "sources") { html = sourcesView(); }
    if (html === "") { html = homeView(); }
    view.innerHTML = html;
    var links = document.querySelectorAll("[data-nav]");
    var li = 0;
    while (li < links.length) {
      links[li].classList.toggle("active", links[li].getAttribute("data-nav") === (route === "" ? "home" : route));
      li += 1;
    }
    window.NIPPON_MAIN.bind(view);
    window.scrollTo(0, 0);
  }

  return { render: render, state: state, prefectureRows: prefectureRows, esc: esc };
})();
