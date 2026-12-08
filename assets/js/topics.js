/* Renders topic cards (with progress) into #topics */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var host = document.getElementById("topics");
  var ALL = window.CN_LEVELS, CN = window.CN;
  var total = document.getElementById("levelTotal");
  if (total) total.textContent = ALL.flex.levels.length + ALL.grid.levels.length;
  if (!host) return;

  var info = {
    flex: { icon: '<div class="mini-flex"><i></i><i></i><i></i></div>', blurb: "Line nifflers up in rows and columns with justify-content, align-items, flex-direction, order and wrapping." },
    grid: { icon: '<div class="mini-grid"><i></i><i></i><i></i><i></i><i></i><i></i></div>', blurb: "Place nifflers on a two-dimensional grid with grid lines, spans, grid-area and your own templates." }
  };
  var showLevels = host.hasAttribute("data-levels");

  host.innerHTML = Object.keys(ALL).map(function (key) {
    var t = ALL[key], done = CN.Progress.topic(key).done, n = t.levels.length;
    var pct = Math.round(done.length / n * 100);
    var label = done.length === 0 ? "Start " + t.name : done.length === n ? "Play again" : "Continue";
    var chips = "";
    if (showLevels) {
      chips = '<div class="level-chips">' + t.levels.map(function (l, i) {
        return '<a class="level-chip' + (done.indexOf(i) > -1 ? " done" : "") + '" href="play.html?topic=' + key + "&level=" + (i + 1) + '" title="' + CN.escapeHtml(l.title) + '">' + (i + 1) + "</a>";
      }).join("") + "</div>";
    }
    return '<article class="card topic-card">' +
      '<div class="topic-icon" aria-hidden="true">' + info[key].icon + "</div>" +
      "<h3>" + t.name + "</h3>" +
      "<p>" + info[key].blurb + "</p>" +
      '<div><div class="topic-meta"><span>' + n + " levels</span><span>" + done.length + " solved · " + pct + "%</span></div>" +
      '<div class="progress mt-1"><span style="width:' + pct + '%"></span></div></div>' +
      chips +
      '<a class="btn btn-primary" href="play.html?topic=' + key + '">' + label + "</a>" +
      "</article>";
  }).join("");
});
