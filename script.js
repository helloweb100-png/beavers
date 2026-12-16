/* =====================================================================
   BEAVERS · "El taller encendido" — script.js
   Vanilla JS, sin dependencias. La página se ve completa aunque algo falle:
   cada módulo está aislado en safe() y los reveals tienen respaldo por geometría.
   ===================================================================== */
(function () {
  'use strict';

  /* ---------- Constante única de WhatsApp ---------- */
  const WHATSAPP = '525537053592';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const root = document.documentElement;
  const body = document.body;
  const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const safe = (fn) => { try { fn(); } catch (e) { if (window.console) console.warn('BEAVERS:', e); } };

  root.classList.add('js-ok');

  function waLink(texto) {
    return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto || 'Hola Beavers, vi su página y quiero cotizar un proyecto.');
  }

  /* ---------- Enlaces de WhatsApp ---------- */
  safe(function () {
    if (!WHATSAPP) { root.classList.add('no-wa'); return; }
    $$('[data-wa]').forEach(function (a) {
      a.href = waLink(a.dataset.msg);
      a.target = '_blank';
      a.rel = 'noopener';
    });
    const fab = $('#wafab');
    if (fab && window.innerWidth >= 900) {
      setTimeout(function () { fab.classList.add('show-lbl'); }, 4000);
      setTimeout(function () { fab.classList.remove('show-lbl'); }, 9500);
    }
  });

  const yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Stand isométrico (genera los trazos) ---------- */
  function buildStand(svg) {
    const P = function (x, y, z) { return [320 + (x - y) * 41.6, 190 + (x + y) * 24 - z * 48]; };
    const f = function (n) { return (Math.round(n * 10) / 10).toString(); };
    let i = 0;
    const line = function () {
      return 'M' + Array.prototype.map.call(arguments, function (p) { const q = P(p[0], p[1], p[2]); return f(q[0]) + ' ' + f(q[1]); }).join('L');
    };
    const poly = function () { const a = Array.prototype.slice.call(arguments); return line.apply(null, a.concat([a[0]])); };
    const path = function (d, cls) { return '<path class="' + (cls || '') + '" style="--i:' + (i++) + '" pathLength="1" d="' + d + '"/>'; };
    let b = '', e = '', m = '', l = '', x, y;
    b += path(poly([0, 0, .2], [6, 0, .2], [6, 4, .2], [0, 4, .2]));
    b += path(line([6, 0, .2], [6, 0, 0], [6, 4, 0], [0, 4, 0], [0, 4, .2]));
    b += path(line([6, 4, .2], [6, 4, 0]));
    for (x = 1; x < 6; x++) b += path(line([x, 0, .2], [x, 4, .2]));
    for (y = 1; y < 4; y++) b += path(line([0, y, .2], [6, y, .2]));
    [[0, 0], [6, 0], [0, 4], [6, 4]].forEach(function (p) { e += path(line([p[0], p[1], .2], [p[0], p[1], 3.2])); });
    e += path(poly([0, 0, 3.2], [6, 0, 3.2], [6, 4, 3.2], [0, 4, 3.2]));
    m += path(line([0, 0, .2], [6, 0, .2], [6, 0, 3.2]));
    for (x = 1; x < 6; x++) m += path(line([x, 0, .2], [x, 0, 3.2]));
    m += path(line([0, 0, .2], [0, 4, .2], [0, 4, 3.2]));
    for (y = 1; y < 4; y++) m += path(line([0, y, .2], [0, y, 3.2]));
    m += path(poly([3.6, 2.2, 1.3], [5.4, 2.2, 1.3], [5.4, 2.8, 1.3], [3.6, 2.8, 1.3]));
    m += path(line([3.6, 2.8, 1.3], [3.6, 2.8, .2]));
    m += path(line([5.4, 2.8, 1.3], [5.4, 2.8, .2], [5.4, 2.2, .2]));
    m += path(line([3.6, 2.2, 1.3], [3.6, 2.2, .2], [3.6, 2.8, .2]));
    l += path(poly([0, 0, .28], [6, 0, .28], [6, 4, .28], [0, 4, .28]), 'led');
    l += path(poly([0, 0, 3.12], [6, 0, 3.12], [6, 4, 3.12], [0, 4, 3.12]), 'led');
    [[1.5, .3], [4.5, .3], [.3, 1.6], [.3, 3]].forEach(function (s) {
      const back = s[1] < 1, dx = back ? 0 : .9, dy = back ? .9 : 0, wx = back ? .5 : 0, wy = back ? 0 : .5;
      l += path(line([s[0], s[1], 3.12], [s[0], s[1], 2.8]), 'led');
      l += path(line([s[0], s[1], 2.8], [s[0] + dx + wx, s[1] + dy + wy, .9]), 'led spot');
      l += path(line([s[0], s[1], 2.8], [s[0] + dx - wx, s[1] + dy - wy, .9]), 'led spot');
    });
    const X0 = 320 + .5 * 41.6, Y0 = 190 + .5 * 24 - 2.8 * 48;
    svg.innerHTML =
      '<g class="g-base">' + b + '</g><g class="g-estructura">' + e + '</g><g class="g-muros">' + m + '</g><g class="g-luz">' + l + '</g>' +
      '<g class="g-marca"><text transform="matrix(41.6 24 0 48 ' + f(X0) + ' ' + f(Y0) + ')" x="0" y="0.82" font-size="0.8" textLength="5" lengthAdjust="spacingAndGlyphs">BEAVERS</text></g>';
  }
  safe(function () { $$('svg[data-stand]').forEach(buildStand); });

  /* ---------- Cargador ---------- */
  const loader = $('#loader');
  let readyDone = false;
  function ready() {
    if (readyDone) return; readyDone = true;
    body.classList.add('is-ready');
    kick();
  }
  function closeLoader() {
    if (!loader || loader.dataset.done) return;
    loader.dataset.done = '1';
    loader.classList.add('is-open');
    setTimeout(ready, 350);
    setTimeout(function () { loader.style.display = 'none'; ready(); }, 760);
  }
  safe(function () {
    if (!loader) { ready(); return; }
    const n = $('#ldN'), t0 = performance.now(), dur = RM ? 300 : 1450;
    (function step(now) {
      const p = clamp((now - t0) / dur);
      const e = 1 - Math.pow(1 - p, 2.2);
      if (n) n.textContent = Math.round(e * 100);
      if (p < 1) requestAnimationFrame(step); else closeLoader();
    })(t0);
    setTimeout(closeLoader, 1700);
  });
  setTimeout(function () { if (loader) { loader.style.display = 'none'; } ready(); }, 2250);

  /* ---------- Manifiesto: divide en palabras ---------- */
  const words = [];
  safe(function () {
    const t = $('#manT'); if (!t) return;
    (function walk(node) {
      Array.from(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          const parts = c.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach(function (w) {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
            const s = document.createElement('span'); s.className = 'w'; s.textContent = w; words.push(s); frag.appendChild(s);
          });
          node.replaceChild(frag, c);
        } else if (c.nodeType === 1) walk(c);
      });
    })(t);
  });
  function setWords(p) {
    const n = words.length; if (!n) return;
    for (let i = 0; i < n; i++) {
      const start = (i / n) * 0.7;
      const o = clamp((p - start) / 0.1);
      words[i].style.setProperty('--o', o.toFixed(3));
    }
  }

  /* ---------- Servicios: scroll horizontal ---------- */
  const svcs = $('[data-svcs]');
  const svcTrack = $('#svcTrack');
  const svcCards = svcTrack ? $$('.svc', svcTrack) : [];
  const svcN = $('#svcN');
  function sizeSvcs() {
    if (!svcs || !svcTrack) return;
    if (window.innerWidth >= 900 && !RM) {
      const vp = svcTrack.parentElement;
      const pad = parseFloat(getComputedStyle(vp).paddingLeft) || 0;
      const tw = svcTrack.offsetWidth;
      const tx = -Math.max(0, tw - (window.innerWidth - pad * 2));
      svcs.style.setProperty('--tx', tx + 'px');
      svcs.style.setProperty('--h', (-tx + window.innerHeight) + 'px');
    } else {
      svcs.style.removeProperty('--tx');
      svcs.style.removeProperty('--h');
    }
  }
  function updateCards() {
    if (!svcCards.length) return;
    const vw = window.innerWidth;
    let best = -1, bi = 0;
    svcCards.forEach(function (c, i) {
      const r = c.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const v = 1 - clamp(Math.abs(cx - vw / 2) / (vw * 0.42));
      c.style.setProperty('--c', v.toFixed(3));
      if (i < 7 && v > best) { best = v; bi = i; }
    });
    if (svcN) svcN.textContent = '0' + (bi + 1);
  }
  safe(function () {
    const vp = svcTrack && svcTrack.parentElement;
    if (vp) vp.addEventListener('scroll', function () { kick(); }, { passive: true });
  });

  /* ---------- Motor de scroll ---------- */
  const scrubs = $$('[data-scrub]').map(function (el) { return { el: el, mode: el.dataset.scrub || 'default', last: -1 }; });
  const heroEl = $('#inicio'), manEl = $('#manifiesto'), expEl = $('#luz');
  const header = $('#hdr'), prog = $('#prog');
  const dotsEl = $('#dots');
  const dotLinks = dotsEl ? $$('a', dotsEl) : [];
  const sectionIds = ['inicio', 'manifiesto', 'servicios', 'luz', 'proyectos', 'video', 'neon', 'proceso', 'escenarios', 'por-que', 'faq', 'contacto'];
  const sectionEls = sectionIds.map(function (id) { return document.getElementById(id); });
  const procViz = $('#procViz'), procSteps = $('#procSteps'), vizN = $('#vizN');
  const stepEls = procSteps ? $$('.step', procSteps) : [];
  const mqAnim = (function () { const t = $('.marquee__track'); return t && t.getAnimations ? t : null; })();
  let pending = $$('.rv');
  let target = window.scrollY, s = target, ticking = false, lastTarget = target, vel = 0, dir = 1, lastRate = 1;
  let activeStep = 0, activeDot = '';

  function reveal(el) { el.classList.add('is-in'); }

  function update(lag) {
    const vh = window.innerHeight;
    // 1) scrub
    for (let k = 0; k < scrubs.length; k++) {
      const sc = scrubs[k];
      const r = sc.el.getBoundingClientRect();
      const top = r.top + lag, h = r.height;
      let p;
      switch (sc.mode) {
        case 'hero': p = -top / h; break;
        case 'sticky': p = h > vh ? -top / (h - vh) : 0; break;
        case 'end': p = (vh - top) / h; break;
        case 'center': p = (vh * 0.5 - top) / h; break;
        default: p = (vh - top) / (vh + h);
      }
      p = clamp(p);
      if (Math.abs(p - sc.last) > 0.0004 || sc.last < 0) {
        sc.last = p;
        sc.el.style.setProperty('--p', p.toFixed(4));
        if (sc.el === manEl) setWords(p);
        if (sc.el === expEl) sc.el.style.setProperty('--k', clamp(p / 0.7).toFixed(4));
      }
      if (sc.el === svcs && r.top < vh && r.bottom > 0) updateCards();
    }
    // 2) reveals (respaldo por geometría)
    if (pending.length) {
      pending = pending.filter(function (el) {
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.94 && r.bottom > 0) { reveal(el); return false; }
        return !el.classList.contains('is-in');
      });
    }
    // 3) cabecera, progreso, puntos
    if (header) header.classList.toggle('is-solid', target > 40);
    const max = Math.max(1, root.scrollHeight - vh);
    if (prog) prog.style.setProperty('--scroll', clamp(target / max).toFixed(4));
    if (dotLinks.length) {
      let act = sectionIds[0];
      sectionEls.forEach(function (el, i) { if (el && el.getBoundingClientRect().top + lag <= vh * 0.5) act = sectionIds[i]; });
      if (act !== activeDot) {
        activeDot = act;
        dotLinks.forEach(function (a) { a.classList.toggle('on', a.dataset.t === act); });
        dotsEl.classList.toggle('dark', act === 'proceso');
      }
    }
    // 4) pasos del proceso
    if (stepEls.length && procSteps) {
      const pr = procSteps.getBoundingClientRect();
      if (pr.top < vh && pr.bottom > 0) {
        let bi = 0, bd = 1e9;
        stepEls.forEach(function (st, i) {
          const r = st.getBoundingClientRect();
          const d = Math.abs(r.top + lag + r.height * 0.35 - vh * 0.5);
          if (d < bd) { bd = d; bi = i; }
        });
        if (bi + 1 !== activeStep) {
          activeStep = bi + 1;
          stepEls.forEach(function (st, i) { st.classList.toggle('is-active', i === bi); });
          if (procViz) procViz.dataset.step = String(activeStep);
          if (vizN) vizN.textContent = '0' + activeStep;
        }
      }
    }
    // 5) marquee según velocidad
    if (mqAnim && !RM) {
      const rate = dir * (1 + Math.min(Math.abs(vel) * 0.35, 5));
      if (Math.abs(rate - lastRate) > 0.05) {
        lastRate = rate;
        mqAnim.getAnimations().forEach(function (a) { try { a.playbackRate = rate; } catch (e) { /* noop */ } });
      }
    }
  }

  function frame() {
    target = window.scrollY;
    const dv = target - lastTarget;
    if (dv !== 0) { vel += (dv - vel) * 0.3; dir = dv > 0 ? 1 : -1; } else { vel *= 0.92; }
    lastTarget = target;
    s += (target - s) * (RM ? 1 : 0.1);
    if (Math.abs(target - s) < 0.3) s = target;
    update(target - s);
    if (s !== target || Math.abs(vel) > 0.05) requestAnimationFrame(frame); else ticking = false;
  }
  function kick() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  window.addEventListener('scroll', kick, { passive: true });
  window.addEventListener('resize', function () { sizeSvcs(); kick(); });
  window.addEventListener('load', function () { sizeSvcs(); kick(); });
  sizeSvcs();
  kick();
  setTimeout(function () { sizeSvcs(); update(0); kick(); }, 400);
  setTimeout(function () { sizeSvcs(); update(0); }, 2000);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { sizeSvcs(); kick(); });

  /* ---------- Reveals con IntersectionObserver ---------- */
  safe(function () {
    if (!('IntersectionObserver' in window)) { pending.forEach(reveal); pending = []; return; }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { reveal(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    $$('.rv').forEach(function (el) { io.observe(el); });
  });

  /* ---------- Menú móvil ---------- */
  safe(function () {
    const burger = $('#burger'), menu = $('#menu');
    if (!burger || !menu) return;
    function set(open) {
      body.classList.toggle('menu-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      menu.setAttribute('aria-hidden', String(!open));
    }
    burger.addEventListener('click', function () { set(!body.classList.contains('menu-open')); });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
    window.addEventListener('resize', function () { if (window.innerWidth >= 900) set(false); });
  });

  /* ---------- Puntero: cursor, linterna del hero, paralaje ---------- */
  const fine = window.matchMedia('(pointer: fine)').matches;
  const cursor = $('#cursor');
  const pt = { x: window.innerWidth / 2, y: window.innerHeight / 2, cx: window.innerWidth / 2, cy: window.innerHeight / 2, px: 0, py: 0, run: false, scale: 1, tscale: 1 };
  function ptLoop() {
    pt.cx += (pt.x - pt.cx) * 0.18; pt.cy += (pt.y - pt.cy) * 0.18;
    pt.scale += (pt.tscale - pt.scale) * 0.18;
    if (cursor) cursor.style.transform = 'translate3d(' + pt.cx.toFixed(1) + 'px,' + pt.cy.toFixed(1) + 'px,0) scale(' + pt.scale.toFixed(3) + ')';
    if (heroEl) {
      const r = heroEl.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight) {
        const tx = clamp((pt.x - r.left) / r.width * 2 - 1, -1, 1), ty = clamp((pt.y - r.top) / r.height * 2 - 1, -1, 1);
        pt.px += (tx - pt.px) * 0.08; pt.py += (ty - pt.py) * 0.08;
        heroEl.style.setProperty('--px', pt.px.toFixed(3)); heroEl.style.setProperty('--py', pt.py.toFixed(3));
        heroEl.style.setProperty('--mx', (pt.x - r.left).toFixed(0) + 'px'); heroEl.style.setProperty('--my', (pt.y - r.top).toFixed(0) + 'px');
      }
    }
    if (Math.abs(pt.x - pt.cx) > 0.2 || Math.abs(pt.y - pt.cy) > 0.2 || Math.abs(pt.tscale - pt.scale) > 0.01 || Math.abs(pt.px) > 0.002) {
      requestAnimationFrame(ptLoop);
    } else pt.run = false;
  }
  function ptKick() { if (!pt.run) { pt.run = true; requestAnimationFrame(ptLoop); } }
  safe(function () {
    if (!fine || RM) return;
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      pt.x = e.clientX; pt.y = e.clientY;
      if (cursor) cursor.classList.add('on');
      ptKick();
    }, { passive: true });
    document.addEventListener('pointerleave', function () { if (cursor) cursor.classList.remove('on'); });
    document.addEventListener('pointerover', function (e) {
      const t = e.target.closest ? e.target.closest('a, button, .tile__t, .pn__btn, input, select, textarea, label') : null;
      if (!cursor) return;
      const view = !!(e.target.closest && e.target.closest('.tile__t'));
      cursor.classList.toggle('view', view);
      pt.tscale = view ? 2.4 : (t ? 2 : 1);
      ptKick();
    });
  });

  /* ---------- Tilt 3D (mosaico y tarjetas), spotlight del bento ---------- */
  safe(function () {
    if (!fine || RM) return;
    function tilt(el, amp) {
      el.addEventListener('pointermove', function (e) {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--rx', ((0.5 - y) * amp).toFixed(2) + 'deg');
        el.style.setProperty('--ry', ((x - 0.5) * amp).toFixed(2) + 'deg');
      });
      el.addEventListener('pointerleave', function () { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
    }
    $$('.tile__t').forEach(function (el) { tilt(el, 10); });
    $$('.svc').forEach(function (el) { tilt(el, 12); });
  });
  safe(function () {
    $$('.bx').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', (e.clientX - r.left) + 'px'); el.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  });

  /* ---------- Partículas de polvo de luz ---------- */
  safe(function () {
    const cv = $('#dust');
    if (!cv || RM || !cv.getContext) return;
    const ctx = cv.getContext('2d');
    let w = 0, h = 0, ps = [], vis = true, running = false;
    const N = window.innerWidth >= 900 ? 70 : 36;
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function ease(u) { return u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u); }
    function beamAngle(t, delay, rev) {
      const ph = (t + delay) % 18, u = ph < 9 ? ph / 9 : (18 - ph) / 9, e = ease(u);
      return rev ? 14 - 28 * e : -14 + 28 * e;
    }
    function init() {
      resize(); ps = [];
      for (let i = 0; i < N; i++) ps.push({ x: Math.random() * w, y: Math.random() * h, r: 0.6 + Math.random() * 1.6, v: 0.12 + Math.random() * 0.35, ph: Math.random() * 6.28, dr: (Math.random() - 0.5) * 0.15 });
    }
    function draw(now) {
      if (!vis || document.hidden) { running = false; return; }
      const t = now / 1000;
      const a1 = beamAngle(t, 0, false), a2 = beamAngle(t, 4, true);
      ctx.clearRect(0, 0, w, h);
      const oy = -0.1 * h;
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i];
        p.y -= p.v; p.x += p.dr;
        if (p.y < -4) { p.y = h + 4; p.x = Math.random() * w; }
        if (p.x < -4) p.x = w + 4; if (p.x > w + 4) p.x = -4;
        const d1 = Math.abs(Math.atan2(p.x - w * 0.2, p.y - oy) * 57.3 - a1);
        const d2 = Math.abs(Math.atan2(p.x - w * 0.8, p.y - oy) * 57.3 - a2);
        const boost = Math.max(d1 < 10 ? 1 - d1 / 10 : 0, d2 < 10 ? 1 - d2 / 10 : 0);
        const a = clamp(0.18 + 0.18 * Math.sin(now * 0.002 + p.ph) + boost * 0.65);
        ctx.beginPath();
        ctx.fillStyle = boost > 0.1 ? 'rgba(53,242,138,' + a.toFixed(2) + ')' : 'rgba(225,255,238,' + (a * 0.7).toFixed(2) + ')';
        ctx.arc(p.x, p.y, p.r * (1 + boost * 0.8), 0, 6.283);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    function start() { if (!running && vis && !document.hidden) { running = true; requestAnimationFrame(draw); } }
    init(); start();
    window.addEventListener('resize', function () { resize(); });
    document.addEventListener('visibilitychange', start);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { vis = en[0].isIntersecting; if (vis) start(); }).observe(heroEl);
    }
  });

  /* ---------- Visor de fotos ---------- */
  safe(function () {
    const viewer = $('#viewer'); if (!viewer) return;
    const img = $('#vImg'), cap = $('#vCap');
    const tiles = $$('.tile__t');
    let idx = 0, lastFocus = null;
    function show(i) {
      idx = (i + tiles.length) % tiles.length;
      const t = tiles[idx], im = $('img', t);
      img.src = im.currentSrc || im.src; img.alt = im.alt;
      cap.textContent = (t.dataset.cap || im.alt) + '  ·  ' + (idx + 1) + ' / ' + tiles.length;
    }
    function open(i) { lastFocus = document.activeElement; show(i); viewer.hidden = false; body.style.overflow = 'hidden'; $('#vX').focus(); }
    function close() { viewer.hidden = true; body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
    tiles.forEach(function (t, i) { t.addEventListener('click', function () { open(i); }); });
    $('#vX').addEventListener('click', close);
    $('#vP').addEventListener('click', function () { show(idx - 1); });
    $('#vN').addEventListener('click', function () { show(idx + 1); });
    viewer.addEventListener('click', function (e) { if (e.target === viewer) close(); });
    document.addEventListener('keydown', function (e) {
      if (viewer.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') show(idx - 1);
      else if (e.key === 'ArrowRight') show(idx + 1);
      else if (e.key === 'Tab') {
        const f = $$('button', viewer), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    let sx = 0;
    viewer.addEventListener('touchstart', function (e) { sx = e.changedTouches[0].clientX; }, { passive: true });
    viewer.addEventListener('touchend', function (e) {
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
    }, { passive: true });
  });

  /* ---------- Neón interactivo ---------- */
  safe(function () {
    const sec = $('#neon'), input = $('#neonIn'), txt = $('#signTxt'), sign = $('#sign');
    if (!sec || !input || !txt) return;
    const cta = $('#neonCta'), tOn = $('#tglOn'), tBl = $('#tglBlink');
    let color = '#35F28A', cname = 'menta', timer;
    function flick() {
      if (sec.classList.contains('is-off') || RM) return;
      sign.classList.remove('flick'); void sign.offsetWidth; sign.classList.add('flick');
      clearTimeout(timer); timer = setTimeout(function () { sign.classList.remove('flick'); }, 1000);
    }
    function sync() {
      const v = input.value.trim() || 'Tu marca';
      txt.textContent = v;
      txt.classList.toggle('long', v.length > 10);
      sec.style.setProperty('--neon', color);
      if (cta && WHATSAPP) cta.href = waLink('Hola Beavers, quiero cotizar un rótulo neón que diga «' + v + '» en color ' + cname + '. ¿Me ayudan?');
    }
    let deb;
    input.addEventListener('input', function () { sync(); clearTimeout(deb); deb = setTimeout(flick, 250); });
    $$('input[name="nc"]').forEach(function (r) {
      r.addEventListener('change', function () { color = r.value; cname = r.dataset.n; sync(); flick(); });
    });
    tOn.addEventListener('click', function () {
      const on = tOn.getAttribute('aria-pressed') !== 'true';
      tOn.setAttribute('aria-pressed', String(on));
      tOn.querySelector('span').textContent = on ? 'Encendido' : 'Apagado';
      sec.classList.toggle('is-off', !on);
      if (on) flick();
    });
    tBl.addEventListener('click', function () {
      const on = tBl.getAttribute('aria-pressed') !== 'true';
      tBl.setAttribute('aria-pressed', String(on));
      sec.classList.toggle('is-blink', on);
    });
    sync();
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { flick(); io.disconnect(); } }, { threshold: 0.35 });
      io.observe(sign);
    }
  });

  /* ---------- Escenarios: acordeón con auto-avance ---------- */
  safe(function () {
    const acc = $('#acc'); if (!acc) return;
    const pns = $$('.pn', acc);
    let cur = 0, visible = false;
    function set(i, restart) {
      cur = (i + pns.length) % pns.length;
      pns.forEach(function (p, k) {
        p.classList.toggle('is-on', k === cur);
        $('.pn__btn', p).setAttribute('aria-expanded', String(k === cur));
      });
      if (restart && !RM) { acc.classList.remove('run'); void acc.offsetWidth; if (visible) acc.classList.add('run'); }
    }
    pns.forEach(function (p, k) { $('.pn__btn', p).addEventListener('click', function () { set(k, true); }); });
    pns.forEach(function (p) { $$('.pn__bar', p).forEach(function (b) { b.addEventListener('animationend', function () { set(cur + 1, true); }); }); });
    ['mouseenter', 'focusin'].forEach(function (ev) { acc.addEventListener(ev, function () { acc.classList.add('is-paused'); }); });
    ['mouseleave', 'focusout'].forEach(function (ev) { acc.addEventListener(ev, function () { acc.classList.remove('is-paused'); }); });
    if (RM) return;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        visible = en[0].isIntersecting;
        if (visible) { acc.classList.remove('run'); void acc.offsetWidth; acc.classList.add('run'); } else acc.classList.remove('run');
      }, { threshold: 0.4 }).observe(acc);
    }
  });

  /* ---------- FAQ ---------- */
  safe(function () {
    const items = $$('.qa');
    items.forEach(function (qa) {
      const b = $('button', qa);
      b.addEventListener('click', function () {
        const open = b.getAttribute('aria-expanded') !== 'true';
        items.forEach(function (o) { o.classList.remove('open'); $('button', o).setAttribute('aria-expanded', 'false'); });
        if (open) { qa.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
      });
    });
  });

  /* ---------- Botón magnético de la banda ---------- */
  safe(function () {
    const mag = $('#mag'); if (!mag || !fine || RM) return;
    const st = { x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0, run: false, vis: false };
    function loop() {
      st.vx += (st.tx - st.x) * 0.12; st.vy += (st.ty - st.y) * 0.12;
      st.vx *= 0.72; st.vy *= 0.72;
      st.x += st.vx; st.y += st.vy;
      mag.style.transform = 'translate3d(' + st.x.toFixed(1) + 'px,' + st.y.toFixed(1) + 'px,0)';
      if (st.vis || Math.abs(st.x) > 0.1 || Math.abs(st.y) > 0.1) requestAnimationFrame(loop); else st.run = false;
    }
    window.addEventListener('pointermove', function (e) {
      if (!st.vis) return;
      const r = mag.getBoundingClientRect();
      const cx = r.left + r.width / 2 - st.x, cy = r.top + r.height / 2 - st.y;
      const dx = e.clientX - cx, dy = e.clientY - cy, d = Math.hypot(dx, dy);
      if (d < 220) { st.tx = dx * 0.35; st.ty = dy * 0.35; } else { st.tx = 0; st.ty = 0; }
      if (!st.run) { st.run = true; requestAnimationFrame(loop); }
    }, { passive: true });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        st.vis = en[0].isIntersecting;
        if (!st.vis) { st.tx = 0; st.ty = 0; if (!st.run) { st.run = true; requestAnimationFrame(loop); } }
      }).observe(mag);
    }
  });

  /* ---------- Formulario → WhatsApp ---------- */
  safe(function () {
    const form = $('#form'); if (!form) return;
    const msgs = { fNombre: 'Dinos cómo te llamas', fTipo: 'Elige un tipo de proyecto', fIdea: 'Cuéntanos un poco de tu idea' };
    const fields = ['fNombre', 'fTipo', 'fIdea'].map(function (id) { return document.getElementById(id); });
    function check(el, show) {
      const box = el.closest('.ff'), err = $('.err', box);
      const ok = el.value.trim() !== '';
      box.classList.toggle('bad', show && !ok);
      if (err) err.textContent = show && !ok ? msgs[el.id] : '';
      return ok;
    }
    fields.forEach(function (el) {
      el.addEventListener('blur', function () { check(el, true); });
      el.addEventListener('input', function () { check(el, el.closest('.ff').classList.contains('bad')); });
      el.addEventListener('change', function () { check(el, el.closest('.ff').classList.contains('bad')); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!WHATSAPP) return;
      let ok = true, first = null;
      fields.forEach(function (el) { if (!check(el, true)) { ok = false; if (!first) first = el; } });
      if (!ok) { first.focus(); return; }
      const v = function (id) { return document.getElementById(id).value.trim(); };
      const fecha = v('fFecha');
      const texto = 'Hola Beavers, soy ' + v('fNombre') + '. Quiero cotizar: ' + v('fTipo') + '.' + (fecha ? ' Fecha/evento: ' + fecha + '.' : '') + ' Mi idea: ' + v('fIdea');
      const url = waLink(texto);
      const w = window.open(url, '_blank', 'noopener');
      if (!w) window.location.href = url;
    });
  });

})();
