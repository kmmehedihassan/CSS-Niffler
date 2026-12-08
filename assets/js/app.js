/* CSS Niffler — shared app logic (storage, accounts, progress, layout) */
(function () {
  "use strict";

  var KEYS = {
    users: "cn_users",
    session: "cn_session",
    progress: "cn_progress",
    feedback: "cn_feedback",
    messages: "cn_messages"
  };

  // ---------- Safe storage ----------
  var memory = {};
  var Store = {
    get: function (key, fallback) {
      try {
        var raw = window.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) {
        return key in memory ? memory[key] : fallback;
      }
    },
    set: function (key, value) {
      memory[key] = value;
      try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode */ }
    },
    remove: function (key) {
      delete memory[key];
      try { window.localStorage.removeItem(key); } catch (e) { /* ignore */ }
    }
  };

  // ---------- Helpers ----------
  function escapeHtml(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function hashPassword(pass) {
    var salted = "css-niffler::" + pass;
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      return window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(salted)).then(function (buf) {
        return Array.prototype.map.call(new Uint8Array(buf), function (b) {
          return ("0" + b.toString(16)).slice(-2);
        }).join("");
      });
    }
    // Fallback (non-secure contexts): simple FNV-1a hash
    var h = 0x811c9dc5;
    for (var i = 0; i < salted.length; i++) {
      h ^= salted.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return Promise.resolve("fnv-" + h.toString(16));
  }

  function normEmail(email) { return String(email || "").trim().toLowerCase(); }

  // ---------- Accounts ----------
  var Auth = {
    users: function () { return Store.get(KEYS.users, {}); },
    current: function () {
      var email = Store.get(KEYS.session, null);
      if (!email) return null;
      var user = Auth.users()[email];
      return user || null;
    },
    register: function (data) {
      var name = String(data.name || "").trim();
      var email = normEmail(data.email);
      var phone = String(data.phone || "").trim();
      var pass = String(data.pass || "");
      if (!name || !email || !phone || !pass) return Promise.reject("Please fill in all the fields.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Promise.reject("Please enter a valid email address.");
      if (!/^\+?[0-9\s-]{7,16}$/.test(phone)) return Promise.reject("Please enter a valid phone number (7–15 digits).");
      if (pass.length < 6) return Promise.reject("Password must be at least 6 characters.");
      if (data.confirm !== undefined && data.confirm !== pass) return Promise.reject("Passwords do not match.");
      var users = Auth.users();
      if (users[email]) return Promise.reject("An account with this email already exists.");
      return hashPassword(pass).then(function (hash) {
        users[email] = { name: name, email: email, phone: phone, pass: hash, role: "Learner", joined: new Date().toISOString() };
        Store.set(KEYS.users, users);
        Auth.startSession(email);
        return users[email];
      });
    },
    login: function (email, pass) {
      email = normEmail(email);
      if (!email || !pass) return Promise.reject("Please fill in all the fields.");
      var user = Auth.users()[email];
      return hashPassword(pass).then(function (hash) {
        if (!user || user.pass !== hash) throw "Email or password does not match.";
        Auth.startSession(email);
        return user;
      });
    },
    startSession: function (email) {
      Store.set(KEYS.session, email);
      Progress.mergeGuestInto(email);
    },
    logout: function () { Store.remove(KEYS.session); },
    update: function (fields) {
      var user = Auth.current();
      if (!user) return null;
      var users = Auth.users();
      if (fields.name !== undefined) users[user.email].name = String(fields.name).trim() || user.name;
      if (fields.phone !== undefined) users[user.email].phone = String(fields.phone).trim() || user.phone;
      Store.set(KEYS.users, users);
      return users[user.email];
    },
    require: function () {
      if (!Auth.current()) {
        var here = location.pathname.split("/").pop() || "index.html";
        location.replace("login.html?next=" + encodeURIComponent(here + location.search));
        return false;
      }
      return true;
    }
  };

  // ---------- Progress ----------
  var Progress = {
    key: function () {
      var email = Store.get(KEYS.session, null);
      return email && Auth.users()[email] ? email : "guest";
    },
    all: function () { return Store.get(KEYS.progress, {}); },
    topic: function (topic) {
      var all = Progress.all();
      var mine = all[Progress.key()] || {};
      var t = mine[topic] || { done: [], answers: {} };
      t.done = t.done || [];
      t.answers = t.answers || {};
      return t;
    },
    save: function (topic, data) {
      var all = Progress.all();
      var k = Progress.key();
      all[k] = all[k] || {};
      all[k][topic] = data;
      Store.set(KEYS.progress, all);
    },
    complete: function (topic, idx, answer) {
      var t = Progress.topic(topic);
      if (t.done.indexOf(idx) === -1) t.done.push(idx);
      t.answers[idx] = answer;
      Progress.save(topic, t);
    },
    saveAnswer: function (topic, idx, answer) {
      var t = Progress.topic(topic);
      t.answers[idx] = answer;
      Progress.save(topic, t);
    },
    reset: function () {
      var all = Progress.all();
      delete all[Progress.key()];
      Store.set(KEYS.progress, all);
    },
    mergeGuestInto: function (email) {
      var all = Progress.all();
      var guest = all.guest;
      if (!guest) return;
      all[email] = all[email] || {};
      Object.keys(guest).forEach(function (topic) {
        var g = guest[topic], u = all[email][topic] || { done: [], answers: {} };
        (g.done || []).forEach(function (i) { if (u.done.indexOf(i) === -1) u.done.push(i); });
        Object.keys(g.answers || {}).forEach(function (i) { if (!(i in u.answers)) u.answers[i] = g.answers[i]; });
        all[email][topic] = u;
      });
      delete all.guest;
      Store.set(KEYS.progress, all);
    }
  };

  // ---------- Feedback & messages ----------
  var Feedback = {
    list: function (email) {
      return Store.get(KEYS.feedback, []).filter(function (f) { return f.email === email; });
    },
    add: function (email, text) {
      var all = Store.get(KEYS.feedback, []);
      all.unshift({ email: email, text: text, at: new Date().toISOString() });
      Store.set(KEYS.feedback, all);
    }
  };
  var Messages = {
    add: function (msg) {
      var all = Store.get(KEYS.messages, []);
      msg.at = new Date().toISOString();
      all.unshift(msg);
      Store.set(KEYS.messages, all);
    }
  };

  // ---------- Layout ----------
  var NAV = [
    { href: "index.html", label: "Home", page: "home" },
    { href: "games.html", label: "Games", page: "games" },
    { href: "lab.html", label: "CSS Lab", page: "lab" },
    { href: "about.html", label: "About", page: "about" },
    { href: "contact.html", label: "Contact", page: "contact" }
  ];

  function renderHeader() {
    var host = document.getElementById("site-header");
    if (!host) return;
    var page = document.body.getAttribute("data-page");
    var user = Auth.current();
    var links = NAV.map(function (n) {
      return '<li><a href="' + n.href + '"' + (n.page === page ? ' class="active" aria-current="page"' : "") + ">" + n.label + "</a></li>";
    });
    if (user) {
      links.push('<li><a href="profile.html"' + (page === "profile" ? ' class="active" aria-current="page"' : "") + ">Profile</a></li>");
      links.push('<li class="nav-cta"><a href="#" data-logout>Logout</a></li>');
    } else {
      links.push('<li class="nav-cta"><a href="login.html"' + (page === "login" || page === "register" ? ' class="active"' : "") + ">Login / Register</a></li>");
    }
    host.className = "site-header";
    host.innerHTML =
      '<div class="container nav">' +
      '<a class="brand" href="index.html"><img src="assets/img/niffler-180.webp" alt="" width="44" height="44">CSS Niffler</a>' +
      '<button class="nav-toggle" type="button" aria-label="Toggle menu" aria-expanded="false"><span></span></button>' +
      '<ul class="nav-links">' + links.join("") + "</ul>" +
      "</div>";
    var toggle = host.querySelector(".nav-toggle");
    toggle.addEventListener("click", function () {
      var open = host.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    var out = host.querySelector("[data-logout]");
    if (out) out.addEventListener("click", function (e) {
      e.preventDefault();
      Auth.logout();
      location.href = "index.html";
    });
  }

  function renderFooter() {
    var host = document.getElementById("site-footer");
    if (!host) return;
    host.className = "site-footer";
    host.innerHTML =
      '<div class="container">' +
      '<div class="footer-grid">' +
      '<a class="brand" href="index.html"><img src="assets/img/niffler-180.webp" alt="" width="44" height="44">CSS Niffler</a>' +
      '<ul class="footer-links">' +
      NAV.map(function (n) { return '<li><a href="' + n.href + '">' + n.label + "</a></li>"; }).join("") +
      '<li><a href="https://github.com/kmmehedihassan/css-niffler" target="_blank" rel="noopener">GitHub</a></li>' +
      "</ul></div>" +
      '<div class="footer-bottom">&copy; ' + new Date().getFullYear() + " CSS Niffler &middot; Made by Team El-Mayarah, IUT CSE &middot; Learn CSS with fun</div>" +
      "</div>";
  }

  var toastTimer;
  function toast(text) {
    var el = document.querySelector(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = text;
    requestAnimationFrame(function () { el.classList.add("show"); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2600);
  }

  function showAlert(el, type, text) {
    if (!el) return;
    el.className = "alert alert-" + type;
    el.textContent = text;
    el.classList.remove("hidden");
  }

  function formatDate(iso) {
    try {
      return new Date(iso).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
    } catch (e) { return iso; }
  }

  window.CN = {
    Store: Store, Auth: Auth, Progress: Progress, Feedback: Feedback, Messages: Messages,
    escapeHtml: escapeHtml, toast: toast, showAlert: showAlert, formatDate: formatDate
  };

  document.addEventListener("DOMContentLoaded", function () {
    renderHeader();
    renderFooter();
  });
})();
