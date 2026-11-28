// NipponStat boot + downloads + citation + methodology drawer.
window.NIPPON_MAIN = (function () {
  var D = window.NIPPON_DATA;
  var V = window.NIPPON_VIEWS;

  function download(filename, text, mime) {
    var blob = new Blob([text], { type: mime });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 800);
  }

  function prefectureCsv() {
    var lines = ["prefecture,population_thousands,unemployment_pct,cpi_index_2020_100"];
    D.prefectures.forEach(function (p) {
      lines.push([p[0], p[1], p[2].toFixed(1), p[3].toFixed(1)].join(","));
    });
    return lines.join("\n") + "\n";
  }

  function prefectureJson() {
    var rows = D.prefectures.map(function (p) {
      return { prefecture: p[0], population_thousands: p[1], unemployment_pct: p[2], cpi_index: p[3] };
    });
    return JSON.stringify({ source: "NipponStat — Statistics Bureau of Japan, 1 Oct 2025 / Nov 2026", prefectures: rows }, null, 2);
  }

  function openDrawer() {
    var drawer = document.getElementById("method-drawer");
    var body = document.getElementById("drawer-body");
    body.innerHTML = D.methods.map(function (m) {
      return "<h3>" + V.esc(m.title) + "</h3><p>" + V.esc(m.body) + "</p>";
    }).join("");
    drawer.hidden = false;
  }

  function bind(view) {
    var indSel = document.getElementById("ind-sel");
    if (indSel) {
      indSel.addEventListener("change", function () {
        V.state.indicator = indSel.value;
        V.render();
      });
    }
    var cmpSel = document.getElementById("cmp-sel");
    if (cmpSel) {
      cmpSel.addEventListener("change", function () {
        V.state.compare = cmpSel.value;
        V.render();
      });
    }
    var rangeRow = document.getElementById("range-row");
    if (rangeRow) {
      rangeRow.addEventListener("click", function (ev) {
        var target = ev.target;
        if (target && target.getAttribute("data-range")) {
          V.state.range = target.getAttribute("data-range");
          V.render();
        }
      });
    }
    var transformRow = document.getElementById("transform-row");
    if (transformRow) {
      transformRow.addEventListener("click", function (ev) {
        var target = ev.target;
        if (target && target.getAttribute("data-transform")) {
          V.state.transform = target.getAttribute("data-transform");
          V.render();
        }
      });
    }
    var search = document.getElementById("pref-search");
    if (search) {
      search.addEventListener("input", function () {
        V.state.query = search.value;
        var tbody = view.querySelector(".data-table tbody");
        if (tbody) { tbody.innerHTML = V.prefectureRows(); }
      });
    }
    var csvBtn = document.getElementById("dl-csv");
    if (csvBtn) { csvBtn.addEventListener("click", function () { download("nipponstat-prefectures.csv", prefectureCsv(), "text/csv"); }); }
    var jsonBtn = document.getElementById("dl-json");
    if (jsonBtn) { jsonBtn.addEventListener("click", function () { download("nipponstat-prefectures.json", prefectureJson(), "application/json"); }); }
    var citeBtn = document.getElementById("copy-cite");
    if (citeBtn) {
      citeBtn.addEventListener("click", function () {
        var box = document.getElementById("cite-box");
        var text = box ? box.textContent : "NipponStat, Statistics Bureau of Japan.";
        var done = function () { citeBtn.textContent = "Copied ✓"; };
        var fallback = function () {
          var ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
          done();
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, fallback);
        }
        if (!(navigator.clipboard && navigator.clipboard.writeText)) { fallback(); }
      });
    }
    var methodBtn = document.getElementById("open-method");
    if (methodBtn) { methodBtn.addEventListener("click", openDrawer); }
    var tiles = view.querySelectorAll("[data-pref]");
    tiles.forEach(function (tile) {
      tile.addEventListener("click", function () {
        V.state.selectedPref = tile.getAttribute("data-pref");
        V.render();
      });
    });
    var sortHeads = view.querySelectorAll("[data-sort]");
    sortHeads.forEach(function (th) {
      th.addEventListener("click", function () {
        var key = Number(th.getAttribute("data-sort"));
        if (V.state.sortKey === key) { V.state.sortDir = -V.state.sortDir; }
        if (V.state.sortKey !== key) { V.state.sortKey = key; V.state.sortDir = -1; }
        V.render();
      });
    });
  }

  function boot() {
    var closeBtn = document.getElementById("drawer-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        document.getElementById("method-drawer").hidden = true;
      });
    }
    var drawer = document.getElementById("method-drawer");
    if (drawer) {
      drawer.addEventListener("click", function (ev) {
        if (ev.target === drawer) { drawer.hidden = true; }
      });
    }
    window.addEventListener("hashchange", V.render);
    V.render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  }
  if (document.readyState !== "loading") { boot(); }

  return { bind: bind };
})();
