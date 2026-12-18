(function () {
  'use strict';

  var root = document.documentElement;
  var body = document.body;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
  var desktop = window.matchMedia('(min-width: 900px)');
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };

  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------------- Language (EN / DE) ---------------- */
  var IBM = 'https://www.coursera.org/account/accomplishments/professional-cert/TL6MDMMBZK7Q';
  var DC = 'https://www.datacamp.com/completed/statement-of-accomplishment/track/b3d53125d0820c4fa85dbc2f9e615c0dcbf12dcb';
  var DE = {
    'skip': 'Zum Inhalt springen',
    'talk': 'Kontakt',
    'nav1': 'Was ich löse', 'nav2': 'Projekte', 'nav3': 'Werdegang', 'nav4': 'Tools', 'nav5': 'Kontakt',
    'where': 'Standort: Deutschland',
    'tag': 'Ich verwandle chaotische Daten in',
    'rot0': 'klare Antworten.', 'rot1': 'Live-Dashboards.', 'rot2': 'verlässliche KI.', 'rot3': 'frühe Warnungen.',
    'cta1': 'Meine Projekte', 'cta2': 'Kontakt aufnehmen',
    'scroll': 'Scrollen',
    'band0': 'Datenpipelines', 'band1': 'KI-Agenten', 'band2': 'MCP-Server', 'band3': 'Prognosen',
    'solve.label': '01 · Was ich löse',
    'solve.h2': 'Probleme, die ich <em>gelöst habe.</em>',
    'solve.sub': 'Echte Probleme aus echter Arbeit – und was ich gebaut habe, um sie zu lösen.',
    'ptag': 'Problem',
    'p1.h': 'Berichte hingen an langsamer, manueller Datenaufbereitung.',
    'p1.f': 'Ich habe die Pipelines durchgängig automatisiert – die Kunden-Dashboards aktualisieren sich jetzt von selbst.',
    'p2.h': 'Wer eine Antwort aus den Daten wollte, musste auf einen Analysten warten.',
    'p2.f': 'Ich habe einen Connector gebaut, mit dem jeder einen KI-Assistenten in natürlicher Sprache fragen kann und eine belegte Antwort, Karte oder ein Dashboard erhält.',
    'p3.h': 'KI-Assistenten haben selbstbewusst Dinge erfunden.',
    'p3.f': 'Ich verankere jede Antwort in echten Dokumenten und tracke und teste jeden Agenten, bevor er live geht.',
    'p4.h': 'Flottenfahrzeuge fielen ohne Vorwarnung aus.',
    'p4.f': 'Mein Modell sagt Motor- und Reifenwerte einen Tag im Voraus vorher – so erfolgt die Wartung <em>vor</em> dem Ausfall.',
    'work.label': '02 · Projekte',
    'work.h2': 'Ausgewählte <em>Projekte.</em>',
    'hint1': 'Weiter scrollen', 'hint2': 'Wischen',
    'c1.m': '<span>01</span> KI · Data n Dashboards',
    'c1.p': 'Fragen zu Neuseelands Regionen in natürlicher Sprache stellen und eine belegte Antwort, Karte oder ein Dashboard direkt im KI-Assistenten erhalten.',
    'c2.m': '<span>02</span> Bachelorarbeit · mit Ephlux',
    'c2.p': 'Sagt Sensorwerte von Fahrzeugen einen Tag im Voraus vorher und erstellt ein Wartungsticket, bevor etwas kaputtgeht. Ich habe das Team geleitet und das ML entwickelt.',
    'c2.l': 'Zur Abschlussarbeit <span aria-hidden="true">↗</span>',
    'c3.m': '<span>03</span> Computer Vision · Sprach-KI',
    'c3.p': 'Foto einer Hauterkrankung zeigen, Symptome per Sprache beschreiben und die Erklärung auf Englisch oder Urdu anhören.',
    'c3.l': 'Demo ansehen <span aria-hidden="true">↗</span>',
    'c4.m': '<span>04</span> Machine Learning · Web',
    'c4.h': 'Immobilienpreis-Prognose',
    'c4.p': 'Liefert Käufern in Karatschi in Sekunden eine faire Preisschätzung für eine Immobilie. Das Tool war live und wurde genutzt.',
    'c4.l': 'Zum Beitrag <span aria-hidden="true">↗</span>',
    'c5.m': '<span>05</span> Datenbanken',
    'c5.p': 'Ein Datenbankdesign, das Buchungen, Flotte und den täglichen Betrieb einer Airline konsistent und schnell abfragbar hält.',
    'c5.l': 'Zum Bericht <span aria-hidden="true">↗</span>',
    'c6.m': '<span>06</span> Data Science',
    'c6.h': 'PSL-Siegprognose',
    'c6.p': 'Sagt den Sieger eines Cricket-Spiels aus historischen Spieldaten vorher – nach einer Analyse, was Spiele wirklich entscheidet.',
    'c6.l': 'Zum Beitrag <span aria-hidden="true">↗</span>',
    't.web': 'Webservice', 't.schema': 'Schemadesign', 't.ts': 'Zeitreihenprognosen',
    'j.label': '03 · Werdegang',
    'j.h2': 'Vom Hörsaal <em>in die Praxis.</em>',
    'tl1.h': 'Ingenieurstudium an der NED University',
    'tl1.p': 'Computer &amp; Information Systems Engineering, mit vollem Leistungsstipendium.',
    'tl2.h': 'Einstieg bei Data n Dashboards',
    'tl2.p': 'Ein neuseeländisches Analytics-Unternehmen – remote als Data ETL Intern.',
    'tl3.h': 'Zweimal befördert in neun Monaten',
    'tl3.p': 'Trainee ETL Developer, dann Data Engineer – mit Fokus auf Pipelines und KI-Agenten.',
    'tl4.h': 'Abschluss mit Auszeichnung',
    'tl4.p': 'Silbermedaille, 2. Platz im Jahrgang, deutsche Note 1,0.',
    'tl5.h': 'M.Sc. an der Universität Siegen',
    'tl5.p': 'Informatik: Complex and Intelligent Software Systems. Offen für Werkstudentenstellen.',
    'k.label': '04 · Tools',
    'k.h2': 'Damit <em>baue ich.</em>',
    'b1': 'Silbermedaille', 'b2': 'Volles Leistungsstipendium', 'b2s': 'Alle vier Studienjahre',
    'b3': '2. Platz, AI Fest 4.0', 'b3s': 'Data-Science-Wettbewerb', 'b4s': 'Top 2 % weltweit',
    'certs': 'Außerdem zertifiziert: <a href="' + IBM + '" target="_blank" rel="noopener">IBM Data Science</a> · <a href="' + DC + '" target="_blank" rel="noopener">DataCamp Associate Data Scientist</a> · Englisch C1 (IELTS 7.5) · Deutsch A2',
    'c.label': 'Verfügbar für Werkstudentenstellen & Praktika',
    'c.t1': 'Bauen wir', 'c.t2': 'etwas Nützliches.',
    'orb': 'Hallo<br>sagen',
    'f.where': 'Standort: Deutschland', 'f.top': 'Nach oben ↑'
  };
  var UI = {
    en: { menu: 'Menu', close: 'Close', click: 'Click to copy', tap: 'Tap to copy', copied: 'Copied ✓',
          title: 'Wahaj Raza · Data & AI Engineer',
          desc: document.querySelector('meta[name="description"]').getAttribute('content') },
    de: { menu: 'Menü', close: 'Schließen', click: 'Klicken zum Kopieren', tap: 'Tippen zum Kopieren', copied: 'Kopiert ✓',
          title: 'Wahaj Raza · Data & AI Engineer',
          desc: 'Wahaj Raza, Data & AI Engineer in Deutschland. Ich verwandle chaotische Daten in verlässliche Antworten: automatisierte Datenpipelines, KI-Agenten, die nichts erfinden, und Modelle, die Probleme vorhersagen, bevor sie entstehen.' }
  };
  var i18nEls = Array.prototype.slice.call(document.querySelectorAll('[data-i18n], [data-i18n-html]'));
  var EN = {};
  i18nEls.forEach(function (el) {
    var k = el.getAttribute('data-i18n') || el.getAttribute('data-i18n-html');
    EN[k] = el.hasAttribute('data-i18n-html') ? el.innerHTML : el.textContent;
  });
  var lang = 'en';
  var langHooks = [];
  var t = function (k) { return UI[lang][k]; };

  function splitEl(el) {
    var text = el.textContent;
    el.setAttribute('aria-hidden', 'true');
    el.textContent = '';
    var i = 0;
    text.split(' ').forEach(function (word, w, words) {
      var ws = document.createElement('span');
      ws.style.display = 'inline-block';
      ws.style.whiteSpace = 'nowrap';
      word.split('').forEach(function (ch) {
        var s = document.createElement('span');
        s.className = 'char';
        s.textContent = ch;
        s.style.setProperty('--c', i++);
        ws.appendChild(s);
      });
      el.appendChild(ws);
      if (w < words.length - 1) el.appendChild(document.createTextNode(' '));
    });
  }

  function applyLang(next, initial) {
    lang = next === 'de' ? 'de' : 'en';
    root.setAttribute('lang', lang);
    var dict = lang === 'de' ? DE : EN;
    // marquee clones copy the data-i18n attribute, so query live every time
    document.querySelectorAll('[data-i18n], [data-i18n-html]').forEach(function (el) {
      var html = el.hasAttribute('data-i18n-html');
      var k = el.getAttribute(html ? 'data-i18n-html' : 'data-i18n');
      var v = dict[k] != null ? dict[k] : EN[k];
      if (v == null) return;
      if (html) el.innerHTML = v; else el.textContent = v;
      if (!initial && el.hasAttribute('data-split')) splitEl(el);
    });
    document.title = t('title');
    document.querySelector('meta[name="description"]').setAttribute('content', t('desc'));
    var ct = document.querySelector('.contact__title');
    if (ct) ct.setAttribute('aria-label', dict['c.t1'] + ' ' + dict['c.t2']);
    document.querySelectorAll('.lang__btn').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
    if (!initial) langHooks.forEach(function (fn) { fn(); });
  }

  var saved = null;
  try { saved = new URLSearchParams(location.search).get('lang') || localStorage.getItem('lang'); } catch (e) {}
  applyLang(saved, true);

  document.querySelectorAll('.lang__btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var next = b.getAttribute('data-lang');
      if (next === lang) return;
      try { localStorage.setItem('lang', next); } catch (e) {}
      try {
        var u = new URL(location.href);
        if (next === 'de') u.searchParams.set('lang', 'de'); else u.searchParams.delete('lang');
        history.replaceState(null, '', u);
      } catch (e) {}
      body.classList.add('lang-switching');
      setTimeout(function () {
        applyLang(next);
        requestAnimationFrame(function () { body.classList.remove('lang-switching'); });
      }, reduce ? 0 : 180);
    });
  });

  /* ---------------- Split text into letters ---------------- */
  document.querySelectorAll('[data-split]').forEach(splitEl);
  // second hero line starts after the first
  var lines = document.querySelectorAll('.hero__name .line');
  if (lines[1]) lines[1].style.setProperty('--base', '180ms');

  /* ---------------- Intro once fonts are ready ---------------- */
  var ready = function () { root.classList.add('is-ready'); };
  if (document.fonts && document.fonts.ready) {
    Promise.race([document.fonts.ready, new Promise(function (r) { setTimeout(r, 900); })]).then(ready);
  } else { ready(); }

  /* ---------------- Rotating words ---------------- */
  var words = document.querySelectorAll('.rotator__word');
  if (words.length > 1 && !reduce) {
    var wi = 0;
    setInterval(function () {
      var cur = words[wi];
      wi = (wi + 1) % words.length;
      var next = words[wi];
      cur.classList.remove('is-on');
      cur.classList.add('is-out');
      next.classList.remove('is-out');
      next.classList.add('is-on');
      setTimeout(function () { cur.classList.remove('is-out'); }, 750);
    }, 2600);
  }

  /* ---------------- Reveal on scroll ---------------- */
  var revealTargets = document.querySelectorAll('.reveal, .contact__title');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* ---------------- Active problem card ---------------- */
  var problems = document.querySelectorAll('.problem');
  if ('IntersectionObserver' in window) {
    var po = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.target.classList.toggle('is-active', e.isIntersecting); });
    }, { rootMargin: '-42% 0px -42% 0px' });
    problems.forEach(function (p) { po.observe(p); });
  }

  /* ---------------- Menu ---------------- */
  var menuBtn = document.getElementById('menuBtn');
  var menu = document.getElementById('menu');
  var label = menuBtn.querySelector('.menu-btn__label');
  label.textContent = t('menu');
  function setMenu(open) {
    body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
    label.textContent = open ? t('close') : t('menu');
    if (open) { var first = menu.querySelector('a'); setTimeout(function () { first && first.focus({ preventScroll: true }); }, 300); }
  }
  menuBtn.addEventListener('click', function () { setMenu(!body.classList.contains('menu-open')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && body.classList.contains('menu-open')) { setMenu(false); menuBtn.focus(); }
  });

  /* ---------------- Copy email ---------------- */
  var copy = document.getElementById('copyEmail');
  var hint = document.getElementById('copyHint');
  copy.addEventListener('click', function () {
    var email = copy.getAttribute('data-email');
    var done = function () {
      copy.classList.add('is-copied');
      hint.textContent = t('copied');
      setTimeout(function () { copy.classList.remove('is-copied'); hint.textContent = finePointer ? t('click') : t('tap'); }, 2200);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(email).then(done, function () { location.href = 'mailto:' + email; });
    } else {
      var ta = document.createElement('textarea');
      ta.value = email; ta.style.position = 'fixed'; ta.style.opacity = '0';
      body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (err) { location.href = 'mailto:' + email; }
      body.removeChild(ta);
    }
  });
  hint.textContent = finePointer ? t('click') : t('tap');
  langHooks.push(function () {
    hint.textContent = finePointer ? t('click') : t('tap');
    label.textContent = body.classList.contains('menu-open') ? t('close') : t('menu');
  });

  /* ---------------- Hero network canvas ---------------- */
  var canvas = document.getElementById('net');
  var ctx = canvas.getContext('2d');
  var hero = document.querySelector('.hero');
  var pts = [], W = 0, H = 0, dpr = 1, heroVisible = true;
  var mouse = { x: -9999, y: -9999, active: false };
  var palette = ['91,140,255', '164,107,255', '52,225,210'];
  var packets = [], waves = [], maxPackets = window.innerWidth < 600 ? 10 : 22;

  function sizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = hero.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var count = Math.round(clamp((W * H) / 15000, 28, 95));
    pts = [];
    for (var i = 0; i < count; i++) {
      pts.push({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, ix: 0, iy: 0,
        r: Math.random() * 1.6 + .6, c: palette[i % 3]
      });
    }
  }
  function drawNet() {
    ctx.clearRect(0, 0, W, H);
    var link = W < 600 ? 95 : 140;
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      if (!reduce) {
        p.x += p.vx + p.ix; p.y += p.vy + p.iy;
        p.ix *= .94; p.iy *= .94;
        if (p.x < 0) { p.x = 0; p.vx = Math.abs(p.vx); p.ix = Math.abs(p.ix); }
        if (p.x > W) { p.x = W; p.vx = -Math.abs(p.vx); p.ix = -Math.abs(p.ix); }
        if (p.y < 0) { p.y = 0; p.vy = Math.abs(p.vy); p.iy = Math.abs(p.iy); }
        if (p.y > H) { p.y = H; p.vy = -Math.abs(p.vy); p.iy = -Math.abs(p.iy); }
        if (mouse.active) {
          var mdx = p.x - mouse.x, mdy = p.y - mouse.y, md = Math.sqrt(mdx * mdx + mdy * mdy);
          if (md < 130 && md > 0) { p.ix += mdx / md * .12; p.iy += mdy / md * .12; }
        }
      }
      for (var j = i + 1; j < pts.length; j++) {
        var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
        if (d < link * link) {
          ctx.strokeStyle = 'rgba(' + p.c + ',' + (1 - Math.sqrt(d) / link) * .35 + ')';
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          if (!reduce && packets.length < maxPackets && Math.random() < .0009) packets.push({ a: p, b: q, t: 0, s: .008 + Math.random() * .012 });
        }
      }
      if (mouse.active) {
        var ex = p.x - mouse.x, ey = p.y - mouse.y, ed = Math.sqrt(ex * ex + ey * ey);
        if (ed < 220) {
          ctx.strokeStyle = 'rgba(' + p.c + ',' + (1 - ed / 220) * .7 + ')';
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
      ctx.fillStyle = 'rgba(' + p.c + ',.9)';
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    // data packets travelling along live connections
    for (var k = packets.length - 1; k >= 0; k--) {
      var pk = packets[k];
      pk.t += pk.s;
      var ddx = pk.a.x - pk.b.x, ddy = pk.a.y - pk.b.y;
      if (pk.t >= 1 || ddx * ddx + ddy * ddy > link * link * 1.4) { packets.splice(k, 1); continue; }
      var px = lerp(pk.a.x, pk.b.x, pk.t), py = lerp(pk.a.y, pk.b.y, pk.t);
      var g = ctx.createRadialGradient(px, py, 0, px, py, 9);
      g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.35, 'rgba(' + pk.a.c + ',.7)'); g.addColorStop(1, 'rgba(' + pk.a.c + ',0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(px, py, 9, 0, Math.PI * 2); ctx.fill();
    }
    // shockwaves
    for (var r = waves.length - 1; r >= 0; r--) {
      var wv = waves[r];
      wv.r += 9; wv.a *= .955;
      if (wv.a < .02) { waves.splice(r, 1); continue; }
      ctx.strokeStyle = 'rgba(164,107,255,' + wv.a + ')';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(wv.x, wv.y, wv.r, 0, Math.PI * 2); ctx.stroke();
    }
  }
  function burst(x, y) {
    waves.push({ x: x, y: y, r: 6, a: .9 });
    pts.forEach(function (p) {
      var dx = p.x - x, dy = p.y - y, d = Math.sqrt(dx * dx + dy * dy) || 1;
      if (d < 320) { var f = (1 - d / 320) * 9; p.ix += dx / d * f; p.iy += dy / d * f; }
    });
  }
  sizeCanvas();
  var lastW = window.innerWidth, lastH = window.innerHeight;
  window.addEventListener('resize', function () {
    // ignore the small height changes caused by mobile address bars
    if (window.innerWidth !== lastW || Math.abs(window.innerHeight - lastH) > 150) {
      lastW = window.innerWidth; lastH = window.innerHeight;
      sizeCanvas();
    }
    layoutWork();
  langHooks.push(layoutWork);
  });
  function setMouse(x, y) { var r = hero.getBoundingClientRect(); mouse.x = x - r.left; mouse.y = y - r.top; mouse.active = true; }
  hero.addEventListener('pointermove', function (e) { setMouse(e.clientX, e.clientY); });
  hero.addEventListener('pointerdown', function (e) {
    setMouse(e.clientX, e.clientY);
    if (!reduce && !e.target.closest('a, button')) burst(mouse.x, mouse.y);
  });
  hero.addEventListener('pointerleave', function () { mouse.active = false; });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { heroVisible = en[0].isIntersecting; }).observe(hero);
  }

  /* ---------------- Marquees (scroll-velocity aware) ---------------- */
  var marquees = [];
  document.querySelectorAll('[data-marquee]').forEach(function (row) {
    var items = Array.prototype.slice.call(row.children);
    // clone until the row is at least 2x the viewport so the loop is seamless
    var guard = 0;
    while (row.scrollWidth < window.innerWidth * 2 && guard++ < 6) {
      items.forEach(function (n) { var c = n.cloneNode(true); c.setAttribute('aria-hidden', 'true'); row.appendChild(c); });
    }
    var all = Array.prototype.slice.call(row.children);
    all.forEach(function (n) { var c = n.cloneNode(true); c.setAttribute('aria-hidden', 'true'); row.appendChild(c); });
    var m = { el: row, dir: parseFloat(row.getAttribute('data-marquee')), x: 0, half: row.scrollWidth / 2, paused: false };
    if (m.dir < 0) m.x = -m.half;
    row.addEventListener('pointerenter', function () { if (row.classList.contains('chips-row')) m.paused = true; });
    row.addEventListener('pointerleave', function () { m.paused = false; });
    marquees.push(m);
  });

  /* ---------------- Horizontal project scroll ---------------- */
  var work = document.getElementById('work');
  var track = document.getElementById('track');
  var pinned = false, workDist = 0;
  function layoutWork() {
    var should = desktop.matches && !reduce;
    if (should) {
      work.classList.add('is-pinned');
      track.style.transform = '';
      workDist = Math.max(0, track.scrollWidth - window.innerWidth);
      work.style.height = (window.innerHeight + workDist) + 'px';
      pinned = true;
    } else {
      work.classList.remove('is-pinned');
      work.style.height = '';
      track.style.transform = '';
      pinned = false;
    }
    marquees.forEach(function (m) { m.half = m.el.scrollWidth / 2; });
  }
  window.addEventListener('load', layoutWork);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layoutWork);
  desktop.addEventListener('change', layoutWork);
  layoutWork();
  // project cards: wheel/keyboard focus inside pinned track keeps the card in view
  track.addEventListener('focusin', function (e) {
    if (!pinned) return;
    var card = e.target.closest('.card');
    if (!card) return;
    var idx = Array.prototype.indexOf.call(track.children, card);
    var target = work.offsetTop + (workDist * idx / Math.max(1, track.children.length - 1));
    window.scrollTo({ top: target, behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ---------------- Cursor, magnetic, spotlight ---------------- */
  var cursor = document.querySelector('.cursor');
  var dot = document.querySelector('.cursor__dot');
  var ring = document.querySelector('.cursor__ring');
  var cx = window.innerWidth / 2, cy = window.innerHeight / 2, rx = cx, ry = cy;
  if (finePointer && !reduce) {
    root.classList.add('has-cursor');
    window.addEventListener('pointermove', function (e) {
      cx = e.clientX; cy = e.clientY;
      var t = e.target;
      var view = t.closest && t.closest('[data-cursor]') && !t.closest('a, button');
      var hide = t.closest && t.closest('[data-cursor-hide]');
      var link = t.closest && t.closest('a, button');
      cursor.classList.toggle('is-view', !!view);
      cursor.classList.toggle('is-hidden', !!hide);
      cursor.classList.toggle('is-link', !!link && !hide);
    }, { passive: true });
    document.addEventListener('pointerleave', function () { cursor.classList.add('is-hidden'); });
    document.addEventListener('pointerenter', function () { cursor.classList.remove('is-hidden'); });

    document.querySelectorAll('[data-magnetic]').forEach(function (el) {
      var strength = el.classList.contains('orb') ? .4 : .25;
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
        el.style.transform = 'translate(' + x * strength + 'px,' + y * strength + 'px)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }
  document.querySelectorAll('[data-spot]').forEach(function (el) {
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });



  /* ---------------- Hero: spotlight + reactive letters ---------------- */
  var heroText = document.querySelector('.hero__text');
  var solidChars = Array.prototype.slice.call(document.querySelectorAll('.hero__name .line:not(.line--outline) .char'));
  var outlineChars = Array.prototype.slice.call(document.querySelectorAll('.hero__name .line--outline .char'));
  var stops = [[91, 140, 255], [164, 107, 255], [52, 225, 210]];
  outlineChars.forEach(function (c, i) {
    var t = outlineChars.length > 1 ? i / (outlineChars.length - 1) : 0;
    var seg = t < .5 ? 0 : 1, lt = t < .5 ? t * 2 : (t - .5) * 2;
    var rgb = stops[seg].map(function (v, k) { return Math.round(lerp(v, stops[seg + 1][k], lt)); });
    c.style.setProperty('--rgb', rgb.join(','));
  });
  var spot = { x: -1, y: -1, tx: -1, ty: -1, on: false };
  hero.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    var r = hero.getBoundingClientRect();
    spot.tx = e.clientX - r.left; spot.ty = e.clientY - r.top; spot.on = true;
    if (spot.x < 0) { spot.x = spot.tx; spot.y = spot.ty; }
  });
  hero.addEventListener('pointerleave', function () { spot.on = false; });
  var charState = solidChars.concat(outlineChars).map(function () { return 0; });
  var heroStart = performance.now();

  function heroFrame(now, y, vh) {
    // spotlight follows the mouse; drifts on its own on touch screens
    if (!spot.on) {
      var t = (now - heroStart) / 1000;
      spot.tx = W * (.5 + Math.sin(t * .35) * .32);
      spot.ty = H * (.45 + Math.cos(t * .27) * .22);
      if (spot.x < 0) { spot.x = spot.tx; spot.y = spot.ty; }
    }
    spot.x = lerp(spot.x, spot.tx, .08); spot.y = lerp(spot.y, spot.ty, .08);
    hero.style.setProperty('--sx', spot.x + 'px');
    hero.style.setProperty('--sy', spot.y + 'px');

    // letters react to the pointer (or to a slow wave on touch screens)
    var hr = hero.getBoundingClientRect();
    var all = solidChars.concat(outlineChars);
    var waveX = null;
    if (!finePointer) {
      var cyc = ((now - heroStart) / 1000) % 6;
      if (cyc < 2.2) waveX = lerp(-150, hr.width + 150, cyc / 2.2);
    }
    for (var i = 0; i < all.length; i++) {
      var c = all[i], b = c.getBoundingClientRect();
      var lx = b.left + b.width / 2 - hr.left, ly = b.top + b.height / 2 - hr.top;
      var target = 0;
      if (finePointer && mouse.active) {
        var dx = lx - mouse.x, dy = ly - mouse.y;
        target = clamp(1 - Math.sqrt(dx * dx + dy * dy) / 280, 0, 1);
      } else if (waveX !== null) {
        target = clamp(1 - Math.abs(lx - waveX) / 160, 0, 1);
      }
      charState[i] = lerp(charState[i], target, .12);
      var v = charState[i];
      if (i < solidChars.length) {
        c.style.fontWeight = Math.round(800 - v * 520);
        c.style.translate = '0 ' + (-v * 14).toFixed(2) + 'px';
      } else {
        c.style.setProperty('--f', v.toFixed(3));
        c.style.translate = '0 ' + (-v * 10).toFixed(2) + 'px';
      }
    }

    // hero drifts and fades out as you scroll away
    var k = clamp(y / vh, 0, 1);
    heroText.style.transform = 'translate3d(0,' + (k * vh * .25).toFixed(1) + 'px,0)';
    heroText.style.opacity = (1 - k * 1.3).toFixed(3);
    canvas.style.opacity = (1 - k * .8).toFixed(3);
  }

  /* ---------------- Main loop ---------------- */
  var header = document.getElementById('header');
  var bar = document.querySelector('.progress span');
  var timeline = document.getElementById('timeline');
  var tlItems = timeline.querySelectorAll('.tl');
  var lastY = window.scrollY, velocity = 0, prevY = window.scrollY;

  function frame() {
    var y = window.scrollY;
    var vh = window.innerHeight;

    // progress bar
    var max = document.documentElement.scrollHeight - vh;
    bar.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';

    // header hide on scroll down, show on scroll up
    if (!body.classList.contains('menu-open')) {
      if (y > lastY + 6 && y > 300) header.classList.add('is-hidden');
      else if (y < lastY - 6 || y < 300) header.classList.remove('is-hidden');
    }
    if (Math.abs(y - lastY) > 6) lastY = y;

    // scroll velocity for marquees
    velocity = lerp(velocity, y - prevY, .1);
    prevY = y;

    // canvas
    if (heroVisible) { drawNet(); if (!reduce) heroFrame(performance.now(), y, vh); }

    // marquees
    if (!reduce) {
      marquees.forEach(function (m) {
        if (m.paused) return;
        var speed = (.6 + Math.min(Math.abs(velocity) * .25, 12)) * m.dir;
        m.x -= speed;
        if (m.x <= -m.half) m.x += m.half;
        if (m.x > 0) m.x -= m.half;
        m.el.style.transform = 'translate3d(' + m.x + 'px,0,0)';
      });
    }

    // horizontal projects
    if (pinned) {
      var start = work.offsetTop;
      var p = clamp((y - start) / Math.max(1, workDist), 0, 1);
      track.style.transform = 'translate3d(' + (-p * workDist) + 'px,0,0)';
    }

    // timeline fill
    var tr = timeline.getBoundingClientRect();
    var tp = clamp((vh * .6 - tr.top) / tr.height, 0, 1);
    timeline.style.setProperty('--p', tp);
    for (var k = 0; k < tlItems.length; k++) {
      var ir = tlItems[k].getBoundingClientRect();
      tlItems[k].classList.toggle('is-lit', ir.top < vh * .6);
    }

    // cursor
    if (finePointer && !reduce) {
      rx = lerp(rx, cx, .18); ry = lerp(ry, cy, .18);
      dot.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)';
      ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0)';
    }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
