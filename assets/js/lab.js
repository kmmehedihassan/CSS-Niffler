/* CSS Lab — visual CSS generators and a live playground */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var CN = window.CN;
  var $ = function (id) { return document.getElementById(id); };
  var qsa = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  // ---------- Tabs ----------
  var tabs = qsa("[data-tab]");
  function openTab(name) {
    tabs.forEach(function (t) {
      var on = t.getAttribute("data-tab") === name;
      t.classList.toggle("active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
      $("panel-" + t.getAttribute("data-tab")).classList.toggle("hidden", !on);
    });
    if (location.hash !== "#" + name) history.replaceState(null, "", "#" + name);
    if (name === "playground") renderPlayground();
  }
  tabs.forEach(function (t) {
    t.addEventListener("click", function () { openTab(t.getAttribute("data-tab")); });
  });

  // ---------- Helpers ----------
  function hexToRgba(hex, a) {
    var n = parseInt(hex.slice(1), 16);
    return "rgba(" + (n >> 16 & 255) + ", " + (n >> 8 & 255) + ", " + (n & 255) + ", " + a + ")";
  }
  function bindOutputs(root) {
    qsa("input[type=range]", root).forEach(function (r) {
      var out = root.querySelector('output[for="' + r.id + '"]');
      var unit = r.getAttribute("data-unit") || "";
      var sync = function () { if (out) out.textContent = r.value + unit; };
      r.addEventListener("input", sync);
      sync();
    });
  }
  function copy(text, btn) {
    var done = function () {
      var old = btn.textContent;
      btn.textContent = "Copied!";
      setTimeout(function () { btn.textContent = old; }, 1400);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    } else fallback();
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { CN.toast("Select the code and copy it manually."); }
      document.body.removeChild(ta);
    }
  }
  qsa("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () { copy($(btn.getAttribute("data-copy")).textContent, btn); });
  });
  function onAny(root, fn) {
    qsa("input, select", root).forEach(function (el) {
      el.addEventListener("input", fn);
      el.addEventListener("change", fn);
    });
  }

  // ---------- Gradient ----------
  var g = $("panel-gradient");
  function gradient() {
    var type = $("gType").value, angle = $("gAngle").value;
    var stops = [$("gC1").value, $("gC2").value];
    if ($("gUse3").checked) stops.splice(1, 0, $("gC3").value);
    $("gC3").disabled = !$("gUse3").checked;
    $("gAngleRow").classList.toggle("hidden", type === "radial");
    var value;
    if (type === "linear") value = "linear-gradient(" + angle + "deg, " + stops.join(", ") + ")";
    else if (type === "radial") value = "radial-gradient(circle, " + stops.join(", ") + ")";
    else value = "conic-gradient(from " + angle + "deg, " + stops.concat(stops[0]).join(", ") + ")";
    $("gPreview").style.background = value;
    $("gCode").textContent = "background: " + value + ";";
  }
  qsa("[data-gpreset]").forEach(function (b) {
    b.addEventListener("click", function () {
      var c = b.getAttribute("data-gpreset").split(",");
      $("gC1").value = c[0]; $("gC2").value = c[c.length - 1];
      $("gUse3").checked = c.length === 3;
      if (c.length === 3) $("gC3").value = c[1];
      b.style.background = "";
      gradient();
    });
    var c = b.getAttribute("data-gpreset").split(",");
    b.querySelector("span").style.background = "linear-gradient(135deg, " + c.join(", ") + ")";
  });
  bindOutputs(g); onAny(g, gradient); gradient();

  // ---------- Shadow ----------
  var s = $("panel-shadow");
  function shadow() {
    var v = ($("sInset").checked ? "inset " : "") + $("sX").value + "px " + $("sY").value + "px " +
      $("sBlur").value + "px " + $("sSpread").value + "px " + hexToRgba($("sColor").value, $("sAlpha").value);
    var radius = $("sRadius").value + "px";
    $("sPreview").style.boxShadow = v;
    $("sPreview").style.borderRadius = radius;
    $("sCode").textContent = "box-shadow: " + v + ";\nborder-radius: " + radius + ";";
  }
  bindOutputs(s); onAny(s, shadow); shadow();

  // ---------- Shape (border-radius blob) ----------
  var b = $("panel-shape");
  function shape() {
    var t = +$("bTop").value, r = +$("bRight").value, bt = +$("bBottom").value, l = +$("bLeft").value;
    var v = t + "% " + (100 - t) + "% " + (100 - bt) + "% " + bt + "% / " + l + "% " + r + "% " + (100 - r) + "% " + (100 - l) + "%";
    $("bPreview").style.borderRadius = v;
    $("bCode").textContent = "border-radius: " + v + ";";
  }
  $("bRandom").addEventListener("click", function () {
    ["bTop", "bRight", "bBottom", "bLeft"].forEach(function (id) {
      $(id).value = 20 + Math.round(Math.random() * 60);
      $(id).dispatchEvent(new Event("input"));
    });
  });
  bindOutputs(b); onAny(b, shape); shape();

  // ---------- Animation ----------
  var KEYFRAMES = {
    bounce: "0%, 100% { transform: translateY(0); }\n  50% { transform: translateY(-40px); }",
    spin: "from { transform: rotate(0deg); }\n  to { transform: rotate(360deg); }",
    pulse: "0%, 100% { transform: scale(1); }\n  50% { transform: scale(1.2); }",
    shake: "0%, 100% { transform: translateX(0); }\n  20%, 60% { transform: translateX(-14px); }\n  40%, 80% { transform: translateX(14px); }",
    wobble: "0%, 100% { transform: rotate(0deg); }\n  25% { transform: rotate(-15deg); }\n  75% { transform: rotate(15deg); }",
    float: "0%, 100% { transform: translate(0, 0); }\n  33% { transform: translate(20px, -20px); }\n  66% { transform: translate(-20px, -10px); }",
    flip: "from { transform: perspective(400px) rotateY(0); }\n  to { transform: perspective(400px) rotateY(360deg); }",
    heartbeat: "0%, 40%, 100% { transform: scale(1); }\n  20%, 60% { transform: scale(1.25); }",
    jelly: "0%, 100% { transform: scale(1, 1); }\n  30% { transform: scale(1.25, 0.75); }\n  50% { transform: scale(0.8, 1.2); }\n  70% { transform: scale(1.1, 0.9); }"
  };
  var a = $("panel-animation");
  var styleEl = document.createElement("style");
  document.head.appendChild(styleEl);
  function animation() {
    var name = $("aName").value;
    var anim = name + " " + $("aDur").value + "s " + $("aTiming").value + " " + $("aDelay").value + "s " + $("aCount").value + " " + $("aDir").value;
    var kf = "@keyframes " + name + " {\n  " + KEYFRAMES[name] + "\n}";
    styleEl.textContent = kf.replace("@keyframes " + name, "@keyframes lab-" + name);
    var el = $("aPreview");
    el.style.animation = "none";
    void el.offsetWidth;
    el.style.animation = anim.replace(name, "lab-" + name);
    $("aCode").textContent = kf + "\n\n.niffler {\n  animation: " + anim + ";\n}";
  }
  $("aReplay").addEventListener("click", animation);
  bindOutputs(a); onAny(a, animation); animation();

  // ---------- Playground ----------
  var PRESETS = {
    glass: {
      name: "Glass card",
      html: '<div class="scene">\n  <div class="glass">\n    <h2>Glassmorphism</h2>\n    <p>backdrop-filter blurs whatever is behind the card.</p>\n  </div>\n</div>',
      css: ".scene {\n  height: 100%;\n  display: grid;\n  place-items: center;\n  background: linear-gradient(135deg, #7a4cc2, #f2b631);\n}\n.scene::before {\n  content: \"\";\n  position: absolute;\n  width: 160px; height: 160px;\n  border-radius: 50%;\n  background: #ff6b9a;\n  transform: translate(-90px, -50px);\n}\n.glass {\n  position: relative;\n  width: 260px;\n  padding: 24px;\n  color: #fff;\n  border-radius: 18px;\n  background: rgba(255, 255, 255, .18);\n  border: 1px solid rgba(255, 255, 255, .4);\n  backdrop-filter: blur(12px);\n  box-shadow: 0 10px 30px rgba(0, 0, 0, .2);\n}"
    },
    neon: {
      name: "Neon button",
      html: '<div class="stage">\n  <button class="neon">Hover me</button>\n</div>',
      css: ".stage {\n  height: 100%;\n  display: grid;\n  place-items: center;\n  background: #120a1c;\n}\n.neon {\n  padding: 14px 36px;\n  font: 700 18px sans-serif;\n  letter-spacing: 3px;\n  color: #f2b631;\n  background: transparent;\n  border: 2px solid #f2b631;\n  border-radius: 10px;\n  cursor: pointer;\n  text-transform: uppercase;\n  box-shadow: 0 0 8px #f2b631, inset 0 0 8px #f2b631;\n  transition: .3s;\n}\n.neon:hover {\n  color: #120a1c;\n  background: #f2b631;\n  box-shadow: 0 0 20px #f2b631, 0 0 60px #f2b631;\n}"
    },
    loader: {
      name: "Loading spinner",
      html: '<div class="stage">\n  <div class="spinner"></div>\n  <div class="dots"><span></span><span></span><span></span></div>\n</div>',
      css: ".stage {\n  height: 100%;\n  display: flex;\n  gap: 48px;\n  align-items: center;\n  justify-content: center;\n  background: #f7f2fd;\n}\n.spinner {\n  width: 56px; height: 56px;\n  border: 6px solid #e3d7f2;\n  border-top-color: #7a4cc2;\n  border-radius: 50%;\n  animation: spin 1s linear infinite;\n}\n.dots { display: flex; gap: 8px; }\n.dots span {\n  width: 14px; height: 14px;\n  border-radius: 50%;\n  background: #f2b631;\n  animation: hop .6s ease-in-out infinite alternate;\n}\n.dots span:nth-child(2) { animation-delay: .2s; }\n.dots span:nth-child(3) { animation-delay: .4s; }\n@keyframes spin { to { transform: rotate(360deg); } }\n@keyframes hop { to { transform: translateY(-16px); } }"
    },
    flip: {
      name: "3D flip card",
      html: '<div class="stage">\n  <div class="card">\n    <div class="face front">Hover me</div>\n    <div class="face back">Hello from the back!</div>\n  </div>\n</div>',
      css: ".stage {\n  height: 100%;\n  display: grid;\n  place-items: center;\n  perspective: 800px;\n  background: #ede3f9;\n}\n.card {\n  width: 200px; height: 130px;\n  position: relative;\n  transform-style: preserve-3d;\n  transition: transform .7s;\n}\n.stage:hover .card { transform: rotateY(180deg); }\n.face {\n  position: absolute;\n  inset: 0;\n  display: grid;\n  place-items: center;\n  border-radius: 14px;\n  font: 600 18px sans-serif;\n  color: #fff;\n  backface-visibility: hidden;\n}\n.front { background: #7a4cc2; }\n.back { background: #2f9e6a; transform: rotateY(180deg); }"
    },
    navbar: {
      name: "Flexbox navbar",
      html: '<nav class="nav">\n  <strong>Logo</strong>\n  <ul>\n    <li>Home</li>\n    <li>Games</li>\n    <li>About</li>\n  </ul>\n  <button>Sign in</button>\n</nav>',
      css: ".nav {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  padding: 14px 20px;\n  background: #241733;\n  color: #fff;\n  border-radius: 12px;\n  margin: 16px;\n}\n.nav ul {\n  display: flex;\n  gap: 18px;\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n.nav button {\n  border: 0;\n  padding: 8px 16px;\n  border-radius: 999px;\n  background: #f2b631;\n  font-weight: 600;\n}"
    },
    gallery: {
      name: "Grid gallery",
      html: '<div class="gallery">\n  <div class="big">1</div><div>2</div><div>3</div>\n  <div class="wide">4</div><div>5</div><div>6</div>\n</div>',
      css: ".gallery {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));\n  grid-auto-rows: 80px;\n  gap: 10px;\n  padding: 16px;\n}\n.gallery div {\n  display: grid;\n  place-items: center;\n  font: 700 22px sans-serif;\n  color: #fff;\n  border-radius: 12px;\n  background: linear-gradient(135deg, #7a4cc2, #c38be8);\n}\n.gallery .big { grid-column: span 2; grid-row: span 2; background: linear-gradient(135deg, #f2b631, #e08a3c); }\n.gallery .wide { grid-column: span 2; }"
    }
  };
  var STORE_KEY = "cn_playground";
  var pgSelect = $("pPreset"), pgHtml = $("pHtml"), pgCss = $("pCss"), frame = $("pFrame"), pgTimer;
  pgSelect.innerHTML = Object.keys(PRESETS).map(function (k) {
    return '<option value="' + k + '">' + PRESETS[k].name + "</option>";
  }).join("");
  var saved = CN.Store.get(STORE_KEY, null);
  if (saved && saved.html !== undefined) {
    pgHtml.value = saved.html; pgCss.value = saved.css;
    if (PRESETS[saved.preset]) pgSelect.value = saved.preset;
  } else loadPreset("glass");

  function loadPreset(k) {
    pgSelect.value = k;
    pgHtml.value = PRESETS[k].html;
    pgCss.value = PRESETS[k].css;
  }
  function renderPlayground() {
    frame.srcdoc = "<!doctype html><html><head><meta charset=\"utf-8\"><style>html,body{height:100%;margin:0;font-family:system-ui,sans-serif;}</style><style>" +
      pgCss.value.replace(/<\/style/gi, "") + "</style></head><body>" + pgHtml.value + "</body></html>";
    CN.Store.set(STORE_KEY, { preset: pgSelect.value, html: pgHtml.value, css: pgCss.value });
  }
  [pgHtml, pgCss].forEach(function (el) {
    el.addEventListener("input", function () { clearTimeout(pgTimer); pgTimer = setTimeout(renderPlayground, 250); });
    el.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") return;
      e.preventDefault();
      var st = el.selectionStart;
      el.value = el.value.slice(0, st) + "  " + el.value.slice(el.selectionEnd);
      el.selectionStart = el.selectionEnd = st + 2;
    });
  });
  pgSelect.addEventListener("change", function () { loadPreset(pgSelect.value); renderPlayground(); });
  $("pReset").addEventListener("click", function () { loadPreset(pgSelect.value); renderPlayground(); });
  $("pCopy").addEventListener("click", function () { copy(pgCss.value, $("pCopy")); });

  var first = (location.hash || "#gradient").slice(1);
  openTab($("panel-" + first) ? first : "gradient");
  window.addEventListener("hashchange", function () {
    var name = location.hash.slice(1);
    if ($("panel-" + name)) openTab(name);
  });
});
