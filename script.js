(function () {
  "use strict";
  var companies = window.COMPANIES || [];
  var q = document.getElementById("q");
  var clearBtn = document.getElementById("clear");
  var results = document.getElementById("results");
  var empty = document.getElementById("empty");
  var count = document.getElementById("count");
  var fState = document.getElementById("f-state");
  var fType = document.getElementById("f-type");
  var fSort = document.getElementById("f-sort");
  var fWatch = document.getElementById("f-watch");
  var overlay = document.getElementById("overlay");
  var dBody = document.getElementById("d-body");
  var dClose = document.getElementById("d-close");
  var lastFocus = null;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function norm(s) { return String(s).toLowerCase().replace(/[^a-z0-9]/g, ""); }

  // Watchlist survives reloads; file:// localStorage may throw in some browsers.
  var watch = {};
  try { watch = JSON.parse(localStorage.getItem("cs-watch") || "{}"); } catch (e) { watch = {}; }
  function saveWatch() { try { localStorage.setItem("cs-watch", JSON.stringify(watch)); } catch (e) {} }

  function fill(select, values) {
    values.sort().forEach(function (v) {
      var o = document.createElement("option"); o.value = v; o.textContent = v; select.appendChild(o);
    });
  }
  fill(fState, companies.map(function (c) { return c.state; }).filter(function (v, i, a) { return a.indexOf(v) === i; }));
  fill(fType, companies.map(function (c) { return c.type; }).filter(function (v, i, a) { return a.indexOf(v) === i; }));

  function matches(c, needle) {
    if (!needle) return true;
    var hay = norm(c.name + " " + c.cin + " " + c.city + " " + c.state + " " + c.industry + " " + c.directors.join(" "));
    return needle.split(/\s+/).every(function (part) { return hay.indexOf(norm(part)) !== -1; });
  }

  function current() {
    var needle = q.value.trim().toLowerCase();
    var list = companies.filter(function (c) {
      return matches(c, needle)
        && (!fState.value || c.state === fState.value)
        && (!fType.value || c.type === fType.value)
        && (!fWatch.checked || watch[c.cin]);
    });
    var year = function (c) { return parseInt(c.cin.slice(8, 12), 10) || 0; };
    if (fSort.value === "newest") list.sort(function (a, b) { return year(b) - year(a); });
    else if (fSort.value === "oldest") list.sort(function (a, b) { return year(a) - year(b); });
    else list.sort(function (a, b) { return a.name.localeCompare(b.name); });
    return list;
  }

  function render() {
    var list = current();
    clearBtn.hidden = !q.value;
    count.textContent = list.length === companies.length
      ? "Showing all " + list.length + " companies"
      : list.length + " of " + companies.length + " companies match";
    empty.hidden = list.length > 0;
    results.innerHTML = list.map(function (c) {
      return '<li><button type="button" class="card" data-cin="' + esc(c.cin) + '" aria-label="Open profile of ' + esc(c.name) + '">'
        + '<span class="avatar" aria-hidden="true">' + esc(c.name.replace(/[^A-Za-z ]/g,'').split(' ').filter(Boolean).slice(0,2).map(function(w){return w[0]}).join('').toUpperCase()) + '</span>'
        + '<span class="star' + (watch[c.cin] ? " on" : "") + '" aria-hidden="true">' + (watch[c.cin] ? "★" : "☆") + "</span>"
        + "<h3>" + esc(c.name) + "</h3>"
        + '<span class="cin">' + esc(c.cin) + "</span>"
        + '<p class="meta">' + esc(c.city) + ", " + esc(c.state) + " · " + esc(c.industry) + "<br>Incorporated " + esc(c.incorporated) + "</p>"
        + '<span class="badge">' + esc(c.status) + " · " + esc(c.type) + "</span>"
        + "</button></li>";
    }).join("");
  }

  var STATES = { MH: "Maharashtra", KA: "Karnataka", DL: "Delhi", HR: "Haryana", WB: "West Bengal", GJ: "Gujarat", TG: "Telangana", TS: "Telangana" };
  function decode(cin) {
    var listing = cin[0] === "L" ? "Listed (L)" : "Unlisted (U)";
    var state = STATES[cin.slice(6, 8)] || cin.slice(6, 8);
    var year = cin.slice(8, 12);
    var kind = cin.slice(12, 15) === "PTC" ? "Private limited (PTC)" : "Public limited (PLC)";
    return "<ul><li>" + listing + "</li><li>Industry code " + esc(cin.slice(1, 6)) + "</li><li>State " + esc(state) + " (" + esc(cin.slice(6, 8)) + ")</li><li>Incorporation year " + esc(year) + "</li><li>" + kind + "</li><li>Registration number " + esc(cin.slice(15)) + "</li></ul>";
  }

  function openProfile(cin) {
    var c = companies.filter(function (x) { return x.cin === cin; })[0];
    if (!c) return;
    lastFocus = document.activeElement;
    dBody.innerHTML =
      '<span class="avatar" aria-hidden="true">'+esc(c.name.replace(/[^A-Za-z ]/g,'').split(' ').filter(Boolean).slice(0,2).map(function(w){return w[0]}).join('').toUpperCase())+'</span>'
      + '<h2 id="d-name">' + esc(c.name) + "</h2>"
      + '<p class="cin">' + esc(c.cin) + "</p>"
      + '<span class="badge">' + esc(c.status) + "</span>"
      + "<dl>"
      + "<dt>CIN</dt><dd>" + esc(c.cin) + "</dd>"
      + "<dt>Status</dt><dd>" + esc(c.status) + "</dd>"
      + "<dt>Incorporation date</dt><dd>" + esc(c.incorporated) + "</dd>"
      + "<dt>Company type</dt><dd>" + esc(c.type) + "</dd>"
      + "<dt>ROC</dt><dd>" + esc(c.roc) + "</dd>"
      + "<dt>Registered address</dt><dd>" + esc(c.address) + "</dd>"
      + "<dt>Industry</dt><dd>" + esc(c.industry) + "</dd>"
      + "<dt>Directors</dt><dd><ul class=\"directors\">" + c.directors.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul></dd>"
      + "</dl>"
      + '<div class="decode"><h3>Reading this CIN</h3>' + decode(c.cin) + "</div>"
      + '<div class="actions">'
      + '<button type="button" id="d-watch" class="primary">' + (watch[c.cin] ? "★ On watchlist — tap to remove" : "☆ Add to watchlist") + "</button>"
      + '<button type="button" id="d-copy">Copy CIN</button>'
      + '<a href="https://www.filesure.in/company/' + encodeURIComponent(c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")) + "/" + esc(c.cin) + '" target="_blank" rel="noopener">View on FileSure ↗</a>'
      + "</div>";
    overlay.hidden = false;
    dClose.focus();
    document.getElementById("d-watch").addEventListener("click", function () {
      if (watch[c.cin]) delete watch[c.cin]; else watch[c.cin] = true;
      saveWatch(); render(); openProfile(c.cin);
    });
    document.getElementById("d-copy").addEventListener("click", function () {
      var btn = this;
      function done() { btn.textContent = "Copied ✓"; }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(c.cin).then(done, done);
      else done();
    });
  }

  function closeProfile() {
    overlay.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  results.addEventListener("click", function (e) {
    var card = e.target.closest ? e.target.closest(".card") : null;
    if (card) openProfile(card.getAttribute("data-cin"));
  });
  dClose.addEventListener("click", closeProfile);
  overlay.addEventListener("click", function (e) { if (e.target === overlay) closeProfile(); });

  [q, fState, fType, fSort, fWatch].forEach(function (el) {
    el.addEventListener("input", render);
    el.addEventListener("change", render);
  });
  clearBtn.addEventListener("click", function () { q.value = ""; render(); q.focus(); });
  document.querySelectorAll(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () { q.value = chip.getAttribute("data-q"); render(); q.focus(); });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !overlay.hidden) { closeProfile(); return; }
    var typing = /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName);
    if (e.key === "/" && !typing) { e.preventDefault(); q.focus(); q.select(); return; }
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && overlay.hidden) {
      var cards = Array.prototype.slice.call(results.querySelectorAll(".card"));
      if (!cards.length) return;
      var i = cards.indexOf(document.activeElement);
      if (document.activeElement === q && e.key === "ArrowDown") { e.preventDefault(); cards[0].focus(); }
      else if (i !== -1) {
        e.preventDefault();
        var next = e.key === "ArrowDown" ? Math.min(i + 1, cards.length - 1) : Math.max(i - 1, 0);
        cards[next].focus();
      }
    }
  });

  render();
})();
