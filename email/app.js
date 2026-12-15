/* Mock Outlook (edu) — UI. Display-only: nothing is verified, sent or requested. */
(function () {
  "use strict";
  var D = window.MM_DATA, esc = D.esc, DAY = D.DAY, sod = D.startOfDay;
  var CFG = window.EMAIL_CONFIG || {};
  var root = document.getElementById("root");
  var toastEl = document.getElementById("toast");

  // ------------------------------------------------------------------ utils
  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} },
  };
  var SESSION = "mm.session";
  function $(s, r) { return (r || document).querySelector(s); }
  function mobile() { return window.matchMedia("(max-width: 760px)").matches; }
  function standalone() { return window.matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches || navigator.standalone === true; }

  // icons (20x20 grid, stroked)
  var I = {
    mail: '<rect x="2.5" y="4.5" width="15" height="11" rx="1.5"/><path d="M3 5.5l7 5.5 7-5.5"/>',
    mailopen: '<path d="M3 8l7-5 7 5v8a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M3 8l7 5 7-5"/>',
    inbox: '<path d="M3 11l2-6h10l2 6v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M3 11h4l1 2h4l1-2h4"/>',
    send: '<path d="M3 10L17 3l-4 14-3.5-5.5z"/><path d="M9.5 11.5L17 3"/>',
    draft: '<path d="M4 16l1-4 8-8 3 3-8 8z"/><path d="M11 6l3 3"/>',
    archive: '<rect x="3" y="4" width="14" height="4" rx="1"/><path d="M4 8v7a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V8"/><path d="M8 11.5h4"/>',
    trash: '<path d="M4 6h12M8 6V4h4v2M5.5 6l.7 10h7.6l.7-10M8.5 9v5M11.5 9v5"/>',
    junk: '<circle cx="10" cy="10" r="7"/><path d="M5 15L15 5"/>',
    flag: '<path d="M5 17V3M5 4h10l-2 3.5 2 3.5H5"/>',
    reply: '<path d="M8 5L3 9.5 8 14"/><path d="M3 9.5h8a6 6 0 0 1 6 6"/>',
    replyall: '<path d="M7 5L2 9.5 7 14M10 5L5 9.5l5 4.5"/><path d="M7.5 9.5h4a5.5 5.5 0 0 1 5.5 5.5"/>',
    forward: '<path d="M12 5l5 4.5-5 4.5"/><path d="M17 9.5H9a6 6 0 0 0-6 6"/>',
    search: '<circle cx="8.5" cy="8.5" r="5.5"/><path d="M13 13l4 4"/>',
    gear: '<circle cx="10" cy="10" r="2.5"/><path d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M4.7 15.3l1.4-1.4M13.9 6.1l1.4-1.4"/>',
    bell: '<path d="M5 14V9a5 5 0 0 1 10 0v5l1.5 2h-13z"/><path d="M8.5 17.5h3"/>',
    help: '<circle cx="10" cy="10" r="7.5"/><path d="M7.8 8a2.3 2.3 0 1 1 3.3 2c-.7.4-1.1.9-1.1 1.7M10 14.3v.2"/>',
    waffle: '<g fill="currentColor" stroke="none"><circle cx="4" cy="4" r="1.3"/><circle cx="10" cy="4" r="1.3"/><circle cx="16" cy="4" r="1.3"/><circle cx="4" cy="10" r="1.3"/><circle cx="10" cy="10" r="1.3"/><circle cx="16" cy="10" r="1.3"/><circle cx="4" cy="16" r="1.3"/><circle cx="10" cy="16" r="1.3"/><circle cx="16" cy="16" r="1.3"/></g>',
    back: '<path d="M12 4L6 10l6 6"/>',
    menu: '<path d="M3 5h14M3 10h14M3 15h14"/>',
    plus: '<path d="M10 4v12M4 10h12"/>',
    cal: '<rect x="3" y="4.5" width="14" height="12" rx="1.5"/><path d="M3 8.5h14M7 3v3M13 3v3"/>',
    people: '<circle cx="8" cy="7" r="3"/><path d="M2.5 16c0-3 2.5-5 5.5-5s5.5 2 5.5 5M14 4.5a2.5 2.5 0 0 1 0 5M15.5 11.5c1.5.6 2.5 2 2.5 4"/>',
    todo: '<circle cx="10" cy="10" r="7"/><path d="M6.8 10.2l2.2 2.3 4.2-4.6"/>',
    clip: '<path d="M14.5 9l-5 5a3 3 0 0 1-4.2-4.2l5.5-5.5a2 2 0 0 1 2.8 2.8L8 12.5a1 1 0 0 1-1.4-1.4L11.5 6"/>',
    more: '<g fill="currentColor" stroke="none"><circle cx="4.5" cy="10" r="1.3"/><circle cx="10" cy="10" r="1.3"/><circle cx="15.5" cy="10" r="1.3"/></g>',
    close: '<path d="M5 5l10 10M15 5L5 15"/>',
    chev: '<path d="M6 8l4 4 4-4"/>',
    key: '<circle cx="6.5" cy="13.5" r="3"/><path d="M8.7 11.3L16 4M13 7l2 2M11 9l1.5 1.5"/>',
    chevr: '<path d="M7.5 3.5L14 10l-6.5 6.5"/>',
    alert: '<path d="M10 3l8 14H2z"/><path d="M10 8v4M10 14.3v.2"/>',
  };
  function ic(n, s) { s = s || 20; return '<svg class="ic" width="' + s + '" height="' + s + '" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[n] + "</svg>"; }

  var toastT;
  function toast(msg, undo) {
    toastEl.innerHTML = "<span>" + esc(msg) + "</span>" + (undo ? '<button data-a="undo">Undo</button>' : "");
    toastEl.classList.add("on"); clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove("on"); }, undo ? 6000 : 3200);
  }
  var DEMO = "Loading\u2026";

  // ---------------------------------------------------------------- branding
  // Logo sets come from config.js (up to 4). The chosen set index is remembered on this device.
  var SETKEY = "mm.set";
  function setsList() { var l = CFG.sets && CFG.sets.length ? CFG.sets.slice(0, 4) : [CFG]; return l; }
  function activeSet() { var i = parseInt(store.get(SETKEY), 10); return i >= 0 && i < setsList().length ? i : 0; }
  function getBrand() { return Object.assign({ name: "", school: "", accent: "#0f6cbd", banner: "", square: "", background: "" }, setsList()[activeSet()]); }
  function shade(hex, f) {
    var n = parseInt(hex.replace("#", ""), 16); if (isNaN(n)) return "#115ea3";
    var c = [n >> 16, (n >> 8) & 255, n & 255].map(function (v) { return Math.max(0, Math.round(v * f)); });
    return "#" + c.map(function (v) { return (v < 16 ? "0" : "") + v.toString(16); }).join("");
  }
  function applyTheme() {
    var a = getBrand().accent, st = document.documentElement.style;
    st.setProperty("--blue", a); st.setProperty("--blue-dark", shade(a, 0.85));
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = a;
  }

  // -------------------------------------------------------------- fullscreen
  function isFS() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function goFS() {
    var el = document.documentElement, f = el.requestFullscreen || el.webkitRequestFullscreen;
    if (!f || isFS()) return;
    try {
      var p = f.call(el, { navigationUI: "hide" });
      if (p && p.then) p.then(function () { try { navigator.keyboard && navigator.keyboard.lock && navigator.keyboard.lock(["Escape"]).catch(function () {}); } catch (e) {} }).catch(function () {});
    } catch (e) {}
  }
  // Any tap/click/Enter re-enters full screen if it was dropped.
  ["pointerup", "keydown"].forEach(function (ev) {
    document.addEventListener(ev, function (e) { if (ev === "keydown" && e.key !== "Enter") return; if (!standalone() && !isFS()) goFS(); }, true);
  });

  // ------------------------------------------------------------------ state
  var S = { email: null, mb: null, folder: "inbox", sel: null, cur: null, q: "", tab: "focused", view: "list", drawer: false, menu: false, searching: false, undo: null };
  var C = null; // compose
  var gate = { step: 1, email: "" };

  function key(mb) { return "mm.mb." + mb.email.toLowerCase() + "|" + (getBrand().school || ""); }
  function save() {
    if (!S.mb) return;
    var over = {}, user = [], have = {};
    S.mb.emails.forEach(function (e) { if (e.user) user.push(e); else { have[e.id] = 1; over[e.id] = { folder: e.folder, read: e.read, flag: e.flag }; } });
    var all = D.generateMailbox(S.mb.email, getBrand().school, Date.now(), S.mb.seed).emails;
    store.set(key(S.mb), { v: 4, seed: S.mb.seed, over: over, user: user, deleted: all.filter(function (e) { return !have[e.id]; }).map(function (e) { return e.id; }) });
  }
  function get(id) { for (var i = 0; i < S.mb.emails.length; i++) if (S.mb.emails[i].id === id) return S.mb.emails[i]; return null; }

  // ------------------------------------------------------------ formatting
  var DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  function fmtTime(ms) { return new Date(ms).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }); }
  function daysAgo(ms) { return Math.round((sod(Date.now()) - sod(ms)) / DAY); }
  function fmtList(ms) {
    var n = daysAgo(ms), d = new Date(ms);
    if (n <= 0) return fmtTime(ms);
    if (n < 7) return DOW[d.getDay()] + " " + fmtTime(ms);
    return d.getMonth() + 1 + "/" + d.getDate() + "/" + d.getFullYear();
  }
  function fmtFull(ms) { var d = new Date(ms); return DOW[d.getDay()] + " " + (d.getMonth() + 1) + "/" + d.getDate() + "/" + d.getFullYear() + " " + fmtTime(ms); }
  function fmtLong(ms) { return new Date(ms).toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" }) + " " + fmtTime(ms); }
  function sow(ms) { return sod(ms) - new Date(ms).getDay() * DAY; }
  function groupOf(ms) {
    var n = daysAgo(ms); if (n <= 0) return "Today"; if (n === 1) return "Yesterday";
    var w = Math.round((sow(Date.now()) - sow(ms)) / (7 * DAY));
    return w <= 0 ? "This week" : w === 1 ? "Last week" : w === 2 ? "Two weeks ago" : w === 3 ? "Three weeks ago" : "Older";
  }
  var COLORS = ["#0f6cbd", "#8764b8", "#ca5010", "#038387", "#c239b3", "#498205", "#b146c2", "#da3b01", "#005b70", "#7a7574", "#8e562e", "#4f6bed"];
  function initials(n) {
    var w = n.replace(/^(Dr|Prof)\.\s+/, "").split(/[\s,]+/).filter(function (x) { return x && !/^(of|the|and|&|for)$/i.test(x); });
    if (!w.length) return "?";
    return (w[0][0] + (w.length > 1 ? w[w.length - 1][0] : "")).toUpperCase();
  }
  function avatar(n) { return '<div class="av" style="background:' + COLORS[D.hash(n) % COLORS.length] + '" aria-hidden="true">' + esc(initials(n)) + "</div>"; }
  function inline(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\[\[(.+?)\]\]/g, '<a href="#" data-nop>$1</a>').replace(/\n/g, "<br>");
  }
  function bodyHtml(paras) {
    var out = "", list = [];
    function flush() { if (list.length) { out += "<ul>" + list.map(function (l) { return "<li>" + inline(l) + "</li>"; }).join("") + "</ul>"; list = []; } }
    paras.forEach(function (p) { if (/^- /.test(p)) list.push(p.slice(2)); else { flush(); out += "<p>" + inline(p) + "</p>"; } });
    flush(); return out;
  }
  function plain(e) { return e.body.map(function (p) { return p.replace(/\*\*|\[\[|\]\]/g, ""); }).join("\n\n"); }
  function names(a) { return a.map(function (x) { return x.name; }).join("; "); }
  function ftype(n) {
    var x = (n.split(".").pop() || "").toLowerCase();
    return x === "pdf" ? ["PDF", "#c50f1f"] : /^docx?$/.test(x) ? ["DOC", "#185abd"] : /^xlsx?$/.test(x) ? ["XLS", "#107c41"] : /^pptx?$/.test(x) ? ["PPT", "#c43e1c"] : [x.slice(0, 3).toUpperCase() || "FILE", "#616161"];
  }

  // --------------------------------------------------------------- folders
  var FOLDERS = [
    { id: "inbox", n: "Inbox", i: "inbox" }, { id: "junk", n: "Junk Email", i: "junk" }, { id: "drafts", n: "Drafts", i: "draft" },
    { id: "sent", n: "Sent Items", i: "send" }, { id: "deleted", n: "Deleted Items", i: "trash" }, { id: "archive", n: "Archive", i: "archive" },
  ];
  function fname(id) { return FOLDERS.filter(function (f) { return f.id === id; })[0].n; }
  function count(id) {
    var c = 0; S.mb.emails.forEach(function (e) { if (e.folder === id && (id === "drafts" || !e.read)) c++; });
    return id === "inbox" || id === "drafts" || id === "junk" ? c : 0;
  }
  function haystack(e) { return (e.subj + " " + e.from.name + " " + e.from.email + " " + names(e.to) + " " + plain(e)).toLowerCase(); }
  function visible() {
    var q = S.q.trim().toLowerCase();
    var a = S.mb.emails.filter(function (e) {
      if (e.folder !== S.folder) return false;
      if (q) return haystack(e).indexOf(q) > -1;
      return S.folder !== "inbox" || (e.other ? "other" : "focused") === S.tab;
    });
    return a.sort(function (x, y) { return y.date - x.date; });
  }

  // ------------------------------------------------------------------ gate
  var DEFAULT_BG = "linear-gradient(135deg, #dfe8f1 0%, #f3f5f8 55%, #e4eaf1 100%)", fx = null;
  function bgValue(nb) { return nb.background ? 'url("' + nb.background + '")' : DEFAULT_BG; }
  function commitFx() {
    if (!fx) return; cancelAnimationFrame(fx.raf); fx.el.remove();
    var bg = $("#gatebg"); if (bg) { bg.style.backgroundImage = bgValue(fx.brand); } fx = null;
  }
  // New set's background grows out from the centre with a soft, gradient edge.
  function revealTo(nb) {
    commitFx();
    var bg = $("#gatebg"); if (!bg) return;
    var el = document.createElement("div"); el.className = "gfx"; el.style.backgroundImage = bgValue(nb);
    bg.insertBefore(el, bg.firstChild);
    fx = { el: el, brand: nb };
    var t0 = performance.now(), mine = fx;
    (function step(t) {
      var p = Math.min(1, (t - t0) / 850), e = 1 - Math.pow(1 - p, 3);
      el.style.setProperty("--r", e * 140 + "%");
      if (p < 1) mine.raf = requestAnimationFrame(step); else if (fx === mine) commitFx();
    })(t0);
  }
  function renderGate() {
    var b = getBrand(), info = gate.email ? D.parseEmail(gate.email, b.school) : null;
    document.title = "Sign in to your account"; applyTheme();
    var sl = setsList(), picker = "";
    if (sl.length > 1) {
      picker = '<button type="button" class="setnext" id="setnext" aria-label="Switch theme">' + ic("chevr", 28) + "</button>";
    }
    var inner;
    if (gate.step === 1) {
      inner = '<form id="gform" novalidate><h1>Sign in</h1>' +
        '<input class="gin" id="gem" type="email" inputmode="email" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Email" aria-label="Email" value="' + esc(gate.email) + '">' +
        '<div class="gerr" id="gerr" role="alert"></div>' + picker +
        '<p class="gsub">No account? <a href="#" data-nop>Create one!</a></p><p class="gsub"><a href="#" data-nop>Can’t access your account?</a></p>' +
        '<div class="gact"><button class="gbtn" type="submit">Next</button></div></form>';
    } else {
      inner = '<div class="gback"><button data-a="gback" aria-label="Back" class="ib" style="width:28px;height:28px;color:#1b1b1b">' + ic("back") + "</button><span>" + esc(gate.email) + "</span></div>" +
        "<h1>Stay signed in?</h1><p>Do this to reduce the number of times you are asked to sign in.</p>" +
        '<label class="gchk"><input type="checkbox" id="gdont"> Don’t show this again</label>' +
        '<div class="gact"><button class="gbtn sec" data-a="gno">No</button><button class="gbtn" data-a="gyes" id="gyes">Yes</button></div>';
    }
    root.innerHTML = '<div class="gate' + (b.background ? "" : " nobg") + '" id="gatebg"><main class="gcard">' +
      (b.banner ? '<img class="gbanner" id="gban" alt="' + esc(info ? info.school : "") + '">' : "") + inner +
      '<div class="gfoot"><a href="#" data-nop>Terms of use</a><a href="#" data-nop>Privacy &amp; cookies</a><a href="#" data-nop>…</a></div></main>' +
      "</div>";
    $("#gatebg").style.backgroundImage = bgValue(b);
    if (b.banner) $("#gban").src = b.banner;
    var f = $("#gform");
    if (f) {
      f.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var v = $("#gem").value.trim();
        if (!/^[^\s@]+@[^\s@]+\.edu$/i.test(v)) { $("#gem").classList.add("bad"); $("#gerr").textContent = "Enter a valid email address."; return; }
        gate.email = v; goFS(); startSession(true);
      });
      $("#gem").addEventListener("input", function () { this.classList.remove("bad"); $("#gerr").textContent = ""; });
      var nxt = $("#setnext");
      if (nxt) {
        var shown = activeSet(), count = setsList().length;
        var goTo = function (i) { // switch theme (shared by the arrow + swipe); wraps back to the first set
          i = (i + count) % count; if (i === shown) return;
          shown = i; store.set(SETKEY, i); applyTheme(); revealTo(getBrand());
          var im = $("#gban"), nb = getBrand();
          if (im && nb.banner) { im.style.opacity = 0; setTimeout(function () { im.src = getBrand().banner; im.style.opacity = 1; }, 160); }
        };
        nxt.addEventListener("click", function () { goTo(shown + 1); });
        // swipe left/right anywhere on the sign-in screen also changes theme
        var sx, sy, swiping = false, gbg = $("#gatebg");
        gbg.addEventListener("pointerdown", function (ev) {
          swiping = !ev.target.closest("input, button, a, label"); sx = ev.clientX; sy = ev.clientY;
        });
        gbg.addEventListener("pointerup", function (ev) {
          if (!swiping) return; swiping = false;
          var dx = ev.clientX - sx, dy = ev.clientY - sy;
          if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
          goTo(shown + (dx < 0 ? 1 : -1));
        });
        gbg.addEventListener("pointercancel", function () { swiping = false; });
      }
      if (!mobile()) $("#gem").focus();
    }
  }

  function startSession(stay) {
    var email = gate.email;
    store.del("mm.mb." + email.toLowerCase() + "|" + (getBrand().school || "")); // new sign-in => new random mailbox
    (stay ? localStorage : sessionStorage).setItem(SESSION, email);
    root.innerHTML = '<div class="splash"><div class="word">Outlook</div><div class="bar"><i></i></div></div>';
    document.title = "Outlook";
    setTimeout(function () { enterMailbox(email); }, 1400);
  }
  function signOut() {
    try { localStorage.removeItem(SESSION); sessionStorage.removeItem(SESSION); } catch (e) {}
    S.mb = null; C = null; gate = { step: 1, email: "" }; renderGate();
  }

  // --------------------------------------------------------------- mailbox
  function enterMailbox(email) {
    var b = getBrand(), k = "mm.mb." + email.toLowerCase() + "|" + (b.school || "");
    // Seeded mail is regenerated on every load (so every date is relative to today);
    // only the user's own changes are stored and re-applied on top.
    // Each fresh sign-in gets a new random seed (=> a different random set of emails);
    // reloading the page keeps the same seed so the mailbox stays put.
    var st = store.get(k), seed = st && st.v === 4 ? st.seed : Math.floor(Math.random() * 2147483647);
    var mb = D.generateMailbox(email, b.school, Date.now(), seed);
    if (st && st.v === 4) {
      var ids = {}; mb.emails.forEach(function (e) { ids[e.id] = e; });
      Object.keys(st.over).forEach(function (id) { if (ids[id]) Object.assign(ids[id], st.over[id]); });
      var gone = {}; st.deleted.forEach(function (id) { gone[id] = 1; });
      mb.emails = mb.emails.filter(function (e) { return !gone[e.id]; }).concat(st.user);
    }
    S = { email: email, mb: mb, folder: "inbox", sel: null, cur: null, q: "", tab: "focused", view: "list", drawer: false, menu: false, searching: false, undo: null };
    save(); // persist the seed right away so a reload keeps this same mailbox
    buildApp();
  }

  function buildApp() {
    var mb = S.mb, ini = initials(mb.name);
    document.title = "Mail - " + mb.name + " - Outlook"; applyTheme();
    root.innerHTML =
      '<div class="app" id="app" data-view="list">' +
      '<header class="top">' +
      '<button class="ib hamb" data-a="menu" aria-label="Toggle folder pane">' + ic("menu") + "</button>" +
      '<button class="ib waffle" data-a="nyi" aria-label="App launcher">' + ic("waffle") + "</button>" +
      '<div class="brand">Outlook</div><div class="mtitle" id="mtitle"></div>' +
      '<div class="search" id="search" role="search">' + ic("search", 16) +
      '<input id="q" type="search" placeholder="Search" aria-label="Search mail" autocomplete="off" autocorrect="off" spellcheck="false">' +
      '<button class="clr" data-a="clr" aria-label="Clear search">' + ic("close", 14) + "</button></div>" +
      '<div class="spacer"></div>' +
      '<button class="ib dsk" data-a="nyi" aria-label="Notifications">' + ic("bell") + "</button>" +
      '<button class="ib dsk" data-a="nyi" aria-label="Settings">' + ic("gear") + "</button>" +
      '<button class="ib dsk" data-a="nyi" aria-label="Help">' + ic("help") + "</button>" +
      '<button class="ib msearch" data-a="srch" aria-label="Search">' + ic("search") + "</button>" +
      '<button class="pbtn" data-a="profile" aria-haspopup="menu" aria-label="Account manager for ' + esc(mb.name) + '">' + esc(ini) + "</button>" +
      "</header>" +
      '<div class="mbody">' +
      '<nav class="rail" aria-label="Apps"><button class="on" aria-label="Mail" aria-current="page">' + ic("mail", 22) + '</button><button data-a="nyi" aria-label="Calendar">' + ic("cal", 22) + '</button><button data-a="nyi" aria-label="People">' + ic("people", 22) + '</button><button data-a="nyi" aria-label="To Do">' + ic("todo", 22) + "</button></nav>" +
      '<aside class="folders" id="folders" aria-label="Folders"></aside><div class="scrim" data-a="scrim"></div>' +
      '<section class="listpane" aria-label="Message list">' +
      '<div class="cmd" id="cmd"></div><div class="lhead" id="lhead"></div><div class="lsub" id="lsub"></div>' +
      '<div class="list" id="list" role="listbox" tabindex="0" aria-label="Message list"></div></section>' +
      '<section class="readpane" id="read" aria-label="Reading pane"></section>' +
      '<button class="fab" data-a="new" aria-label="New mail">' + ic("plus", 24) + "</button>" +
      "</div>" +
      '<nav class="bottom" aria-label="Apps"><button class="on" aria-current="page">' + ic("mail", 24) + '<span>Mail</span><i class="badge" id="bbadge"></i></button><button data-a="nyi">' + ic("cal", 24) + '<span>Calendar</span></button><button data-a="nyi">' + ic("people", 24) + "<span>People</span></button></nav>" +
      '<div id="cmpHost"></div><div id="menuHost"></div></div>';
    $("#q").addEventListener("input", function () { S.q = this.value; $("#search").classList.toggle("has", !!S.q); renderList(); });
    $("#list").addEventListener("keydown", onListKey);
    renderAll();
  }

  function renderAll() { renderChrome(); renderList(); renderRead(); }

  function renderChrome() {
    var mb = S.mb, app = $("#app");
    app.dataset.view = S.view; app.classList.toggle("drawer", S.drawer); app.classList.toggle("searching", S.searching);
    $("#mtitle").textContent = fname(S.folder);
    var html = '<div class="fhead">' + ic("chev", 16) + "<span>" + esc(mb.email) + "</span></div>";
    FOLDERS.forEach(function (f) {
      var c = count(f.id);
      html += '<button class="fitem' + (S.folder === f.id ? " on" : "") + '" data-a="folder" data-f="' + f.id + '"' + (S.folder === f.id ? ' aria-current="true"' : "") + ">" + ic(f.i) + '<span class="fn">' + f.n + "</span>" + (c ? '<span class="cnt" aria-label="' + c + (f.id === "drafts" ? " drafts" : " unread") + '">' + c + "</span>" : "") + "</button>";
    });
    $("#folders").innerHTML = html;
    var has = !!S.sel, e = has && get(S.sel), inb = S.folder === "inbox";
    $("#cmd").innerHTML = '<button class="newbtn" data-a="new">' + ic("mail", 18) + "<span>New mail</span></button>" +
      '<button class="cb" data-a="del"' + (has ? "" : " disabled") + ">" + ic("trash", 18) + "<span>Delete</span></button>" +
      '<button class="cb" data-a="arch"' + (has && S.folder !== "archive" ? "" : " disabled") + ">" + ic("archive", 18) + "<span>Archive</span></button>" +
      '<button class="cb" data-a="' + (S.folder === "junk" ? "notjunk" : "junk") + '"' + (has ? "" : " disabled") + ">" + ic("junk", 18) + "<span>" + (S.folder === "junk" ? "Not junk" : "Junk") + "</span></button>" +
      '<button class="cb ico" data-a="markall" title="Mark all as read" aria-label="Mark all as read">' + ic("mailopen", 18) + "<span>Mark all as read</span></button>";
    var lh = "<h2>" + fname(S.folder) + "</h2>";
    if (inb && !S.q) lh += '<button class="tab' + (S.tab === "focused" ? " on" : "") + '" data-a="tab" data-t="focused">Focused</button><button class="tab' + (S.tab === "other" ? " on" : "") + '" data-a="tab" data-t="other">Other</button>';
    $("#lhead").innerHTML = lh;
    var ls = $("#lsub");
    ls.classList.toggle("on", S.folder === "deleted" || S.folder === "junk");
    ls.innerHTML = S.folder === "deleted" || S.folder === "junk" ? "<span>" + (S.folder === "junk" ? "Messages in Junk Email are deleted after 30 days." : "Items in Deleted Items are removed after 30 days.") + '</span><button data-a="empty">Empty folder</button>' : "";
    var ub = count("inbox"), bb = $("#bbadge"); bb.textContent = ub; bb.style.display = ub ? "" : "none";
  }

  function rowHtml(e) {
    var isOut = e.folder === "sent" || e.folder === "drafts";
    var who = isOut ? "To: " + names(e.to) : e.from.name;
    var lbl = (e.read ? "" : "Unread, ") + (isOut ? "To " : "From ") + who.replace(/^To: /, "") + ", " + e.subj + ", " + fmtList(e.date) + ", " + e.preview;
    return '<div class="row' + (e.read ? "" : " unread") + (S.sel === e.id ? " sel" : "") + (S.cur === e.id ? " cur" : "") + '" role="option" id="r-' + e.id + '" data-a="open" data-id="' + e.id + '" aria-selected="' + (S.sel === e.id) + '" aria-label="' + esc(lbl) + '">' +
      '<span class="bar"></span>' + avatar(isOut ? (e.to[0] ? e.to[0].name : "Draft") : e.from.name) +
      '<div class="rc"><div class="r1"><span class="who">' + (e.folder === "drafts" ? '<span class="draft-tag">[Draft]</span> ' : "") + esc(who) + '</span><span class="when">' + fmtList(e.date) + "</span></div>" +
      '<div class="r2"><span class="subj">' + esc(e.subj || "(no subject)") + "</span>" + (e.imp ? '<span class="imp" title="High importance">' + ic("alert", 14) + "</span>" : "") + (e.att.length ? ic("clip", 14) : "") + (e.flag ? '<span class="flg">' + ic("flag", 14) + "</span>" : "") + "</div>" +
      '<div class="r3">' + esc(e.preview) + "</div></div>" +
      '<div class="hov"><button data-a="delrow" data-id="' + e.id + '" aria-label="Delete" title="Delete">' + ic("trash", 16) + '</button><button data-a="archrow" data-id="' + e.id + '" aria-label="Archive" title="Archive">' + ic("archive", 16) + '</button><button data-a="flagrow" data-id="' + e.id + '" aria-label="Flag" title="Flag">' + ic("flag", 16) + "</button></div></div>";
  }
  function renderList() {
    var el = $("#list"), top = el.scrollTop, a = visible(), h = "", last = "";
    if (!a.length) {
      h = '<div class="empty"><div class="big">' + ic("mail", 72) + "</div><b>" + (S.q ? "We didn’t find anything to show here." : S.folder === "inbox" ? "You’re all caught up" : "This folder is empty") + "</b>" + (S.q ? "Try a different search term." : "Nothing to see here.") + "</div>";
    } else a.forEach(function (e) {
      var g = groupOf(e.date); if (g !== last) { h += '<div class="grp" role="presentation">' + g + "</div>"; last = g; }
      h += rowHtml(e);
    });
    el.innerHTML = h; el.scrollTop = top;
    if (S.cur) el.setAttribute("aria-activedescendant", "r-" + S.cur); else el.removeAttribute("aria-activedescendant");
  }

  function renderRead() {
    var el = $("#read"), e = S.sel && get(S.sel);
    if (!e) { el.innerHTML = '<div class="rtool"><button class="cb back" data-a="back" aria-label="Back">' + ic("back") + '</button></div><div class="rp-empty">' + ic("mailopen", 72) + "<b>Select an item to read</b>Nothing is selected</div>"; return; }
    var out = e.folder === "sent";
    var tb = '<button class="cb back" data-a="back" aria-label="Back to list">' + ic("back") + "</button>" +
      '<button class="cb" data-a="reply">' + ic("reply", 18) + "<span>Reply</span></button><button class=\"cb\" data-a=\"replyall\">" + ic("replyall", 18) + "<span>Reply all</span></button><button class=\"cb\" data-a=\"forward\">" + ic("forward", 18) + "<span>Forward</span></button>" +
      '<span class="sep"></span><button class="cb" data-a="del" aria-label="Delete">' + ic("trash", 18) + "<span>Delete</span></button>" +
      (e.folder !== "archive" ? '<button class="cb" data-a="arch" aria-label="Archive">' + ic("archive", 18) + "<span>Archive</span></button>" : "") +
      '<button class="cb" data-a="unread" aria-label="Mark as unread">' + ic("mailopen", 18) + "<span>Mark as unread</span></button>" +
      '<button class="cb' + (e.flag ? " on" : "") + '" data-a="flag" aria-label="' + (e.flag ? "Remove flag" : "Flag") + '" aria-pressed="' + e.flag + '">' + ic("flag", 18) + "<span>" + (e.flag ? "Unflag" : "Flag") + "</span></button>";
    var h = '<div class="rtool" role="toolbar" aria-label="Message actions">' + tb + '</div><div class="rscroll"><h2 class="rsub">' + esc(e.subj || "(no subject)") + "</h2>" +
      '<div class="rhead">' + avatar(e.from.name) + '<div class="rmeta"><div class="fr"><b>' + esc(e.from.name) + '</b> <span class="ad">&lt;' + esc(e.from.email) + "&gt;</span></div>" +
      "<div>To: " + esc(names(e.to)) + "</div>" + (e.cc && e.cc.length ? "<div>Cc: " + esc(names(e.cc)) + "</div>" : "") + '</div><div class="rdate">' + fmtFull(e.date) + "</div></div>";
    if (e.folder === "junk") h += '<div class="banner">' + ic("alert", 16) + "<span>We’ve turned off links and other functionality in this message because it looks suspicious.</span><button data-a=\"notjunk\">It’s not junk</button></div>";
    else if (e.imp) h += '<div class="banner imp">' + ic("alert", 16) + "<span>This message was sent with high importance.</span></div>";
    if (e.att.length) h += '<div class="atts">' + e.att.map(function (a) { var t = ftype(a.name); return '<button class="chip" data-a="nyi" aria-label="Attachment ' + esc(a.name) + '"><span class="ft" style="background:' + t[1] + '">' + esc(t[0]) + '</span><span><span class="cn" style="display:block">' + esc(a.name) + '</span><span class="cs">' + esc(a.size) + "</span></span></button>"; }).join("") + "</div>";
    h += '<div class="rbody">' + bodyHtml(e.body) + "</div>";
    if (e.quote) {
      var q = e.quote;
      h += '<div class="quote"><div class="qh"><b>From:</b> ' + esc(q.from.name) + "<br><b>Sent:</b> " + fmtLong(q.date) + "<br><b>To:</b> " + esc(names(q.to)) + "<br><b>Subject:</b> " + esc(q.subj) + "</div>" + bodyHtml(q.body) + "</div>";
    }
    h += '<div class="rfoot"><button data-a="reply">' + ic("reply", 18) + "Reply</button>" + '<button data-a="replyall">' + ic("replyall", 18) + "Reply all</button><button data-a=\"forward\">" + ic("forward", 18) + "Forward</button></div></div>";
    el.innerHTML = h; var sc = $(".rscroll", el); if (sc) sc.scrollTop = 0;
  }

  // --------------------------------------------------------------- actions
  function openMsg(id) {
    var e = get(id); if (!e) return;
    if (e.folder === "drafts") return openCompose({ mode: "draft", draftId: id });
    S.sel = id; S.cur = id; S.view = "read";
    if (!e.read) { e.read = true; save(); }
    renderAll();
  }
  function closeRead() { S.view = "list"; if (mobile()) S.sel = null; renderAll(); }
  function moveTo(id, folder, msg) {
    var e = get(id); if (!e || e.folder === folder) return;
    S.undo = { id: id, prev: e.folder }; e.folder = folder; save();
    if (S.sel === id) { S.sel = null; S.view = "list"; }
    if (S.cur === id) S.cur = null;
    renderAll(); toast(msg, true);
  }
  function remove(id) {
    var e = get(id); if (!e) return;
    if (e.folder === "deleted") {
      S.mb.emails = S.mb.emails.filter(function (x) { return x.id !== id; }); save();
      if (S.sel === id) { S.sel = null; S.view = "list"; } if (S.cur === id) S.cur = null;
      renderAll(); toast("Item permanently deleted");
    } else moveTo(id, "deleted", "Moved to Deleted Items");
  }
  function toggleFlag(id) { var e = get(id); if (!e) return; e.flag = !e.flag; save(); renderList(); if (S.sel === id) renderRead(); }
  function act(a, t) {
    var id = t.dataset.id || S.sel;
    switch (a) {
      case "open": openMsg(t.dataset.id); var l = $("#list"); if (l && !mobile()) l.focus({ preventScroll: true }); break;
      case "menu": S.drawer = !S.drawer; renderChrome(); break;
      case "scrim": S.drawer = false; renderChrome(); break;
      case "folder": S.folder = t.dataset.f; S.sel = null; S.cur = null; S.q = ""; S.view = "list"; S.drawer = false; S.searching = false; $("#q").value = ""; $("#search").classList.remove("has"); renderAll(); break;
      case "tab": S.tab = t.dataset.t; S.sel = null; S.cur = null; renderAll(); break;
      case "back": closeRead(); break;
      case "new": openCompose({ mode: "new" }); break;
      case "reply": case "replyall": case "forward": if (S.sel) openCompose({ mode: a, ref: S.sel }); break;
      case "del": if (S.sel) remove(S.sel); break;
      case "delrow": remove(t.dataset.id); break;
      case "arch": if (S.sel) moveTo(S.sel, "archive", "Moved to Archive"); break;
      case "archrow": moveTo(t.dataset.id, "archive", "Moved to Archive"); break;
      case "junk": if (S.sel) moveTo(S.sel, "junk", "Moved to Junk Email"); break;
      case "notjunk": if (S.sel) moveTo(S.sel, "inbox", "Moved to Inbox"); break;
      case "unread": var u = get(S.sel); if (u) { u.read = false; save(); if (mobile()) { S.sel = null; S.view = "list"; } renderAll(); toast("Marked as unread"); } break;
      case "flag": if (S.sel) toggleFlag(S.sel); break;
      case "flagrow": toggleFlag(t.dataset.id); break;
      case "markall": S.mb.emails.forEach(function (e) { if (e.folder === S.folder) e.read = true; }); save(); renderAll(); toast("All messages marked as read"); break;
      case "empty": var n = S.mb.emails.length; S.mb.emails = S.mb.emails.filter(function (e) { return e.folder !== S.folder; }); save(); S.sel = null; S.cur = null; S.view = "list"; renderAll(); toast((n - S.mb.emails.length) + " items removed"); break;
      case "undo": if (S.undo) { var x = get(S.undo.id); if (x) { x.folder = S.undo.prev; save(); } S.undo = null; renderAll(); toastEl.classList.remove("on"); } break;
      case "srch": S.searching = !S.searching; renderChrome(); if (S.searching) $("#q").focus(); else { S.q = ""; $("#q").value = ""; $("#search").classList.remove("has"); renderList(); } break;
      case "clr": S.q = ""; $("#q").value = ""; $("#search").classList.remove("has"); renderList(); renderChrome(); $("#q").focus(); break;
      case "profile": toggleMenu(); break;
      case "signout": signOut(); break;
      case "reset": store.del(key(S.mb)); S.menu = false; enterMailbox(S.email); toast("Mailbox reset"); break;
      case "nyi": toast(DEMO); break;
      case "gback": gate.step = 1; renderGate(); break;
      case "gno": startSession(false); break;
      case "gyes": startSession(true); break;
      case "send": sendCompose(); break;
      case "cclose": closeCompose(true); break;
      case "cdiscard": discardCompose(); break;
      case "catt": toast(DEMO); break;
    }
  }

  function toggleMenu() {
    var host = $("#menuHost"); S.menu = !S.menu;
    if (!S.menu) { host.innerHTML = ""; return; }
    var b = getBrand(), mb = S.mb;
    host.innerHTML = '<div class="pmenu" role="menu" aria-label="Account manager"><div class="pm-org"><b>' + esc(mb.school) + '</b><button data-a="signout" role="menuitem">Sign out</button></div>' +
      '<div class="pm-me"><div class="av" style="background:' + COLORS[D.hash(mb.name) % COLORS.length] + '">' + (b.square ? '<img id="pmimg" alt="">' : esc(initials(mb.name))) + "</div><div><b>" + esc(mb.name) + "</b><span>" + esc(mb.email) + "</span></div></div>" +
      '<button class="pm-it" role="menuitem" data-a="reset">Reset mailbox</button></div>';
    if (b.square) $("#pmimg").src = b.square;
  }
  function closeMenu() { if (S.menu) { S.menu = false; var h = $("#menuHost"); if (h) h.innerHTML = ""; } }

  // ------------------------------------------------------------------- list keys
  function onListKey(ev) {
    var a = visible(), ids = a.map(function (e) { return e.id; }), i = ids.indexOf(S.cur || S.sel);
    if (ev.key === "ArrowDown" || ev.key === "ArrowUp" || ev.key === "Home" || ev.key === "End") {
      ev.preventDefault(); if (!ids.length) return;
      i = ev.key === "Home" ? 0 : ev.key === "End" ? ids.length - 1 : ev.key === "ArrowDown" ? Math.min(ids.length - 1, i + 1) : Math.max(0, i < 0 ? 0 : i - 1);
      var old = $(".row.cur"); if (old) old.classList.remove("cur");
      S.cur = ids[i]; var r = $("#r-" + S.cur); r.classList.add("cur"); r.scrollIntoView({ block: "nearest" });
      $("#list").setAttribute("aria-activedescendant", "r-" + S.cur);
    } else if (ev.key === "Enter" && (S.cur || S.sel)) { ev.preventDefault(); openMsg(S.cur || S.sel); }
    else if (ev.key === "Delete" && (S.cur || S.sel)) { ev.preventDefault(); remove(S.cur || S.sel); }
  }

  // --------------------------------------------------------------- compose
  function addrs(s) {
    return s.split(/[;,]/).map(function (x) { return x.trim(); }).filter(Boolean).map(function (x) {
      var m = x.match(/^(.*)<(.+)>$/);
      if (m) return { name: m[1].trim() || m[2], email: m[2].trim() };
      var nm = x.split("@")[0].replace(/[._]+/g, " ").replace(/\b\w/g, function (c) { return c.toUpperCase(); });
      return { name: nm || x, email: x };
    });
  }
  function joinEmails(a) { return a.map(function (x) { return x.email; }).join("; "); }
  function quoteText(r) { return "\n\n________________________________\nFrom: " + r.from.name + "\nSent: " + fmtLong(r.date) + "\nTo: " + names(r.to) + "\nSubject: " + r.subj + "\n\n" + plain(r); }
  function openCompose(o) {
    var r = o.ref && get(o.ref), me = S.mb.email.toLowerCase();
    C = { mode: o.mode, draftId: o.draftId || null, to: "", cc: "", subj: "", body: "", dirty: false };
    if (o.mode === "draft") { var d = get(o.draftId); C.to = joinEmails(d.to); C.subj = d.subj; C.body = plain(d); }
    else if (r && (o.mode === "reply" || o.mode === "replyall")) {
      C.to = r.folder === "sent" ? joinEmails(r.to) : r.from.email;
      if (o.mode === "replyall") C.cc = joinEmails(r.to.concat(r.cc || []).filter(function (x) { return x.email.toLowerCase() !== me && x.email !== r.from.email; }));
      C.subj = /^re:/i.test(r.subj) ? r.subj : "RE: " + r.subj; C.body = quoteText(r);
    } else if (r && o.mode === "forward") { C.subj = /^fw:/i.test(r.subj) ? r.subj : "FW: " + r.subj; C.body = quoteText(r); }
    var ttl = { new: "New message", draft: "Draft", reply: "Reply", replyall: "Reply all", forward: "Forward" }[o.mode];
    $("#cmpHost").innerHTML = '<div class="cmp" role="dialog" aria-label="' + ttl + '"><div class="cmp-top"><button class="cb" data-a="cclose" aria-label="Close and save draft">' + ic("back") + '</button><span class="ttl">' + ttl + '</span>' +
      '<button class="send" data-a="send">' + ic("send", 18) + "<span>Send</span></button>" +
      '<button class="cb hidem" data-a="catt">' + ic("clip", 18) + "<span>Attach</span></button><span class=\"spacer\"></span>" +
      '<button class="cb" data-a="cdiscard" aria-label="Discard">' + ic("trash", 18) + '<span class="hidem">Discard</span></button></div>' +
      '<div class="cmp-f"><label for="cTo">To</label><input id="cTo" autocomplete="off" spellcheck="false" autocapitalize="off"></div>' +
      '<div class="cmp-f"><label for="cCc">Cc</label><input id="cCc" autocomplete="off" spellcheck="false" autocapitalize="off"></div>' +
      '<div class="cmp-f"><input id="cSub" placeholder="Add a subject" aria-label="Subject"></div><div class="cmp-err" id="cErr" role="alert"></div>' +
      '<textarea id="cBody" aria-label="Message body" placeholder="Type your message here"></textarea></div>';
    $("#cTo").value = C.to; $("#cCc").value = C.cc; $("#cSub").value = C.subj; $("#cBody").value = C.body;
    ["#cTo", "#cCc", "#cSub", "#cBody"].forEach(function (s) { $(s).addEventListener("input", function () { C.dirty = true; $("#cErr").textContent = ""; }); });
    (o.mode === "new" || !C.to ? $("#cTo") : $("#cBody")).focus();
    if (o.mode !== "new" && C.to) { var tb = $("#cBody"); tb.setSelectionRange(0, 0); }
  }
  function readCompose() { C.to = $("#cTo").value; C.cc = $("#cCc").value; C.subj = $("#cSub").value; C.body = $("#cBody").value; }
  function shut() { C = null; $("#cmpHost").innerHTML = ""; }
  function build(folder, read) {
    var body = C.body.split(/\n{2,}/).map(function (p) { return p.replace(/\n+$/, ""); }).filter(function (p) { return p.trim(); });
    var e = { from: { name: S.mb.name, email: S.mb.email }, to: addrs(C.to), cc: addrs(C.cc), subj: C.subj.trim(), body: body, att: [], date: Date.now(), read: true, flag: false, imp: false, other: false, user: true, folder: folder };
    e.preview = (body[0] || "").replace(/\s+/g, " ").slice(0, 140);
    return e;
  }
  function sendCompose() {
    readCompose();
    var to = addrs(C.to).filter(function (x) { return /@/.test(x.email); });
    if (!to.length) { $("#cErr").textContent = "Add at least one recipient."; $("#cTo").focus(); return; }
    var n = build("sent"), old = C.draftId && get(C.draftId);
    if (old) { Object.assign(old, n, { id: old.id }); } else { n.id = "u" + Date.now(); S.mb.emails.push(n); }
    save(); shut(); renderAll(); toast("Your message was sent");
  }
  function closeCompose(saveIt) {
    if (!C) return; readCompose();
    var has = C.dirty && (C.to.trim() || C.subj.trim() || C.body.trim());
    if (saveIt && has) {
      var n = build("drafts"), old = C.draftId && get(C.draftId);
      if (old) Object.assign(old, n, { id: old.id }); else { n.id = "u" + Date.now(); S.mb.emails.push(n); }
      save(); shut(); renderAll(); toast("Draft saved");
    } else { shut(); renderAll(); }
  }
  function discardCompose() {
    var id = C && C.draftId; shut();
    if (id) { S.mb.emails = S.mb.emails.filter(function (e) { return e.id !== id; }); save(); renderAll(); }
    toast("Draft discarded");
  }

  // ---------------------------------------------------------------- global events
  root.addEventListener("click", function (ev) {
    var nop = ev.target.closest("[data-nop]"); if (nop) { ev.preventDefault(); return; }
    if (S.menu && !ev.target.closest(".pmenu") && !ev.target.closest('[data-a="profile"]')) closeMenu();
    var t = ev.target.closest("[data-a]"); if (!t) return;
    if (t.tagName === "A") ev.preventDefault();
    act(t.dataset.a, t);
  });
  toastEl.addEventListener("click", function (ev) { var t = ev.target.closest("[data-a]"); if (t) act(t.dataset.a, t); });
  document.addEventListener("contextmenu", function (ev) { if (!/INPUT|TEXTAREA/.test(ev.target.tagName)) ev.preventDefault(); });
  document.addEventListener("keydown", function (ev) {
    if (ev.key !== "Escape") return;
    if (C) return closeCompose(true);
    if (S.menu) return closeMenu();
    if (S.drawer) { S.drawer = false; return renderChrome(); }
    if (S.searching) { S.searching = false; return renderChrome(); }
    if (S.mb && S.view === "read" && mobile()) closeRead();
  });
  // Back gesture/button never leaves the page: it steps back inside the app instead.
  history.replaceState({ mm: 0 }, ""); history.pushState({ mm: 1 }, "");
  window.addEventListener("popstate", function () {
    if (S.mb) { if (C) closeCompose(true); else if (S.menu) closeMenu(); else if (S.drawer) { S.drawer = false; renderChrome(); } else if (S.view === "read" && mobile()) closeRead(); }
    else if (gate.step === 2) { gate.step = 1; renderGate(); }
    history.pushState({ mm: 1 }, "");
  });

  // ---------------------------------------------------------------- boot
  var saved = null;
  try { saved = localStorage.getItem(SESSION) || sessionStorage.getItem(SESSION); } catch (e) {}
  if (saved) enterMailbox(saved); else renderGate();
})();
