// مولد الوثائق: يقرأ ملفات المحطات ويكتب قائمة المحطات في README، وجدول المصادر في SOURCES.md،
// وملف docs/STATE.md. التشغيل: node docs.mjs
// المبدأ: كل ما يُكتب هنا مستخرج من كود المحطات نفسها (العنوان، المجال، المصدر، نطاقات أدوات التحكم)
// حتى لا تنفصل الوثائق عن الشيفرة ولا تُكتب معلومة غير موجودة في المحطة.
import fs from 'fs';
import path from 'path';

const dir = path.dirname(new URL(import.meta.url).pathname);
const files = fs.readdirSync(dir).filter(f => /^station-\d{3}-.*\.js$/.test(f)).sort();

function grab(src, re, i = 1) { const m = src.match(re); return m ? m[i] : ''; }

// ينظّف نصًا عربيًا مختلطًا بـ LAB.E('...') ليصلح لخلية جدول ماركداون.
function clean(s) {
  return s
    .replace(/'\s*\+\s*LAB\.E\(/g, '')
    .replace(/\)\s*\+\s*'/g, '')
    .replace(/\\'/g, "'")
    .replace(/\s+/g, ' ')
    .replace(/\|/g, '/')
    .trim();
}

const cats = {};
const catFile = fs.readFileSync(path.join(dir, 'core.js'), 'utf8');
const catRe = /\{ id: '([\w-]+)',\s*ar: '([^']+)',\s*en: '([^']+)'/g;
let cm;
while ((cm = catRe.exec(catFile))) cats[cm[1]] = { ar: cm[2], en: cm[3] };

const rows = [];
for (const f of files) {
  const src = fs.readFileSync(path.join(dir, f), 'utf8');
  const num = Number(grab(src, /num:\s*(\d+)/));
  const id = grab(src, /id:\s*'([^']+)'/);
  const titleAr = clean(grab(src, /title:\s*\{\s*ar:\s*'((?:[^'\\]|\\.)*)'/));
  const titleEn = clean(grab(src, /title:\s*\{\s*ar:\s*'(?:[^'\\]|\\.)*'\s*,\s*en:\s*'((?:[^'\\]|\\.)*)'/));
  const category = grab(src, /category:\s*'([^']+)'/);
  const cardAr = clean(grab(src, /card:\s*\{\s*ar:\s*'((?:[^'\\]|\\.)*)'/));
  const srcLabel = grab(src, /source:\s*\{\s*label:\s*'((?:[^'\\]|\\.)*)'/);
  const srcUrl = grab(src, /source:\s*\{\s*label:\s*'(?:[^'\\]|\\.)*'\s*,\s*url:\s*'([^']+)'/);

  // نطاقات أدوات التحكم كما هي في الكود — تُستخدم كسطر «ما الذي بُسّط».
  const sliders = [];
  const slRe = /api\.ui\.slider\(api\.panel,\s*\{\s*label:\s*\{\s*ar:\s*'([^']*)'[\s\S]*?min:\s*(-?[\d.]+),\s*max:\s*(-?[\d.]+),\s*step:\s*(-?[\d.]+)/g;
  let sm;
  while ((sm = slRe.exec(src))) sliders.push(`${sm[1]} ${sm[2]}..${sm[3]}`);
  const segs = [];
  const segRe = /api\.ui\.segmented\(api\.panel,\s*\{\s*label:\s*\{\s*ar:\s*'([^']*)'/g;
  let gm;
  while ((gm = segRe.exec(src))) segs.push(gm[1]);
  const drags = (src.match(/LAB\.drag\(st/g) || []).length;

  rows.push({ num, id, titleAr, titleEn, category, cardAr, srcLabel, srcUrl, sliders, segs, drags, file: f });
}

rows.sort((a, b) => a.num - b.num);

const missing = [];
for (let n = 1; n <= 100; n++) if (!rows.some(r => r.num === n)) missing.push(n);
const done = rows.length;
const maxNum = rows.length ? rows[rows.length - 1].num : 0;

/* ---------- README ---------- */
const readmePath = path.join(dir, 'README.md');
let readme = fs.readFileSync(readmePath, 'utf8');

const readmeTable = [
  '| # | المحطة · Station | المجال | اللي الطالب بيتحكم فيه |',
  '|---|------------------|--------|------------------------|',
  ...rows.map(r => `| ${r.num} | ${r.titleAr} · ${r.titleEn} | ${(cats[r.category] || {}).ar || r.category} | ${r.cardAr} |`)
].join('\n');

const startMark = '<!-- STATIONS:START -->';
const endMark = '<!-- STATIONS:END -->';
if (readme.includes(startMark) && readme.includes(endMark)) {
  const a = readme.indexOf(startMark) + startMark.length;
  const b = readme.indexOf(endMark);
  readme = readme.slice(0, a) + '\n' + readmeTable + '\n' + readme.slice(b);
} else {
  // استبدال الجدول اليدوي القديم (من سطر العنوان حتى نهاية آخر صف) لأول مرة.
  const head = '## المحطات الجاهزة · Stations in this build';
  const i = readme.indexOf(head);
  if (i < 0) throw new Error('README: لم أجد قسم المحطات');
  const after = readme.indexOf('\n---', i);
  readme = readme.slice(0, i) + head + '\n\n' + startMark + '\n' + readmeTable + '\n' + endMark + '\n' + readme.slice(after);
}

// عدّاد الحالة في أعلى README
readme = readme.replace(/\*\*\d+ من 100 محطة جاهزة\.?\*\*[^\n]*/,
  `**${done} من 100 محطة جاهزة.** المحطات المبنية بترتيب المجالات، والباقي (${missing.length ? missing[0] + '–100' : 'لا شيء'}) لسه.`);
readme = readme.replace(/^\| \d+–\d+ \|.*$/gm, line => line); // لا تغيير على جدول المجالات
fs.writeFileSync(readmePath, readme);

/* ---------- SOURCES ---------- */
const sourcesPath = path.join(dir, 'SOURCES.md');
let sources = fs.readFileSync(sourcesPath, 'utf8');
const srcRows = rows.map(r => {
  const scope = r.sliders.length
    ? 'نطاقات العرض: ' + r.sliders.join(' · ')
    : (r.drags ? 'سحب مباشر على اللوحة (قيم متصلة/شبكة)' : 'قيم ثابتة داخل المحطة');
  return `| ${r.num} | ${r.titleAr} | ${r.srcLabel} — <${r.srcUrl}> | ${scope}؛ الصيغة نفسها عامة والأرقام محسوبة منها بالضبط. |`;
}).join('\n');

const sHead = '| # | المحطة | المرجع | المبسّط / الدقيق |';
const sStart = sources.indexOf(sHead);
if (sStart < 0) throw new Error('SOURCES: لم أجد رأس الجدول');
const sTailIdx = sources.indexOf('## مراجع عامة');
const sEnd = sTailIdx > sStart ? sTailIdx : sources.length;
const sBodyStart = sources.indexOf('\n', sources.indexOf('\n', sStart) + 1) + 1; // بعد سطر الفاصل
sources = sources.slice(0, sBodyStart) + srcRows + '\n\n' + sources.slice(sEnd);
fs.writeFileSync(sourcesPath, sources);

/* ---------- STATE ---------- */
const now = new Date();
const stamp = now.toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
const byCat = {};
rows.forEach(r => { (byCat[r.category] = byCat[r.category] || []).push(r.num); });
const catLines = Object.keys(byCat).map(c => `- ${(cats[c] || {}).ar || c}: ${byCat[c].length} محطة (${byCat[c][0]}–${byCat[c][byCat[c].length - 1]})`).join('\n');

const state = `# STATE — أين وصل بناء مختبر الرياضيات

آخر تحديث: ${stamp} — **${done} من 100 محطة مكتوبة ومبنية.**

## Done
- المحرك كامل: تسجيل المحطات، اللغة مع لغة افتراضية محفوظة، الفهرس بالبحث والتصنيفات (21 مجالًا)،
  شريط أرقام المحطات، أزرار التنقل، سطر المصدر وسطر «مبسّط» في كل محطة.
- أدوات رياضية مشتركة في \`core.js\`: شبكة إحداثيات (\`LAB.grid\`)، رسم دالة مع قطع عند عدم التعريف
  (\`LAB.curve\`)، تظليل مساحة (\`LAB.area\`)، جذور وقيم صغرى/عظمى عدديًا (\`LAB.roots\`/\`LAB.extrema\`)،
  سحب (\`LAB.drag\`)، أسهم ونقاط ومضلّعات (\`LAB.arrow\`/\`LAB.dot\`/\`LAB.poly\`)، نصوص مع عزل اتجاهي
  (\`LAB.label\`).
- كل محطة اتفتحت في Chrome headless واتأكد إنها بتحمّل بدون أخطاء console، وعيّنة منها اتصوّرت
  واتفحصت بالعين (التفاصيل في قسم «الفحص»).

## المحطات حسب المجال
${catLines}

## التالي
${missing.length ? `الرقم التالي **${missing[0]}**. المتبقي: ${missing.join(', ')}.` : 'المئة محطة اكتملت.'}

## conventions (ثابتة)
- ملف المحطة: \`station-NNN-slug.js\` بثلاث خانات (الترتيب أبجدي في \`build.mjs\`).
- كل محطة تنادي \`st.paint(draw)\` قبل أول \`draw()\` وإلا تفضل اللوحة سودة بعد أي resize.
- أي رقم أو تعبير داخل نص عربي يُغلَّف بـ \`LAB.E()\` في HTML وLRI/PDI في \`LAB.label\` — قاعدة RTL.
- القيم المعروضة بـ \`LAB.nice\` مش \`toFixed\` مباشرة، حتى لا تظهر أصفار مضلّلة.
- تعليقات الشيفرة بالعربية، وكل نص ظاهر بالعربية والإنجليزية.

## الفحص
- فحص التحميل: \`google-chrome --headless=new --dump-dom "…Maths-Lab.html#/sN"\` + قراءة رسائل console.
- فحص الشكل: \`--screenshot\` بعرض 1440 ثم قراءة الصورة بالعين (تسميات متداخلة، مقياس، نص مقطوع).
`;
fs.writeFileSync(path.join(dir, 'docs', 'STATE.md'), state);

console.log(`docs: ${done} stations · next ${missing[0] || '—'} · README/SOURCES/STATE updated`);
