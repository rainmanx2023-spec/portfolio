(() => {
  'use strict';
  const d = document, root = d.documentElement;
  const mqReduce = matchMedia('(prefers-reduced-motion: reduce)'), mqFine = matchMedia('(hover: hover) and (pointer: fine)');
  const reduce = mqReduce.matches;
  const fine = mqFine.matches && !reduce;   // custom cursor and smooth scroll need a mouse and motion allowed
  // a change of either preference re-runs the page once, so nothing keeps animating against the new setting
  [mqReduce, mqFine].forEach((m) => m.addEventListener('change', () => location.reload()));
  const $ = (s, c = d) => c.querySelector(s);
  const $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  if (/[?&]static/.test(location.search)) root.classList.add('static');
  const isStatic = root.classList.contains('static');
  if (isStatic) $$('img[loading="lazy"]').forEach((i) => { i.loading = 'eager'; });

  /* ---------- smooth scroll (Lenis 1.3.4, MIT, vendored). The frame loop runs only while input is moving the page ---------- */
  let lenis = null, lenisRaf = 0, lenisIdle = 0;
  const lenisTick = (t) => {
    lenis.raf(t);
    if (lenis.isScrolling) lenisIdle = t;
    if (d.hidden || t - lenisIdle > 600) { lenisRaf = 0; return; }
    lenisRaf = requestAnimationFrame(lenisTick);
  };
  const lenisWake = () => { if (lenis && !lenisRaf && !d.hidden) { lenisIdle = performance.now(); lenisRaf = requestAnimationFrame(lenisTick); } };
  if (window.Lenis && fine && !isStatic) {
    lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4), anchors: true });
    ['wheel', 'touchstart', 'pointerdown', 'keydown', 'scroll', 'resize', 'hashchange'].forEach((ev) => addEventListener(ev, lenisWake, { passive: true }));
    d.addEventListener('visibilitychange', () => { if (d.hidden) { cancelAnimationFrame(lenisRaf); lenisRaf = 0; } else lenisWake(); });
    addEventListener('pagehide', () => { cancelAnimationFrame(lenisRaf); lenisRaf = 0; lenis.destroy(); lenis = null; });
    lenisWake();
  }

  /* ---------- chrome: grain, corner readouts, cursor ---------- */
  const mk = (tag, cls, txt) => { const e = d.createElement(tag); e.className = cls; if (txt) e.textContent = txt; d.body.appendChild(e); return e; };
  mk('div', 'grain').setAttribute('aria-hidden', 'true');
  const cbl = mk('div', 'corner bl', '35.5309 N, 139.7030 E'), cbr = mk('div', 'corner br');
  [cbl, cbr].forEach((e) => e.setAttribute('aria-hidden', 'true'));
  const tfmt = new Intl.DateTimeFormat('en-GB', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Tokyo' });
  const ctick = () => {
    const p = Object.fromEntries(tfmt.formatToParts(new Date()).map((x) => [x.type, x.value]));
    cbr.textContent = p.year + '.' + p.month + '.' + p.day + ' ' + p.hour + ':' + p.minute + ':' + p.second + ' JST';
  };
  ctick();
  if (!isStatic) {
    let clockTimer = setInterval(ctick, 1000);
    d.addEventListener('visibilitychange', () => { clearInterval(clockTimer); if (!d.hidden) { ctick(); clockTimer = setInterval(ctick, 1000); } });
  }
  if (fine && !isStatic) {
    const dot = mk('div', 'cur-dot'), ring = mk('div', 'cur-ring'); const lab = d.createElement('span'); ring.appendChild(lab);
    [dot, ring].forEach((e) => e.setAttribute('aria-hidden', 'true'));
    root.classList.add('cur');
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, seen = false, curRaf = 0;
    const loop = () => {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      dot.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0)'; ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0)';
      curRaf = (!d.hidden && (Math.abs(mx - rx) > 0.3 || Math.abs(my - ry) > 0.3)) ? requestAnimationFrame(loop) : 0;   // stops once the ring has caught up
    };
    const wakeCur = () => { if (!curRaf && !d.hidden) curRaf = requestAnimationFrame(loop); };
    addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; mx = e.clientX; my = e.clientY; if (!seen) { seen = true; rx = mx; ry = my; root.classList.add('cur-on'); } wakeCur(); });
    d.addEventListener('pointerleave', () => root.classList.remove('cur-on'));
    d.addEventListener('visibilitychange', () => { if (d.hidden) { cancelAnimationFrame(curRaf); curRaf = 0; root.classList.remove('cur-on'); seen = false; } });
    const verb = (el) => (root.lang === 'zh-Hant' ? el.dataset.curZh : el.dataset.cur) || '';
    d.addEventListener('pointerover', (e) => {
      const t = e.target.closest('[data-cur], a, button');
      if (t && t.dataset.cur) { lab.textContent = verb(t); root.classList.add('cur-big'); }
      else { root.classList.remove('cur-big'); }
    });
  }

  /* ---------- ready: start load choreography once the fonts are in ---------- */
  let started = false;
  const start = () => { if (!started) { started = true; requestAnimationFrame(() => root.classList.add('ready')); } };
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(start);
  setTimeout(start, 1200);
  const tagCur = (sel, en, zh) => $$(sel).forEach((e) => { e.dataset.cur = en; e.dataset.curZh = zh; });
  tagCur('.row:not(.off), .feature', 'View', '看案例'); tagCur('.mail', 'Mail', '寄信'); tagCur('.next a', 'Next', '下一個'); tagCur('.wipe', 'Drag', '拖曳');

  /* ---------- clock (Kawasaki is on Japan Standard Time) ---------- */
  const clock = $('#clock');
  if (clock) {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Tokyo' });
    clock.textContent = 'Kawasaki ' + fmt.format(new Date()) + ' JST';
  }

  /* ---------- header: theme follows the section underneath, hides on scroll down ---------- */
  const hdr = $('#hdr');
  if (hdr) {
    const secs = $$('[data-hdr]');
    let last = scrollY, tick = false;
    const theme = () => {
      tick = false;
      const y = 34; // middle of the header bar
      for (const s of secs) {
        const r = s.getBoundingClientRect();
        if (r.top <= y && r.bottom > y) { hdr.classList.toggle('on-ink', s.dataset.hdr === 'ink'); break; }
      }
    };
    addEventListener('scroll', () => {
      const y = scrollY;
      if (Math.abs(y - last) > 6) { hdr.classList.toggle('hide', y > last && y > 240 && !d.body.classList.contains('menu-open')); last = y; }
      if (!tick) { tick = true; requestAnimationFrame(theme); }
    }, { passive: true });
    addEventListener('resize', theme, { passive: true });
    theme();
  }

  /* ---------- mobile menu ---------- */
  const mbtn = $('#menu-btn'), menu = $('#menu');
  if (mbtn && menu) {
    const set = (open) => {
      d.body.classList.toggle('menu-open', open);
      mbtn.setAttribute('aria-expanded', open);
      mbtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.inert = !open; if (lenis) { if (open) lenis.stop(); else lenis.start(); }
      const main = $('#main'); if (main) main.inert = open;   // keyboard focus cannot reach the page behind the open menu
      if (open) $('a', menu).focus(); else mbtn.focus({ preventScroll: true });
    };
    menu.inert = true;
    mbtn.addEventListener('click', () => set(mbtn.getAttribute('aria-expanded') !== 'true'));
    $$('a', menu).forEach((a) => a.addEventListener('click', () => set(false)));
    d.addEventListener('keydown', (e) => { if (e.key === 'Escape' && d.body.classList.contains('menu-open')) set(false); });
    matchMedia('(min-width: 981px)').addEventListener('change', (m) => { if (m.matches && d.body.classList.contains('menu-open')) set(false); });
  }

  /* ---------- hero headline: letters for the weight wave (read once, write in one batch) ---------- */
  const h1 = $('.hero-h');
  function splitLetters(scope) {
    let kk = 0;
    $$('.w', scope).forEach((w) => {
      if (w.dataset.split) return;
      const t = w.textContent; w.textContent = '';
      [...t].forEach((c) => { const s = d.createElement('span'); s.className = 'ch'; s.style.setProperty('--k', kk++); s.setAttribute('aria-hidden', 'true'); s.textContent = c; w.appendChild(s); });
      w.dataset.split = '1';
    });
  }
  function buildH1(lines) {
    h1.textContent = '';
    let i = 0;
    lines.forEach((html) => {
      const ln = d.createElement('span'); ln.className = 'ln';
      const tpl = d.createElement('template'); tpl.innerHTML = html;
      const emit = (node, parent) => {
        [...node.childNodes].forEach((n) => {
          if (n.nodeType === 3) {
            n.textContent.split(/(\s+)/).forEach((p) => {
              if (!p) return;
              if (/^\s+$/.test(p)) { parent.appendChild(d.createTextNode(' ')); return; }
              const w = d.createElement('span'); w.className = 'w'; w.style.setProperty('--i', i++); w.textContent = p; parent.appendChild(w);
            });
          } else if (n.nodeType === 1) { const el = d.createElement(n.tagName); parent.appendChild(el); emit(n, el); }
        });
      };
      emit(tpl.content, ln); h1.appendChild(ln);
    });
    h1.setAttribute('aria-label', h1.textContent.replace(/\s+/g, ' ').trim());
    splitLetters(h1);
    cacheCenters();
  }
  let centers = [];
  function cacheCenters() {
    if (!h1) return;
    const sy = scrollY, sx = scrollX;
    centers = $$('.ch', h1).map((c) => { const r = c.getBoundingClientRect(); return { c, x: r.left + r.width / 2 + sx, y: r.top + r.height / 2 + sy }; });
  }
  if (h1) {
    h1.setAttribute('aria-label', h1.textContent.replace(/\s+/g, ' ').trim());
    splitLetters(h1);
  }

  /* ---------- reading paragraph ---------- */
  const read = $('#read');
  function splitRead() {
    if (!read) return;
    const t = read.textContent; read.textContent = '';
    const cjk = /[　-鿿]/.test(t);
    (cjk ? [...t] : t.split(/(\s+)/)).forEach((p) => {
      if (!p) return;
      if (/^\s+$/.test(p)) { read.appendChild(d.createTextNode(' ')); return; }
      const s = d.createElement('span'); s.className = 'rw'; s.textContent = p; read.appendChild(s);
    });
  }
  splitRead();

  /* ---------- language ---------- */
  const store = new Map();
  function setLang(l) {
    root.lang = l === 'zh' ? 'zh-Hant' : 'en';
    $$('[data-zh]').forEach((el) => {
      if (!store.has(el)) store.set(el, el.textContent);
      el.textContent = l === 'zh' ? el.dataset.zh : store.get(el);
      if (el === read) splitRead();
    });
    $$('[data-zh-label]').forEach((el) => {
      if (!el.dataset.enLabel) el.dataset.enLabel = el.getAttribute('aria-label');
      el.setAttribute('aria-label', l === 'zh' ? el.dataset.zhLabel : el.dataset.enLabel);
    });
    const tz = $('meta[name="title-zh"]'), te = $('meta[name="title-en"]');
    if (tz && te) d.title = l === 'zh' ? tz.content : te.content;
    if (h1) buildH1(JSON.parse(h1.dataset['lines' + (l === 'zh' ? 'Zh' : 'En')]));
    $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === l));
    try { localStorage.setItem('v3lang', l); } catch (e) {}
  }
  $$('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  try { if (localStorage.getItem('v3lang') === 'zh') setLang('zh'); } catch (e) {}

  /* ---------- hero demo: the real light/dark pair, scrubbed by the pointer, by drag or by the slider ---------- */
  const demo = $('#hero-wipe');
  if (demo) {
    const range = $('#hero-range'), box = demo.closest('.hero-demo');
    let p = 0.5, target = 0.5, raf = 0, touched = false;
    const apply = () => { demo.style.setProperty('--p', p.toFixed(4)); range.value = Math.round(p * 100); };
    const step = () => { raf = 0; p += (target - p) * 0.18; apply(); if (Math.abs(target - p) > 0.002) raf = requestAnimationFrame(step); else { p = target; apply(); } };
    const go = (t, instant) => { target = clamp(t, 0, 1); if (instant || reduce) { p = target; apply(); } else if (!raf) raf = requestAnimationFrame(step); };
    const fromX = (cx) => { const r = demo.getBoundingClientRect(); return (cx - r.left) / r.width; };
    apply();
    range.addEventListener('input', () => { touched = true; go(range.value / 100, true); });
    let dragging = false;
    demo.addEventListener('pointerdown', (e) => { dragging = true; touched = true; demo.setPointerCapture(e.pointerId); go(fromX(e.clientX), true); });
    demo.addEventListener('pointermove', (e) => { if (dragging || (fine && e.pointerType === 'mouse')) { touched = true; go(fromX(e.clientX)); } });
    demo.addEventListener('pointerup', () => { dragging = false; });
    demo.addEventListener('pointercancel', () => { dragging = false; });
    $$('[data-set]', box).forEach((b) => b.addEventListener('click', () => { touched = true; go(+b.dataset.set, false); }));
    // one gentle introduction sweep, cancelled by the first interaction
    if (!reduce && !isStatic) {
      const seq = [0.18, 0.82, 0.5]; let k = 0, sweepTimer = 0;
      const stopSweep = () => { clearTimeout(sweepTimer); sweepTimer = 0; touched = true; };
      const sweep = () => { if (touched || d.hidden || k >= seq.length) return; go(seq[k++]); sweepTimer = setTimeout(sweep, 1100); };
      sweepTimer = setTimeout(sweep, 2300);
      [range, demo, ...$$('[data-set]', box)].forEach((el) => el.addEventListener('pointerdown', stopSweep, { once: true }));
      d.addEventListener('visibilitychange', () => { if (d.hidden) stopSweep(); });
      addEventListener('pagehide', stopSweep);
    }
  }

  /* ---------- scrubbed wipe blocks: sticky and scroll-scrubbed on desktop, position-scrubbed otherwise; manual input wins ---------- */
  $$('.wblock').forEach((track) => {
    const wipe = $('.wipe', track), range = $('input[type=range]', track), sticky = $('.wsticky', track);
    const setP = (p) => { wipe.style.setProperty('--p', p.toFixed(4)); range.value = Math.round(p * 100); };
    let locked = false;
    const progress = () => {
      const r = track.getBoundingClientRect();
      if (getComputedStyle(sticky).position === 'sticky') {
        const span = r.height - innerHeight;
        return clamp((clamp(-r.top / span, 0, 1) - 0.1) / 0.75, 0, 1);
      }
      const w = wipe.getBoundingClientRect(); // small screens: the phone's own travel through the viewport
      const c = (w.top + w.height / 2) / innerHeight;
      return clamp((0.95 - c) / 0.5, 0, 1);
    };
    const onScroll = () => {
      const r = track.getBoundingClientRect();
      const away = r.bottom < 0 || r.top > innerHeight;
      if (away) locked = false;           // leaving the section hands control back to scrolling
      if (!locked && !away) setP(progress());
    };
    range.addEventListener('input', () => { locked = true; wipe.style.setProperty('--p', (range.value / 100).toString()); });
    let drag = false;
    wipe.addEventListener('pointerdown', (e) => { drag = true; locked = true; wipe.setPointerCapture(e.pointerId); const r = wipe.getBoundingClientRect(); setP(clamp((e.clientX - r.left) / r.width, 0, 1)); });
    wipe.addEventListener('pointermove', (e) => { if (!drag) return; const r = wipe.getBoundingClientRect(); setP(clamp((e.clientX - r.left) / r.width, 0, 1)); });
    wipe.addEventListener('pointerup', () => { drag = false; });
    wipe.addEventListener('pointercancel', () => { drag = false; });
    if (reduce) setP(0.5); else { addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll, { passive: true }); onScroll(); }
  });

    /* ---------- accordion ---------- */
  const syncAcc = () => $$('.acc-b').forEach((o) => { const p = d.getElementById(o.getAttribute('aria-controls')); if (p) p.inert = o.getAttribute('aria-expanded') !== 'true'; });
  $$('.acc-b').forEach((b) => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') === 'true';
    $$('.acc-b').forEach((o) => o.setAttribute('aria-expanded', 'false'));
    b.setAttribute('aria-expanded', String(!open));
    syncAcc();   // collapsed panels leave the accessibility tree and the tab order
  }));
  syncAcc();

  /* ---------- loupe: magnify at the image's real pixel size ---------- */
  if (fine) $$('.loupe').forEach((loupe) => {
    const img = $('img', loupe), lens = $('.lens', loupe), L = 200;
    loupe.addEventListener('pointermove', (e) => {
      const r = img.getBoundingClientRect(), b = loupe.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      const inside = x >= 0 && y >= 0 && x <= r.width && y <= r.height;
      loupe.classList.toggle('on', inside);
      if (!inside) return;
      const z = Math.max(1.4, img.naturalWidth / r.width);
      lens.style.left = (e.clientX - b.left) + 'px'; lens.style.top = (e.clientY - b.top) + 'px';
      lens.style.backgroundImage = `url("${img.currentSrc || img.src}")`;
      lens.style.backgroundSize = (r.width * z) + 'px auto';
      lens.style.backgroundPosition = `${L / 2 - x * z}px ${L / 2 - y * z}px`;
    });
    loupe.addEventListener('pointerleave', () => loupe.classList.remove('on'));
  });

  /* ---------- cross-document view transitions: name the card on the way out and on the way back ---------- */
  const slugOf = (u) => { const m = /\/work\/([\w-]+)\.html/.exec(u || ''); return m ? m[1] : ''; };
  const nameCard = (slug) => {
    const card = slug && $(`[data-slug="${slug}"]`);
    if (!card) return () => {};
    const t = $('.mega, .t', card), st = $('.stage', card);
    if (t) t.style.viewTransitionName = 'case-title';
    if (st) st.style.viewTransitionName = 'case-stage';
    return () => { if (t) t.style.viewTransitionName = ''; if (st) st.style.viewTransitionName = ''; };
  };
  addEventListener('pageswap', (e) => {
    if (!e.viewTransition || !e.activation) return;
    const to = slugOf(e.activation.entry && e.activation.entry.url);
    if (to) { const undo = nameCard(to); e.viewTransition.finished.finally(undo); }
  });
  addEventListener('pagereveal', (e) => {
    if (!e.viewTransition) return;
    const nav = ('navigation' in window) ? window.navigation : null;   // absent: skip the shared-element naming, the root fade still runs
    const from = slugOf(nav && nav.activation && nav.activation.from && nav.activation.from.url);
    if (from) { const undo = nameCard(from); e.viewTransition.finished.finally(undo); }
    const fz = /[?&]vtfreeze=(\d+)/.exec(location.search);   // review aid: pause the transition at a given millisecond
    if (fz) e.viewTransition.ready.then(() => {
      const all = document.getAnimations();
      const vt = all.filter((a) => a.effect && a.effect.pseudoElement && a.effect.pseudoElement.indexOf('view-transition') > -1);
      vt.forEach((a) => { a.pause(); a.currentTime = +fz[1]; });
      try { sessionStorage.setItem('vtlog', JSON.stringify({ total: all.length, vt: vt.length, names: vt.map((a) => a.effect.pseudoElement).slice(0, 12) })); } catch (err) {}
    });
  });

  /* ---------- scroll reveal: opacity and a short rise, once ---------- */
  const countUp = (b) => {
    const n = +b.dataset.n, t0 = performance.now(), D = 900;
    const step = (t) => { const k = Math.min(1, (t - t0) / D); b.textContent = Math.round(n * (1 - Math.pow(2, -10 * k)) / (1 - Math.pow(2, -10))); if (k < 1) requestAnimationFrame(step); else b.textContent = n; };
    requestAnimationFrame(step);
  };
  const rvSel = '.sec-h, .feature, .index .row, .read, .now, .career-h, .acc-i, .contact h2, .mail, .contact-grid, .chap .rail, .chap .body > *, .meta, .c-stage, .wblock .wtxt, .pair, .strip, .loupe, .pending, .next a';
  if ('IntersectionObserver' in window && !reduce && !root.classList.contains('static')) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); $$('.mk', e.target).forEach((m) => m.classList.add('in')); io.unobserve(e.target); $$('b[data-n]', e.target).forEach(countUp); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    $$('.stage, .loupe, .pair figure, .strip, .pending').forEach((el) => { el.classList.add('mk'); io.observe(el.parentElement); });
    $$('.ledger b').forEach((b) => { const n = parseInt(b.textContent, 10); if (!isNaN(n) && String(n) === b.textContent.trim()) { b.dataset.n = n; b.textContent = '0'; } });
    $$(rvSel).forEach((el) => { if (el.getBoundingClientRect().top > innerHeight * 0.92) { el.classList.add('rv'); } io.observe(el); });
    $$('.career, .phases, .ledger').forEach((el) => io.observe(el));
  } else { $$('.career, .phases').forEach((el) => el.classList.add('in')); }

  /* ---------- back to top ---------- */
  $$('[data-top]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); (lenis ? lenis.scrollTo(0) : scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })); }));
})();
