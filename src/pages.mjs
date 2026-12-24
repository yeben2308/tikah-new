// גוף העמודים. התוכן עצמו נמצא ב-data.mjs ובתיקיית pages.
import fs from 'node:fs';
import { QUICK, TRACKS, GROUPS, PROJECTS, PRINCIPALS, TIMES, PLACES } from './data.mjs';
const at = f => new URL(f, import.meta.url);
const marks = JSON.parse(fs.readFileSync(at('marks.json'), 'utf8'));
const links = JSON.parse(fs.readFileSync(at('projects-links.json'), 'utf8'));
const text = f => fs.readFileSync(at('pages/' + f), 'utf8');

export const esc = s => s.replace(/&(?!quot;|amp;)/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const attrs = (h, cur) => `href="${esc(encodeURI(h))}"${/^https?:/.test(h) || /\.(pdf|mp4)$/.test(h) ? ' target="_blank" rel="noopener"' : ''}${cur && cur === h ? ' aria-current="page"' : ''}`;
export const link = (t, h, cur) => `<a ${attrs(h, cur)}>${t}</a>`;
export const btn = (t, h, c = '') => `<a class="btn ${c}" ${attrs(h)}><b>${t}</b></a>`;
export const MARK = `<svg class="mark" viewBox="0 0 1656 844" aria-hidden="true"><path d="M36 422 820 26l808 396-808 396z" fill="none" stroke="currentColor" stroke-width="24" stroke-linejoin="round"/><path d="${marks.inner}" fill="currentColor" fill-rule="evenodd"/></svg>`;
export const HAND = `<svg class="hand" viewBox="20 20 1560 420" role="img" aria-label="תיכון של החיים!"><path d="${marks.hand}" fill="currentColor" fill-rule="evenodd"/></svg>`;
const img = (n, alt = '', c = '', eager) => `<img src="/img/${n}.webp" alt="${esc(alt)}"${c ? ` class="${c}"` : ''}${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
const win = (inner, c = '') => `<div class="win ${c}">${inner}</div>`;
const units = u => u ? `${u} יח"ל` : '';
const hero = (h1, lead, pic, alt, extra = '') => `<section class="in-hero"><div class="in-text"><h1>${h1}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}${extra}</div>${win(img(pic, alt, '', true), 'main-win')}</section>`;

const A = TRACKS.filter(t => t.g === 'a').filter(t => t.n !== 'פסיכולוגיה'), B = TRACKS.filter(t => t.g === 'b');
const pick = (list, name, legend) => `<fieldset class="pick"><legend>${legend}</legend>${list.map((t, i) => `<label><input type="radio" name="${name}" value="${i}"${i ? '' : ' checked'}><span>${t.c || t.n}</span></label>`).join('')}</fieldset>`;
const slim = l => l.map(t => ({ n: t.c || t.n, u: t.u, i: t.i, d: t.c === 'מדעי החברה' ? 'סוציולוגיה ופסיכולוגיה יחד: להבין את המתרחש סביבנו, ולחקור את ההתנהגות הגלויה והסמויה של האדם.' : t.d }));

const home = `
<section class="hero">
  <div class="win main-win"><video muted loop playsinline poster="/img/beach.webp" data-src="/media/beach.mp4" aria-label="תלמידות רוקדות במים בחוף קריית חיים, מתוך סרטון בית הספר"></video></div>
  <h1>תיכון <br>קריית חיים</h1>
  <div class="hero-hand">${HAND}</div>
  <div class="hero-act"><p class="lead">בוחרים מגמות לשנת הלימודים תשפ"ז, כאן, ליד הים.</p>
  <p>${btn('לאיזור העולים לתיכון', '/בחירתמגמות/', 'go')}</p></div>
</section>

<section class="quick" aria-labelledby="quick-h">
  <h2 id="quick-h">נכנסים מכאן כל יום</h2>
  <ul>${QUICK.map(([t, h]) => `<li>${btn(t, h)}</li>`).join('')}</ul>
</section>

<section class="mix f-navy" aria-labelledby="mix-h">
  <div class="mix-head"><h2 id="mix-h">מגמה ועוד מגמה</h2><p>בחרו מגמה מכל אשכול וראו מה לומדים בשילוב הזה. זו רק התרשמות: השיבוץ נקבע בטופס, אחרי ועדות הייעוץ.</p></div>
  <div class="mix-body">
    ${pick(A, 'a', "אשכול א'")}
    <div class="stage">
      <div class="win s-a">${img(A[0].i)}</div><div class="win s-b">${img(B[0].i)}</div>
      <div class="win s-u"><p><strong dir="ltr">13</strong> יחידות לימוד</p></div>
    </div>
    ${pick(B, 'b', "אשכול ב'")}
  </div>
  <div class="mix-out" aria-live="polite">
    <div class="o-a"><h3>${slim(A)[0].n}</h3><p>${slim(A)[0].d}</p></div>
    <div class="o-b"><h3>${slim(B)[0].n}</h3><p>${slim(B)[0].d}</p></div>
    <p class="mix-go">${btn('לכל המגמות', '/מגמות/', 'go')} <button class="btn ghost shuffle" type="button"><b>שילוב אחר</b></button></p>
  </div>
  <script type="application/json" id="mix-data">${JSON.stringify({ a: slim(A), b: slim(B) }).replace(/</g, '\\u003c')}</script>
</section>

<section class="roots" aria-labelledby="roots-h"><div class="panel">
  <h2 id="roots-h">נטועים בקהילה, <br>מצמיחים אדם</h2>
  ${win(img('h-1934-view', 'בתי קריית חיים בין החולות, 1934'))}
  <div class="roots-text">
    <div><h3>הערכים שלנו</h3><p>קהילתיות, שייכות, מצויינות. אנו מחוייבים להעניק יחס אישי לכל באי בית הספר, כחלק מטיפוח ערך השייכות אליו ואל הקהילה.</p></div>
    <div><h3>דבר המנהל</h3><p>"אנו מאמינים שכל תלמיד ותלמידה הם עולם ומלואו עם יכולות, חלומות ונתיב ייחודי."</p><p>אמיר איזנברג, מנכ"ל בית הספר</p></div>
    <p>${btn('לחזון המלא', '/חזון/', 'dark')}</p><p>${link('למכתב המנהל', '/דברהמנהלת/')}</p>
  </div>
</div></section>

<section class="times" aria-labelledby="times-h">
  <h2 id="times-h">הכול התחיל בחול</h2>
  <div class="frame"><div class="win">${TIMES.map((t, i) => img(t[1], t[3], i ? '' : 'on')).join('')}</div></div>
  <div class="years" role="group" aria-label="בחירת שנה">${TIMES.map((t, i) => `<button type="button" aria-pressed="${!i}">${t[0]}</button>`).join('')}</div>
  <div class="caps">${TIMES.map((t, i) => `<div class="cap${i ? '' : ' on'}"><p>${t[2]}</p><p class="fine">${t[3]}</p></div>`).join('')}</div>
  <p class="more">${btn('לסיפור המלא', '/אודות/', 'dark')}</p>
</section>

<section class="works" aria-labelledby="works-h">
  <div class="works-head"><h2 id="works-h">תלמידים חוקרים בנתונים</h2><p>שמונה פרויקטי גמר של מגמת מידע ונתונים, תשפ"ה. כל אחד נפתח כדשבורד ב-Power BI.</p></div>
  <ul class="rows">${PROJECTS.map((p, i) => `<li><a ${attrs(links[i].pbi)}>${win(img(links[i].img.match(/img\/(.*)\.webp/)[1]))}<span><strong>${esc(p[0])}</strong><span>${esc(p[1])}</span></span></a></li>`).join('')}</ul>
  <p class="more">${btn('לכל הפרויקטים והשאלות', '/social-studies/', 'dark')}</p>
</section>`;

const about = text('about.html').split(/(?=<h2>)/);
const aboutPage = hero('על בית הספר', 'הוקם בשנת הלימודים תש"ב, 1941/2, על מתחם שבו פעל בית ספר כבר מ-1934.', 'h-1934-view', 'מראה קריית חיים, 1934', `<p>${btn('לצפייה בסרטון בית הספר', '/media/school.mp4', 'dark')}</p>`) + `
<div class="story">
  <aside class="story-side" aria-label="פרקים"><ul>${about.filter(s => s.startsWith('<h2>')).map((s, i) => `<li><a href="#p${i + 1}">${s.match(/<h2>(.*?)<\/h2>/)[1]}</a></li>`).join('')}<li><a href="#principals">מנהלי בית הספר</a></li><li><a href="#staff">הנהלת בית הספר</a></li></ul></aside>
  <div class="prose">${about.slice(1).map((s, i) => `<section id="p${i + 1}">${s}</section>${i === 0 ? `<figure>${win(img('h-1938-school', 'קריית חיים מבניין בית הספר, 1938'))}<figcaption>קריית חיים מבניין בית הספר, 1938. צילום: טים גידל</figcaption></figure>` : i === 2 ? `<figure>${win(img('now-street', 'רחוב בקריית חיים'))}<figcaption>רחוב בקריית חיים, 2013. צילום: Orrling</figcaption></figure>` : ''}`).join('\n')}
  <p class="fine">לוקט ונרשם ע"י ד"ר דודי גושן ואילן וקנין, נובמבר 2015. הנתונים נכונים למועד הכתיבה.</p></div>
</div>
<section class="principals f-yellow" id="principals"><h2>מנהלי בית הספר לדורותיו</h2><ol>${PRINCIPALS.map(([y, n]) => `<li><strong>${esc(n)}</strong><bdi>${y}</bdi></li>`).join('')}</ol></section>
<section class="note" id="staff"><h2>הנהלת בית הספר</h2><p class="lead">שמות חברי ההנהלה ופרטי הקשר שלהם יעלו לכאן בקרוב. עד אז אפשר לפנות למזכירות: <a href="tel:048412228"><bdi>04-8412228</bdi></a>.</p></section>`;

const P = text('principal.html').split('\n');
const principal = hero('דבר המנהל', 'לכל באי קריית החינוך שלום וברכה', 'now-beach', 'חוף קריית חיים') + `
<div class="letter prose">${P.slice(0, -2).join('\n')}<p class="sign"><strong>אמיר איזנברג</strong>מנכ"ל בית הספר</p></div>`;

const vision = hero('חזון בית הספר', 'נטועים בלב הקהילה ומצמיחים אדם', 'now-sunset', 'שקיעה בחוף קריית חיים') + `
<div class="vision">
  <p class="lead">תיכון קרית חיים הינו בית חינוך הנטוע בליבה של קהילתו. אנו מטפחים תרבות של מצויינות תוך פיתוח מסוגלות אישית ויכולות מגוונות.</p>
  <p class="lead">אנו חורטים על דגלנו את ערכי אהבת האדם, מעמיקים בתרבות השיח ועוסקים בזהות יהודית ישראלית ודמוקרטית.</p>
  <p class="lead">אנו מחוייבים להעניק יחס אישי לכל באי בית הספר, כחלק מטיפוח ערך השייכות אליו ואל הקהילה.</p>
</div>
<section class="values" aria-labelledby="val-h"><h2 id="val-h">הערכים שלנו</h2><ul class="gems"><li><span>קהילתיות</span></li><li><span>שייכות</span></li><li><span>מצויינות</span></li></ul></section>
<section class="values alt" aria-labelledby="exp-h"><h2 id="exp-h">המומחיות שלנו</h2><ul class="gems"><li><span>יחס אישי</span></li><li><span>מעורבות חברתית</span></li><li><span>מרחבים <br>פורצי דרך</span></li></ul></section>`;

const track = t => `<li id="t${TRACKS.indexOf(t)}">${win(img(t.i))}<div><h3>${t.n}</h3>${t.u || t.k ? `<p class="meta">${[units(t.u), t.k].filter(Boolean).join(', ')}</p>` : ''}<p>${t.d}</p><p>${link(t.l.endsWith('.pdf') ? 'לחוברת המגמות' : 'למד עוד על המגמה', t.l)}</p></div></li>`;
const tracks = hero('המגמות שלנו', 'מה לומדים, כמה יחידות ובאיזה מסלול. כל המגמות לתשפ"ז, במקום אחד.', 'science-1', 'עבודה במעבדה', `<p>${btn('לחוברת המגמות (PDF)', '/files/batei-megamot.pdf', 'dark')}</p>`) + `
<nav class="jump" aria-label="מעבר לקבוצת מגמות"><ul>${GROUPS.map(([g, n]) => `<li><a href="#g-${g}">${n}</a></li>`).join('')}</ul></nav>
${GROUPS.map(([g, n, s]) => { const l = TRACKS.filter(t => t.g === g); return `<section class="group" id="g-${g}"><div class="group-head"><h2>${n}</h2><p>${s}</p></div><ul class="rows tracks">${l.map(track).join('')}</ul></section>`; }).join('\n')}
<section class="note"><h2>כבר החלטתם?</h2><p>${btn('לטפסים של בחירת מגמות', '/בחירתמגמות/', 'go')}</p></section>`;

const social = hero('מידע ונתונים', 'פרויקטי הגמר של תשפ"ה: שמונה שאלות מחקר, שמונה דשבורדים.', 'tracks-7', 'גרפים של נתונים') + `
<ol class="projects">${PROJECTS.map((p, i) => `<li><a class="cover" ${attrs(links[i].pbi)}><img src="${links[i].img}" alt="שער הפרויקט: ${esc(p[0])}" loading="lazy" decoding="async"></a><div><h2>${esc(p[0])}</h2><p>${esc(p[1])}</p><p class="acts">${btn('לדשבורד', links[i].pbi, 'dark')} ${link('למסמך הפרויקט', links[i].doc)}</p><details><summary>${p[2].length} שאלות המחקר</summary><ol>${p[2].map(q => `<li>${esc(q)}</li>`).join('')}</ol></details></div></li>`).join('')}</ol>`;

const F = 'https://forms.office.com/r/', SP = 'https://eduhaifa365-my.sharepoint.com/:f:/g/personal/1002026036_haifa365_org_il/EkFnFSQ01TRNoyzVUGdTx8kBKbq98xpuGmad6eOam1Iebg';
const choose = hero('בחירת מגמות', 'שלושה צעדים לעולים לתיכון. קראו היטב את ההוראות בכל טופס, ובסיום לחצו על שלח.', 'now-kite', 'גלשן רוח בחוף קריית חיים') + `
<ol class="steps">
  <li><h2>בוחרים מגמות</h2><p>ממלאים את טופס בחירת המקצועות המורחבים, בהתאם למסלול ששובצת אליו לאחר ועדות הייעוץ.</p><p>${btn('למילוי הטופס', F + 'GGhSEiLSaQ', 'go')}</p></li>
  <li><h2>שולחים תמונה</h2><p>שומרים קובץ של תמונת פספורט בשם התלמיד ומספר תעודת הזהות שלו, ומעלים אותו.</p><p>${btn('לשליחת תמונה', SP, 'go')}</p></li>
  <li><h2>בוחרים חבר לכיתה</h2><p>ממלאים את טופס בחירת חבר לכיתה. רק הטופס שנשלח אחרון יילקח בחשבון.</p><p>${btn('למילוי הטופס', F + 'ukYwbE5mrG', 'go')}</p></li>
</ol>
<section class="note"><h2>עוד לא סגורים?</h2><p>${btn('לכל המגמות', '/מגמות/', 'dark')} ${link('לחוברת המגמות (PDF)', '/files/batei-megamot.pdf')}</p></section>`;

const memorial = `<section class="memorial"><div><h1>לזכר הנופלים</h1><p class="lead">כאן מונצחים הנופלים בכל מערכות ישראל מהתיכון המקיף בקריית חיים, חיפה.</p></div><figure>${img('memorial-3', 'קיר ההנצחה בבית הספר: תמונות הנופלים ממוסגרות בשורות', '', true)}<figcaption>קיר ההנצחה בבית הספר</figcaption></figure></section>`;

const division = (h, i, pic, alt) => { const p = PLACES[i]; return hero(h, `${p.name}, קריית חיים. טלפון <a href="tel:${p.tel.replace('-', '')}"><bdi>${p.tel}</bdi></a>`, pic, alt) + `<section class="note"><h2>העמוד הזה בבנייה</h2><p class="lead">בינתיים, אלה הדברים שמחפשים הכי הרבה:</p><p>${btn('מערכת שעות', QUICK[5][1], 'dark')} ${btn('משוב תלמידים והורים', QUICK[4][1], 'dark')}</p></section>`; };
const subject = (h, pic, alt, names) => { const l = TRACKS.filter(t => names.includes(t.n) && t.g !== 's'); return hero(h, 'התוכן של העמוד הזה בהכנה.', pic, alt, l.length ? '' : `<p>${btn('לכל המגמות', '/מגמות/', 'dark')}</p>`) + (l.length ? `<section class="group"><div class="group-head"><h2>המגמות הקרובות</h2></div><ul class="rows tracks">${l.map(track).join('').replace(/ id="t\d+"/g, '')}</ul><p class="more">${btn('לכל המגמות', '/מגמות/', 'dark')}</p></section>` : ''); };

const search = `<section class="results" data-base="/"><h1>חיפוש באתר</h1><form class="search" action="/search/" role="search"><label for="q2">מה מחפשים?</label><span><input id="q2" type="search" name="q" autocomplete="off"><button class="btn"><b>חיפוש</b></button></span></form><p class="lead results-count" role="status"></p><ol class="results-list"></ol><noscript><p>החיפוש דורש JavaScript. ${link('לכל המגמות', '/מגמות/')}</p></noscript></section>`;

export const pages = [
  { slug: '', title: 'בית', body: home, field: 'mint', desc: 'תיכון עירוני מקיף קריית חיים, חיפה: מגמות, בחירת מגמות לתשפ"ז, קישורים יומיים, היסטוריה וחזון.' },
  { slug: 'אודות', title: 'אודות', body: aboutPage, field: 'pale' },
  { slug: 'דברהמנהלת', title: 'דבר המנהל', body: principal, field: 'mint' },
  { slug: 'חזון', title: 'חזון', body: vision, field: 'yellow' },
  { slug: 'מגמות', title: 'מגמות', body: tracks, field: 'mint' },
  { slug: 'social-studies', title: 'מידע ונתונים', body: social, field: 'navy' },
  { slug: 'בחירתמגמות', title: 'בחירת מגמות', body: choose, field: 'yellow' },
  { slug: 'זכרהנופלים', title: 'לזכר הנופלים', body: memorial, field: 'navy', quiet: true },
  { slug: 'חטיבהעליונה', title: 'חטיבה עליונה', body: division('חטיבה עליונה', 0, 'now-street', 'רחוב בקריית חיים'), field: 'mint' },
  { slug: 'חטיבתשקד', title: 'חטיבת שקד', body: division('חטיבת שקד', 0, 'now-beach', 'חוף קריית חיים'), field: 'yellow' },
  { slug: 'חטיבתדגן', title: 'חטיבת דגן', body: division('חטיבת דגן', 1, 'now-promenade', 'הטיילת בחוף קריית חיים'), field: 'pale' },
  { slug: 'science', title: 'מדעים', body: subject('מדעים', 'science-1', 'עבודה במעבדה', ['פיזיקה', 'כימיה', 'ביולוגיה']), field: 'mint' },
  { slug: 'art', title: 'אמנות', body: subject('אמנות', 'art-1', 'עבודה בחימר על אובניים', ['אדריכלות', 'קולנוע ותקשורת']), field: 'yellow' },
  { slug: 'math', title: 'מתמטיקה', body: subject('מתמטיקה', 'math-1', 'שולחן לימודים עם ספרים ומחשבון', ['הנדסת תוכנה', 'מידע ונתונים', 'פיזיקה']), field: 'pale' },
  { slug: 'literature-arts', title: 'ספרות ואמנויות', body: subject('ספרות ואמנויות', 'lit-1', 'קריאה בספרייה', ['תיאטרון וקולנוע בראי הספרות', 'קולנוע ותקשורת']), field: 'yellow' },
  { slug: 'physical-education', title: 'חינוך גופני', body: subject('חינוך גופני', 'pe-1', 'שחייה בבריכה', []), field: 'mint' },
  { slug: 'search', title: 'חיפוש', body: search, field: 'pale', hidden: true },
  { slug: '404', title: 'העמוד לא נמצא', body: hero('לא מצאנו את העמוד', 'אולי הקישור השתנה. אפשר לחזור לעמוד הבית או לפתוח את התפריט.', 'now-sunset', 'שקיעה בחוף קריית חיים', `<p>${btn('לעמוד הבית', '/', 'dark')}</p>`), field: 'yellow', hidden: true },
];
