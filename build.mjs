// בונה את האתר מתיקיית src אל תיקיית dist.  הרצה: node build.mjs
// משתני סביבה: BASE = תחילית נתיב, SITE_URL = הכתובת הסופית, NOINDEX=1 = הסתרה ממנועי חיפוש
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SCHOOL, SOCIAL, MENU, MORE, TOP, MAIL, PLACES, CREDITS } from './src/data.mjs';
import { pages, esc, link, btn, MARK, HAND } from './src/pages.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(process.env.OUT || path.join(ROOT, 'dist'));
const BASE = (process.env.BASE || '').replace(/\/$/, '');
const SITE_URL = (process.env.SITE_URL || 'https://www.tikah.co.il').replace(/\/$/, '');
const NOINDEX = '<meta name="robots" content="noindex">';
const base = s => BASE ? s.replace(/((?:href|src|action|poster|data-src|data-base)=")\/(?!\/)/g, `$1${BASE}/`).replace(/url\(\//g, `url(${BASE}/`) : s;
// טווח מספרים כמו 8–10 מתהפך בכתיבה מימין לשמאל, לכן הוא נעטף בכיוון קבוע
const ranges = s => s.split(/(<script[\s\S]*?<\/script>|<[^>]+>)/).map((x, i) => i % 2 ? x : x.replace(/\d[\d/]*–\d[\d/]*/g, '<bdi dir="ltr">const write = (rel</bdi>')).join('');
const write = (rel, s) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };

const search = `<form class="search" action="/search/" role="search"><label for="q">חיפוש באתר</label><span><input id="q" type="search" name="q" autocomplete="off"><button class="btn"><b>חיפוש</b></button></span></form>`;

const arrive = `<section class="arrive" aria-labelledby="arrive-h"><div class="ticket">
  <div class="stub"><h2 id="arrive-h">קו 93 מגיע לבית הספר</h2><p>קווי האוטובוס לשני הקמפוסים: 93 ו-93א'.</p><p><a href="mailto:${MAIL}">${MAIL}</a></p></div>
  ${PLACES.map(p => `<div class="place"><h3>${p.name}</h3><p>${p.who}</p><p class="tel"><a href="tel:${p.tel.replace('-', '')}"><bdi>${p.tel}</bdi></a></p><p class="go">${link('ניווט ב-Waze', 'https://waze.com/ul/' + p.waze)}</p>
    <details><summary>הצגת מפה</summary><iframe src="https://www.google.com/maps?q=${p.geo}&amp;hl=iw&amp;z=16&amp;output=embed" title="מפה: ${p.name}, קריית חיים" loading="lazy"></iframe></details></div>`).join('')}
</div></section>`;

const layout = ({ slug, title, field = 'mint', quiet, body, desc, robots = process.env.NOINDEX ? NOINDEX : '' }) => {
  const url = slug ? `/${slug}/` : '/', cur = [url === '/404/' ? '' : url];
  const li = ([t, h]) => `<li>${link(t, h, cur[0])}</li>`;
  const full = slug ? `${title} | ${SCHOOL}` : SCHOOL;
  return base(ranges(`<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc || `${title}, ${SCHOOL}, חיפה`)}">
${robots}
<link rel="canonical" href="${SITE_URL + encodeURI(url)}">
<meta property="og:title" content="${esc(full)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="he_IL">
<meta name="theme-color" content="#14256b">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/karantina-hebrew-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/ibm-plex-sans-hebrew-hebrew-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/site.css">
<script src="/site.js" defer></script>
</head>
<body class="f-${field}${quiet ? ' quiet' : ''}">
<a class="skip" href="#main">דילוג לתוכן</a>
<header class="head">
  <a class="brand" href="/" aria-label="${SCHOOL}, לעמוד הבית">${MARK}<span>תיכון קריית חיים</span></a>
  <nav class="top" aria-label="עמודים עיקריים"><ul>${TOP.map(li).join('')}</ul></nav>
  <button class="btn menu-open" aria-haspopup="dialog" aria-controls="menu"><b>תפריט</b></button>
</header>
<dialog class="menu" id="menu" aria-label="תפריט האתר"><div class="menu-in">
  <button class="btn menu-close"><b>סגירה</b></button>
  <nav aria-label="כל העמודים"><ul class="big">${MENU.map(li).join('')}</ul><ul class="small">${MORE.map(li).join('')}</ul></nav>
  ${search}
</div></dialog>
<main id="main">
${body}
</main>
${quiet ? '' : arrive}
<footer class="foot">
  <div class="foot-mark">${MARK}${quiet ? '' : HAND}</div>
  <nav aria-label="תחתית העמוד"><ul>${MENU.map(li).join('')}</ul><ul>${MORE.map(li).join('')}</ul><ul>${SOCIAL.map(li).join('')}</ul></nav>
  <details class="credits"><summary>קרדיטים לתמונות</summary><ul>${CREDITS.map(([t, a, l, h]) => `<li>${link(t, h)}, ${a} (${l})</li>`).join('')}</ul></details>
  <p>${SCHOOL}</p>
</footer>
</body>
</html>
`));
};

fs.mkdirSync(OUT, { recursive: true });
fs.cpSync(path.join(ROOT, 'src/static'), OUT, { recursive: true });
const index = [], urls = [];
for (const p of pages) {
  write(p.slug === '404' ? '404.html' : path.join(p.slug, 'index.html'), layout(p.hidden ? { ...p, robots: NOINDEX } : p));
  if (p.hidden) continue;
  const u = p.slug ? `/${p.slug}/` : '/';
  urls.push(u);
  const x = p.body.replace(/<(script|svg|template)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  index.push({ u: BASE + u, t: p.title, x });
}
write('search-index.json', JSON.stringify(index));
write('site.css', base(fs.readFileSync(path.join(ROOT, 'src/site.css'), 'utf8')));
write('site.js', fs.readFileSync(path.join(ROOT, 'src/site.js'), 'utf8'));
write('favicon.svg', MARK.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"').replace(/currentColor/g, '#14256b').replace('fill="none"', 'fill="#fff"'));
write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${SITE_URL}${encodeURI(u)}</loc></url>`).join('\n')}\n</urlset>\n`);
write('.nojekyll', '');
console.log(`נבנו ${urls.length} עמודים אל ${OUT}`);
