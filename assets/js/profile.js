/* Profile page */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var CN = window.CN, ALL = window.CN_LEVELS;
  var user = CN.Auth.current();
  if (!user) return;
  var $ = function (id) { return document.getElementById(id); };

  function renderDetails() {
    user = CN.Auth.current();
    $("pName").textContent = user.name;
    $("pSince").textContent = "Member since " + CN.formatDate(user.joined);
    var rows = [["Name", user.name], ["Email", user.email], ["Contact", user.phone], ["Role", user.role || "Learner"]];
    $("details").innerHTML = rows.map(function (r) {
      return "<li><span>" + r[0] + "</span><strong>" + CN.escapeHtml(r[1]) + "</strong></li>";
    }).join("");
  }

  function renderSkills() {
    $("skills").innerHTML = Object.keys(ALL).map(function (key) {
      var t = ALL[key], n = t.levels.length, done = CN.Progress.topic(key).done;
      var pct = Math.round(done.length / n * 100);
      var chips = t.levels.map(function (l, i) {
        return '<a class="level-chip' + (done.indexOf(i) > -1 ? " done" : "") + '" href="play.html?topic=' + key + "&level=" + (i + 1) + '" title="' + CN.escapeHtml(l.title) + '">' + (i + 1) + "</a>";
      }).join("");
      return '<div class="skill-row">' +
        '<div class="skill-head"><strong>' + t.name + ' progress</strong><span>' + pct + "%</span></div>" +
        '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '" aria-label="' + t.name + ' progress"><span data-w="' + pct + '"></span></div>' +
        '<div class="skill-foot"><span class="muted" style="font-size:.88rem">' + done.length + " of " + n + " levels solved</span>" +
        '<a class="btn btn-outline btn-sm" href="play.html?topic=' + key + '">' + (done.length === n ? "Replay" : done.length ? "Continue" : "Start") + "</a></div>" +
        '<div class="level-chips mt-1">' + chips + "</div>" +
        "</div>";
    }).join("");
    requestAnimationFrame(function () {
      Array.prototype.forEach.call(document.querySelectorAll("#skills .progress span"), function (s) {
        s.style.width = s.getAttribute("data-w") + "%";
      });
    });
  }

  function renderFeedback() {
    var list = CN.Feedback.list(user.email);
    $("fbList").innerHTML = list.map(function (f) {
      return '<li><time datetime="' + f.at + '">' + CN.formatDate(f.at) + "</time>" + CN.escapeHtml(f.text) + "</li>";
    }).join("");
  }

  renderDetails();
  renderSkills();
  renderFeedback();

  $("logoutBtn").addEventListener("click", function () { CN.Auth.logout(); location.href = "index.html"; });

  $("editBtn").addEventListener("click", function () {
    $("eName").value = user.name;
    $("ePhone").value = user.phone;
    $("editForm").classList.remove("hidden");
    $("details").classList.add("hidden");
    $("eName").focus();
  });
  function closeEdit() { $("editForm").classList.add("hidden"); $("details").classList.remove("hidden"); }
  $("cancelEdit").addEventListener("click", closeEdit);
  $("editForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = $("eName").value.trim(), phone = $("ePhone").value.trim();
    if (!name) return CN.toast("Name cannot be empty.");
    if (!/^\+?[0-9\s-]{7,16}$/.test(phone)) return CN.toast("Please enter a valid phone number.");
    CN.Auth.update({ name: name, phone: phone });
    renderDetails();
    closeEdit();
    CN.toast("Profile updated.");
  });

  $("resetBtn").addEventListener("click", function () {
    if (!window.confirm("Reset all of your level progress?")) return;
    CN.Progress.reset();
    renderSkills();
    CN.toast("Progress reset.");
  });

  $("fbForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var text = $("fbText").value.trim();
    if (!text) return CN.showAlert($("fbAlert"), "error", "Please write some feedback first.");
    CN.Feedback.add(user.email, text);
    $("fbText").value = "";
    CN.showAlert($("fbAlert"), "success", "Thanks! Your feedback was saved.");
    renderFeedback();
  });
});
