/* CSS Niffler — game engine */
(function () {
  "use strict";
  var CN = window.CN, ALL = window.CN_LEVELS;
  var LAYOUT = "display|flex|flex-[a-z-]+|justify-[a-z-]+|align-[a-z-]+|place-[a-z-]+|order|gap|row-gap|column-gap|grid|grid-[a-z-]+";
  var ANY = /^[a-z-]+$/;
  var NIFFLER_IMG = "assets/img/niffler-180.webp";

  var params = new URLSearchParams(location.search);
  var topicKey = ALL[params.get("topic")] ? params.get("topic") : "flex";
  var topic = ALL[topicKey];
  var levels = topic.levels;
  var ALLOWED = new RegExp("^(" + (topic.allow || LAYOUT) + ")$");
  var allowHint = topic.allowHint || "only flexbox / grid properties work here";

  var els = {};
  var current = 0;
  var solved = false;
  var saveTimer;

  function $(id) { return document.getElementById(id); }

  function parseCss(text, any) {
    var rule = any ? ANY : ALLOWED;
    var good = [], ignored = [];
    String(text || "")
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/[{}<>]/g, "")
      .split(/;|\n/)
      .forEach(function (chunk) {
        var line = chunk.trim();
        if (!line) return;
        var i = line.indexOf(":");
        if (i < 1) { ignored.push(line); return; }
        var prop = line.slice(0, i).trim().toLowerCase();
        var val = line.slice(i + 1).trim();
        if (!val) return;
        if (rule.test(prop)) good.push(prop + ": " + val);
        else ignored.push(prop);
      });
    return { css: good.join("; ") + (good.length ? ";" : ""), ignored: ignored };
  }

  function highlight(css) {
    return css.split("\n").map(function (line) {
      var m = line.match(/^\s*([a-z-]+)\s*:\s*(.+?);?\s*$/);
      if (!m) return '<div class="fixed">' + CN.escapeHtml(line) + "</div>";
      return '<div class="fixed"><span class="prop">' + m[1] + '</span>: <span class="val">' + CN.escapeHtml(m[2]) + "</span>;</div>";
    }).join("");
  }

  function buildLayer(layer, level, kind) {
    layer.innerHTML = "";
    for (var i = 0; i < level.items; i++) {
      var tok = document.createElement("div");
      tok.className = "tok " + kind;
      if (kind === "niffler") {
        var img = document.createElement("img");
        img.src = NIFFLER_IMG;
        img.alt = "Niffler " + (i + 1);
        img.draggable = false;
        tok.appendChild(img);
      }
      if (level.items > 1 || level.target !== "container") {
        var b = document.createElement("span");
        b.className = "badge";
        b.textContent = i + 1;
        tok.appendChild(b);
      }
      layer.appendChild(tok);
    }
  }

  function applyStyles(layer, level, userCss) {
    layer.style.cssText = parseCss(level.container, true).css + (level.target === "container" ? userCss : "");
    Array.prototype.forEach.call(layer.children, function (tok, i) {
      tok.style.cssText = level.target === i ? userCss : "";
    });
  }

  function loadLevel(idx) {
    current = Math.max(0, Math.min(levels.length - 1, idx));
    var level = levels[current];
    var progress = CN.Progress.topic(topicKey);
    solved = false;

    history.replaceState(null, "", "play.html?topic=" + topicKey + "&level=" + (current + 1));
    document.title = topic.name + " · Level " + (current + 1) + " — CSS Niffler";
    els.topicName.textContent = topic.name;
    els.title.textContent = level.title;
    els.count.textContent = (current + 1) + " / " + levels.length;
    els.prev.disabled = current === 0;
    els.next.disabled = current === levels.length - 1;

    var html = level.text;
    if (level.ref) html += '<ul class="ref">' + level.ref.map(function (r) { return "<li>" + r + "</li>"; }).join("") + "</ul>";
    els.text.innerHTML = html;

    // editor
    var lines = level.solution.split("\n").length;
    var head;
    if (level.target === "container") {
      head = '<div><span class="sel">#pond</span> {</div>' + highlight(level.container);
    } else {
      head = '<div><span class="sel">#pond</span> {</div>' + highlight(level.container) + "<div>}</div>" +
        '<div><span class="sel">#niffler-' + (level.target + 1) + "</span> {</div>";
    }
    els.editorHead.innerHTML = head;
    els.input.rows = Math.max(2, lines + 1);
    els.input.value = progress.answers[current] || "";
    els.input.setAttribute("aria-label", "CSS for " + (level.target === "container" ? "#pond" : "#niffler-" + (level.target + 1)));

    // board
    els.board.classList.toggle("is-grid", topicKey === "grid");
    els.board.classList.toggle("is-area", !!topic.areaCoins);
    els.gridlines.classList.toggle("hidden", !level.gridlines);
    buildLayer(els.targets, level, "coin");
    buildLayer(els.players, level, "niffler");
    applyStyles(els.targets, level, parseCss(level.solution).css);

    els.win.classList.remove("show");
    renderChips();
    check();
  }

  function rectsMatch(a, b) {
    var t = 2;
    return Math.abs(a.left - b.left) < t && Math.abs(a.top - b.top) < t &&
      Math.abs(a.width - b.width) < t && Math.abs(a.height - b.height) < t;
  }

  function check() {
    var level = levels[current];
    var parsed = parseCss(els.input.value);
    applyStyles(els.players, level, parsed.css);

    var coins = els.targets.children, niffs = els.players.children, all = true;
    for (var i = 0; i < coins.length; i++) {
      var ok = rectsMatch(coins[i].getBoundingClientRect(), niffs[i].getBoundingClientRect());
      coins[i].classList.toggle("hit", ok);
      if (!ok) all = false;
    }

    if (parsed.ignored.length) {
      els.status.className = "status warn";
      els.status.textContent = "Ignored: " + parsed.ignored.join(", ") + " — " + allowHint + ".";
    } else if (all) {
      els.status.className = "status ok";
      els.status.textContent = "Every niffler found its gold!";
    } else {
      els.status.className = "status";
      els.status.textContent = els.input.value.trim() ? "Not quite — keep trying." : "Type your CSS above. The board updates as you type.";
    }

    if (all && !solved) win();
    if (!all && solved) { solved = false; els.win.classList.remove("show"); }
  }

  function win() {
    solved = true;
    CN.Progress.complete(topicKey, current, els.input.value);
    Array.prototype.forEach.call(els.players.children, function (n) {
      n.classList.remove("hit"); void n.offsetWidth; n.classList.add("hit");
    });
    var last = current === levels.length - 1;
    var done = CN.Progress.topic(topicKey).done.length;
    els.winText.innerHTML = last
      ? "<strong>Level complete!</strong><br>" + (done === levels.length ? "You finished every " + topic.name + " level!" : "You've reached the last level — go back for the ones you skipped.")
      : "<strong>Level complete!</strong><br>Ready for the next pile of gold?";
    els.winBtn.textContent = last ? (CN.Auth.current() ? "View profile" : "Choose topic") : "Next level →";
    els.win.classList.add("show");
    renderChips();
  }

  function renderChips() {
    var done = CN.Progress.topic(topicKey).done;
    els.chips.innerHTML = levels.map(function (l, i) {
      var cls = "level-chip" + (done.indexOf(i) > -1 ? " done" : "") + (i === current ? " current" : "");
      return '<a class="' + cls + '" href="play.html?topic=' + topicKey + "&level=" + (i + 1) + '" data-level="' + i + '" title="' + CN.escapeHtml(l.title) + '">' + (i + 1) + "</a>";
    }).join("");
    els.progressText.textContent = done.length + " of " + levels.length + " levels solved";
  }

  document.addEventListener("DOMContentLoaded", function () {
    ["topicName", "title", "count", "prev", "next", "text", "editorHead", "input", "board", "targets", "players",
      "gridlines", "status", "win", "winText", "winBtn", "chips", "progressText", "reset", "reveal"].forEach(function (id) {
      els[id] = $(id);
    });

    els.gridlines.innerHTML = new Array(26).join("<span></span>");

    els.input.addEventListener("input", function () {
      check();
      clearTimeout(saveTimer);
      saveTimer = setTimeout(function () {
        if (!solved) CN.Progress.saveAnswer(topicKey, current, els.input.value);
      }, 400);
    });
    els.input.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && solved) { e.preventDefault(); els.winBtn.click(); }
    });
    els.prev.addEventListener("click", function () { loadLevel(current - 1); });
    els.next.addEventListener("click", function () { loadLevel(current + 1); });
    els.chips.addEventListener("click", function (e) {
      var a = e.target.closest("[data-level]");
      if (!a) return;
      e.preventDefault();
      loadLevel(parseInt(a.getAttribute("data-level"), 10));
    });
    els.winBtn.addEventListener("click", function () {
      if (current < levels.length - 1) { loadLevel(current + 1); els.input.focus(); }
      else location.href = CN.Auth.current() ? "profile.html" : "games.html";
    });
    els.reset.addEventListener("click", function () {
      els.input.value = "";
      CN.Progress.saveAnswer(topicKey, current, "");
      check();
      els.input.focus();
    });
    els.reveal.addEventListener("click", function () {
      els.input.value = levels[current].solution;
      check();
    });
    window.addEventListener("resize", function () { check(); });

    var startParam = parseInt(params.get("level"), 10);
    var start;
    if (startParam >= 1) start = startParam - 1;
    else {
      var done = CN.Progress.topic(topicKey).done;
      start = 0;
      while (start < levels.length - 1 && done.indexOf(start) > -1) start++;
    }
    loadLevel(start);

    if (!CN.Auth.current()) $("guestNote").classList.remove("hidden");
  });
})();
