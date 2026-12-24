const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const EASE = 'cubic-bezier(.16,1,.3,1)';

// תפריט
const menu = $('.menu');
$('.menu-open').addEventListener('click', () => menu.showModal());
$('.menu-close').addEventListener('click', () => menu.close());
menu.addEventListener('click', e => { if (e.target === menu) menu.close(); });

// סרטון החוף: נטען רק כשרואים אותו, ולא למי שביקש להפחית תנועה או לחסוך בנתונים
const film = $('video[data-src]');
if (film && !calm && !navigator.connection?.saveData) {
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { if (!film.src) film.src = film.dataset.src; film.play().catch(() => {}); } else film.pause();
  }).observe(film);
}

// כניסת תוכן: שום דבר לא מוסתר מראש. האנימציה רצה רק ברגע שהאלמנט נכנס למסך מלמטה.
if (!calm && 'IntersectionObserver' in window) {
  const seen = new IntersectionObserver(es => {
    let n = 0;
    for (const { target: t, isIntersecting: on, boundingClientRect: r } of es) {
      if (!on) continue;
      seen.unobserve(t);
      if (r.top < innerHeight * .6) continue;
      const w = t.matches('.win');
      t.animate(w
        ? [{ opacity: 0, transform: 'scale(.72)' }, { opacity: 1, transform: 'none' }]
        : [{ opacity: 0, transform: 'translateY(28px)' }, { opacity: 1, transform: 'none' }],
        { duration: w ? 1100 : 800, delay: Math.min(n++, 6) * 80, easing: EASE, fill: 'backwards' });
    }
  });
  $$('main h2, main h3, main section p, main .win, main li, .pick label, .place, .stub, .foot-mark, .foot nav').forEach(t => { if (!t.closest('.hero, .in-hero, .frame, .stage, details')) seen.observe(t); });
}

// החלפת תמונה בתוך חלון המעוין
function swap(box, src) {
  const old = $$('img', box), img = new Image();
  if (old.at(-1).getAttribute('src') === src) return;
  img.alt = ''; img.src = src; box.append(img);
  const clear = () => old.forEach(x => x.remove());
  if (calm) return clear();
  const a = img.animate([{ opacity: 0, transform: 'scale(1.18)' }, { opacity: 1, transform: 'none' }], { duration: 700, easing: EASE });
  a.onfinish = clear;
}

// בורר המגמות
const data = $('#mix-data');
if (data) {
  const D = JSON.parse(data.textContent), mix = $('.mix'), root = $('.s-a img').getAttribute('src').replace(/[^/]+$/, '');
  const sum = (a, b) => { const [x, y] = [a, b].map(s => s.split('–').map(Number)); const lo = x[0] + y[0], hi = x.at(-1) + y.at(-1); return lo === hi ? `${lo}` : `${lo}–${hi}`; };
  const draw = () => {
    const v = k => D[k][+$(`input[name=${k}]:checked`, mix).value], a = v('a'), b = v('b');
    for (const [k, t] of [['a', a], ['b', b]]) { swap($('.s-' + k), root + t.i + '.webp'); $(`.o-${k} h3`).textContent = t.n; $(`.o-${k} p`).textContent = t.d; }
    $('.s-u strong').textContent = sum(a.u, b.u);
  };
  mix.addEventListener('change', draw);
  $('.shuffle').addEventListener('click', () => {
    for (const k of 'ab') { const r = $$(`input[name=${k}]`, mix), i = r.findIndex(x => x.checked); r[(i + 1 + Math.floor(Math.random() * (r.length - 1))) % r.length].checked = true; }
    draw();
  });
  draw();
}

// ציר השנים: מתחלף לבד לאט, ונעצר ברגע שבוחרים שנה
const times = $('.times');
if (times) {
  const btns = $$('.years button', times), pics = $$('.win img', times), caps = $$('.cap', times);
  let i = 0, timer, visible = false;
  const show = n => { i = n; btns.forEach((b, k) => b.setAttribute('aria-pressed', k === n)); [pics, caps].forEach(l => l.forEach((x, k) => x.classList.toggle('on', k === n))); };
  const stop = () => { clearInterval(timer); timer = null; };
  let auto = !calm;
  btns.forEach((b, n) => b.addEventListener('click', () => { auto = false; stop(); show(n); }));
  $('.frame', times).addEventListener('click', () => { auto = false; stop(); show((i + 1) % btns.length); });
  const tick = () => { stop(); if (auto && visible && !document.hidden) timer = setInterval(() => show((i + 1) % btns.length), 5500); };
  document.addEventListener('visibilitychange', tick);
  times.addEventListener('focusin', () => { auto = false; stop(); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) pics.forEach(p => { p.loading = 'eager'; }); tick(); }).observe($('.frame', times));
}

// חיפוש
const list = $('.results-list');
if (list) {
  const q = (new URLSearchParams(location.search).get('q') || '').trim(), count = $('.results-count');
  $$('input[name=q]').forEach(x => { x.value = q; });
  const mark = (el, s) => {
    const low = s.toLowerCase(), k = q.toLowerCase(); let p = 0, at;
    while ((at = low.indexOf(k, p)) >= 0) { const m = document.createElement('mark'); m.textContent = s.slice(at, at + k.length); el.append(s.slice(p, at), m); p = at + k.length; }
    el.append(s.slice(p));
  };
  if (!q) count.textContent = 'כתבו מילה, למשל "כימיה" או "בגרות".';
  else fetch($('.results').dataset.base + 'search-index.json').then(r => r.json()).then(all => {
    const k = q.toLowerCase();
    const hits = all.map(p => ({ ...p, s: (p.t.toLowerCase().includes(k) ? 100 : 0) + p.x.toLowerCase().split(k).length - 1 })).filter(p => p.s).sort((a, b) => b.s - a.s);
    count.textContent = !hits.length ? `לא מצאנו את "${q}". נסו מילה אחרת.` : hits.length === 1 ? `עמוד אחד עם "${q}"` : `${hits.length} עמודים עם "${q}"`;
    for (const p of hits) {
      const li = document.createElement('li'), a = document.createElement('a'), d = document.createElement('p');
      a.href = p.u; mark(a, p.t);
      const at = Math.max(0, p.x.toLowerCase().indexOf(k) - 80);
      mark(d, (at ? '…' : '') + p.x.slice(at, at + 240) + (p.x.length > at + 240 ? '…' : ''));
      li.append(a, d); list.append(li);
    }
  }).catch(() => { count.textContent = 'החיפוש לא זמין כרגע. אפשר לנסות שוב או לפתוח את התפריט.'; });
}
