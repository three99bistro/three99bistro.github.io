/* =====================================================================
   Three 99 Bistro — festival decorations (greeting + snow/confetti + lights)
   =====================================================================

   HOW IT WORKS
   - The list FESTIVALS below is the ONLY part you need to edit.
   - Every visitor's phone checks today's date and shows the FIRST festival
     in the list whose dates match. Nothing matches = the page looks normal.
   - Dates written as "MM-DD" repeat EVERY year automatically
     (Christmas, New Year, Independence Day, Sinhala & Tamil New Year...).
   - Festivals that move each year (Vesak, Poson, Deepavali, Ramadan...)
     use "byYear": add that year's start and end dates once a year.
     Years you have not added are simply skipped.

   ONE FESTIVAL ENTRY
   {
     name:      "Christmas",            // just a label for you
     from:      "12-01",                // first day  (MM-DD), shown from 00:00
     to:        "12-31",                // last day   (MM-DD), shown until 23:59
     byYear:    { 2027: ["05-19", "05-21"] },   // use INSTEAD of from/to for moving dates
     title:     "Merry Christmas",      // big greeting ({year} = this year, {next} = next year)
     subtitle:  "සුබ නත්තලක් වේවා!",      // small line under it ("" = none)
     color:     "#ff6b5e",              // greeting colour
     icon:      "tree",                 // tree | star | lamp | lantern | none
     particles: "snow",                 // snow | confetti | petals | none
     decor:     "lights"                // lights | lanterns | none
   }

   TEST A DATE WITHOUT WAITING
   Add ?date=MM-DD (or ?date=YYYY-MM-DD) to the address, e.g.
   https://three99bistro.github.io/menu/?date=04-13
   ===================================================================== */

var FESTIVALS = [
  // ---- Repeats every year (no need to touch) -------------------------
   // ---- Add Sri Lankan festivals below this line ----------------------
  { name: "Christmas", from: "12-01", to: "12-31",
    title: "Merry Christmas", subtitle: "සුබ නත්තලක් වේවා!",
    color: "#ff6b5e", icon: "tree", particles: "snow", decor: "lights" },

  { name: "New Year", from: "01-01", to: "01-31",
    title: "Happy New Year {year}", subtitle: "සුබ නව වසරක් වේවා!",
    color: "#ffd54a", icon: "star", particles: "snow", decor: "lights" },

  { name: "Avurudu", from: "04-05", to: "04-25",
    title: "Happy Avurudu!", subtitle: "සුබ අලුත් අවුරුද්දක් වේවා!",
    color: "#ffb347", icon: "lamp", particles: "petals", decor: "lights" },

   { name: "Vesak", from: "05-05", to: "05-25",
    title: "Happy Vesak", subtitle: "සුබ වෙසක් මංගල්‍යයක් වේවා!",
    color: "#ffd54a", icon: "lantern", particles: "none", decor: "lanterns" },

  // Moving every year (example: Vesak). Each year, look up the dates and add them.
// this can use the variation dates for every year that change the festival dates
  // { name: "Vesak", byYear: { /* 2027: ["MM-DD", "MM-DD"], */ },
  //   title: "Happy Vesak", subtitle: "සුබ වෙසක් මංගල්‍යයක් වේවා!",
  //   color: "#ffd54a", icon: "lantern", particles: "none", decor: "lanterns" },
];

