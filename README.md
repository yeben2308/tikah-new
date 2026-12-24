# אתר תיכון קריית חיים, הגרסה החדשה

אתר סטטי, בלי תלויות ובלי תשלום. הגרסה המשוכפלת מ-Wix נשמרת בנפרד במאגר `tikah-site` ולא קשורה למאגר הזה.

## איך מעדכנים
- **מגמות, קישורים, טלפונים, פרויקטים, תפריט:** `src/data.mjs`
- **טקסט ההיסטוריה ומכתב המנהל:** `src/pages/`
- **מבנה העמודים:** `src/pages.mjs`, **עיצוב:** `src/site.css`, **פעולות:** `src/site.js`

בנייה: `node build.mjs` (התוצאה בתיקיית `dist`).
לכתובת הזמנית: `BASE=/tikah-new SITE_URL=https://yeben2308.github.io/tikah-new NOINDEX=1 node build.mjs` (ב-Git Bash להוסיף `MSYS_NO_PATHCONV=1`), ואז דחיפת `dist` לענף `gh-pages`.
בדומיין הסופי בונים בלי `BASE` ובלי `NOINDEX`.

## הרעיון
המעוין של סמל תק"ח (יחס 2:1) הוא החלון שדרכו רואים הכול: סרטון, תמונות, כפתורים, תבליטים ותחתית העמוד.
הסמל וכתב היד "תיכון של החיים!" חולצו מהלוגו של בית הספר (`src/marks.json`).

## מקורות ורישיונות
| חומר | מקור | רישיון |
| --- | --- | --- |
| גופן Karantina, גופן IBM Plex Sans Hebrew | Fontsource | OFL 1.1, הקבצים ב-`src/static/fonts` |
| `beach.mp4`, `school.mp4`, `theatre.mp4` | סרטוני בית הספר | של בית הספר. יש לוודא שאישורי הצילום בתוקף |
| `tile-*`, `tracks-*`, `social-*`, `memorial-3` | הועלו לאתר הישן על ידי בית הספר | באחריות בית הספר |
| `science-1`, `art-1`, `math-1`, `lit-1`, `pe-1`, וחלק מתמונות `tracks-*` | תחליפים חופשיים, פירוט ב-README של `tikah-site` | Mixkit / CC0 |
| `h-*`, `now-*` | Wikimedia Commons, קרדיט מלא בתחתית האתר | נחלת הכלל, CC BY 2.5, CC BY-SA 3.0 |