/* ===================== Nothing below needs editing ===================== */
(function () {
  // ---- today's date (or a test date from ?date=) ----
  var now = new Date();
  var q = (location.search.match(/[?&]date=([0-9-]+)/) || [])[1];
  if (q) {
    var p = q.split('-').map(Number);
    if (p.length === 3) now = new Date(p[0], p[1] - 1, p[2]);
    else if (p.length === 2) now = new Date(now.getFullYear(), p[0] - 1, p[1]);
  }
  var year = now.getFullYear();
  var today = (now.getMonth() + 1) * 100 + now.getDate();          // e.g. 12-21 -> 1221
  function md(s) { var a = String(s).split('-').map(Number); return a[0] * 100 + a[1]; }
  function inRange(from, to) {
    var f = md(from), t = md(to);
    return f <= t ? (today >= f && today <= t) : (today >= f || today <= t);  // supports Dec->Jan
  }
  var fest = null;
  for (var i = 0; i < FESTIVALS.length && !fest; i++) {
    var e = FESTIVALS[i];
    if (e.byYear) { var r = e.byYear[year]; if (r && inRange(r[0], r[1])) fest = e; }
    else if (e.from && e.to && inRange(e.from, e.to)) fest = e;
  }
  if (!fest) return;
  function fill(s) { return String(s || '').replace(/\{year\}/g, year).replace(/\{next\}/g, year + 1); }

  // ---- styles ----
  var css = document.createElement('style');
  css.textContent =
    '.fx-lights{display:flex;justify-content:center;gap:18px;padding:6px 0 2px;margin:0 auto 14px;max-width:520px;position:relative}' +
    '.fx-lights::before{content:"";position:absolute;left:4%;right:4%;top:6px;height:12px;border-bottom:2px solid #3b5d2e;border-radius:0 0 50% 50%}' +
    '.fx-lights i{position:relative;width:11px;height:16px;border-radius:50% 50% 45% 45%;margin-top:12px;animation:fx-tw 1.6s ease-in-out infinite}' +
    '.fx-lights i::before{content:"";position:absolute;left:3px;top:-4px;width:5px;height:5px;background:#5a5a4a;border-radius:1px}' +
    '.fx-lights i:nth-child(4n+1){background:#ff4d4d;box-shadow:0 0 10px #ff4d4d}' +
    '.fx-lights i:nth-child(4n+2){background:#ffd54a;box-shadow:0 0 10px #ffd54a;animation-delay:.4s}' +
    '.fx-lights i:nth-child(4n+3){background:#4dd47a;box-shadow:0 0 10px #4dd47a;animation-delay:.8s}' +
    '.fx-lights i:nth-child(4n+4){background:#5cb8ff;box-shadow:0 0 10px #5cb8ff;animation-delay:1.2s}' +
    '@keyframes fx-tw{0%,100%{opacity:1}50%{opacity:.35;box-shadow:none}}' +
    '.fx-lanterns{display:flex;justify-content:center;gap:26px;margin:0 auto 10px}' +
    '.fx-lanterns svg{width:34px;height:58px;transform-origin:50% 0;animation:fx-sw 3s ease-in-out infinite;filter:drop-shadow(0 0 8px rgba(255,200,80,.8))}' +
    '.fx-lanterns svg:nth-child(2n){animation-delay:-1.5s}' +
    '@keyframes fx-sw{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}' +
    '.fx-greet{text-align:center;margin:12px 0 4px;overflow:hidden}' +
    '.fx-greet .t{font-family:"Great Vibes",cursive;font-size:min(clamp(22px,7.6vw,52px),6.5vh);line-height:1.15;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;gap:.25em;max-width:100%;text-shadow:0 2px 0 rgba(0,0,0,.35)}' +
    '.fx-greet .s{font-size:14px;color:#e9d9a6;margin-top:4px;letter-spacing:.5px}' +
    '.fx-greet svg{width:.55em;height:.65em;flex:none}' +
    '@media (max-width:759px),(max-height:900px){.fx-lights{gap:12px;margin-bottom:6px;padding-top:0}.fx-lights i{width:8px;height:12px;margin-top:10px}.fx-lights i::before{left:2px;width:4px;height:4px}.fx-lanterns{gap:16px;margin-bottom:4px}.fx-lanterns svg{width:22px;height:38px}.fx-greet{margin:6px 0 0}.fx-greet .s{font-size:12px;margin-top:2px}}' +
    '@media (prefers-reduced-motion:reduce){.fx-lights i,.fx-lanterns svg{animation:none}}';
  document.head.appendChild(css);

  // ---- icons ----
  var ICONS = {
    tree: '<svg viewBox="0 0 22 26" aria-hidden="true"><path d="M11 1l3 5h-2l4 6h-3l5 7H4l5-7H6l4-6H8z" fill="#3f9b52"/><rect x="9" y="19" width="4" height="5" fill="#8a5a2b"/><circle cx="11" cy="2" r="1.6" fill="#ffd54a"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" fill="#ffd54a"/></svg>',
    lamp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c2 3 2 5 0 7-2-2-2-4 0-7z" fill="#ffb02e"/><path d="M3 13h18c-1 4-5 6-9 6s-8-2-9-6z" fill="#d08a2a"/><rect x="9" y="19" width="6" height="2" rx="1" fill="#a86a1c"/></svg>',
    lantern: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v3M7 5h10l3 7-3 7H7l-3-7z" fill="#ffcf4a" stroke="#c9862a"/><path d="M8 19l-1 3M16 19l1 3M12 19v3" stroke="#ff6b5e"/></svg>',
    none: ''
  };
  var ic = ICONS[fest.icon] || '';

  // ---- decoration row + greeting, placed around the logo ----
  var logo = document.querySelector('.logo');
  if (logo && logo.parentNode) {
    if (fest.decor === 'lights') {
      var l = document.createElement('div'); l.className = 'fx-lights'; l.setAttribute('aria-hidden', 'true');
      for (var k = 0; k < 12; k++) l.appendChild(document.createElement('i'));
      logo.parentNode.insertBefore(l, logo);
    } else if (fest.decor === 'lanterns') {
      var w = document.createElement('div'); w.className = 'fx-lanterns'; w.setAttribute('aria-hidden', 'true');
      var cols = ['#ffcf4a', '#ff8a5c', '#7fd1ff', '#ffcf4a', '#ff8a5c'];
      for (var n = 0; n < 5; n++) w.innerHTML += '<svg viewBox="0 0 34 58"><path d="M17 0v8" stroke="#c9b27a" stroke-width="1.5"/><path d="M9 8h16l7 14-7 14H9L2 22z" fill="' + cols[n] + '" stroke="#fff6d8" stroke-width="1.2"/><path d="M2 22h30M9 8l8 14 8-14M9 36l8-14 8 14" stroke="#fff6d8" stroke-width=".8" fill="none"/><path d="M11 36l-2 18M17 36v20M23 36l2 18" stroke="' + cols[n] + '" stroke-width="1.4"/></svg>';
      logo.parentNode.insertBefore(w, logo);
    }
    var g = document.createElement('div'); g.className = 'fx-greet';
    g.innerHTML = '<div class="t" style="color:' + (fest.color || '#ffd54a') + '">' + ic + fill(fest.title) + ic + '</div>' +
                  (fest.subtitle ? '<div class="s">' + fill(fest.subtitle) + '</div>' : '');
    var tag = document.querySelector('header .tag');          // menu page: after the tagline
    if (tag) tag.parentNode.insertBefore(g, tag.nextSibling);
    else logo.parentNode.insertBefore(g, logo.nextElementSibling);   // reviews page: after the logo
    // shrink the greeting on narrow screens so the title and both icons stay on one line
    var t = g.querySelector('.t');
    var fit = function () {
      t.style.fontSize = '';
      var size = parseFloat(getComputedStyle(t).fontSize);
      while (t.scrollWidth > g.clientWidth && size > 14) { size -= 1; t.style.fontSize = size + 'px'; }
    };
    fit();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    window.addEventListener('resize', fit);
  }

  // ---- falling particles ----
  var kind = fest.particles;
  if (!kind || kind === 'none') return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:50';
  document.body.appendChild(canvas);
  var ctx = canvas.getContext('2d'), parts = [], W = 0, H = 0, last = 0, running = true;
  var PAL = { confetti: ['#ff4d4d', '#ffd54a', '#4dd47a', '#5cb8ff', '#ff8ad8'], petals: ['#ffb7c5', '#ffd0dc', '#ffcf8a', '#ffe3a3'] };

  function make(anyY) {
    var r = kind === 'snow' ? Math.random() * 2.6 + 0.9 : Math.random() * 3 + 3;
    var pal = PAL[kind] || ['#fff'];
    return { x: Math.random() * W, y: anyY ? Math.random() * H : -10, r: r,
             vy: (kind === 'snow' ? 22 + r * 13 : 35 + Math.random() * 30) + Math.random() * 10,
             sway: 8 + Math.random() * 18, ph: Math.random() * 6.28, f: 0.4 + Math.random() * 0.8,
             a: 0.55 + Math.random() * 0.4, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 4,
             c: pal[Math.floor(Math.random() * pal.length)] };
  }
  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(Math.min(130, Math.max(35, W * H / 9000)) * (kind === 'snow' ? 1 : 0.5));
    while (parts.length < n) parts.push(make(true));
    parts.length = n;
  }
  function frame(t) {
    if (!running) return;
    var dt = last ? Math.min((t - last) / 1000, 0.05) : 0.016; last = t;
    ctx.setTransform(Math.min(window.devicePixelRatio || 1, 2), 0, 0, Math.min(window.devicePixelRatio || 1, 2), 0, 0);
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      p.y += p.vy * dt; p.ph += p.f * dt; p.rot += p.vr * dt;
      if (p.y > H + 10) { parts[i] = make(false); continue; }
      var x = p.x + Math.sin(p.ph) * p.sway;
      ctx.globalAlpha = p.a;
      if (kind === 'snow') {
        ctx.beginPath(); ctx.arc(x, p.y, p.r, 0, 6.2832); ctx.fillStyle = '#fff'; ctx.fill();
      } else {
        ctx.save(); ctx.translate(x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.c;
        if (kind === 'confetti') ctx.fillRect(-p.r, -p.r * 0.45, p.r * 2, p.r * 0.9);
        else { ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, 6.2832); ctx.fill(); }
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  document.addEventListener('visibilitychange', function () {
    running = !document.hidden; if (running) { last = 0; requestAnimationFrame(frame); }
  });
  window.addEventListener('resize', resize);
  resize(); requestAnimationFrame(frame);
})();
