// Translations of the facts (texts written in English in tools/build/data): one value per field, by a stable key
// "<dataset>.<id>.<field>" (for example "jobs.hunting.summary").
//
// - English is the source. While the English pages are built, every key used is recorded with its text, and
//   saveSource() writes them to i18n/data/en/<dataset>.json (never edit those files by hand: they come from the data).
// - A translation lives in i18n/data/<lang>/<dataset>.json, same keys. A missing or empty key falls back to English and
//   the page shows the "English note"; scope() counts those fallbacks per page.
// - Long texts written in Markdown (GTA VI pages, IPL guide, tutorials) are whole files: <name>.<lang>.md next to <name>.en.md (readMd).
// List what is left to translate: node tools/i18n-missing.js
const fs = require('fs'), path = require('path');

const DIR = path.join(__dirname, '..', 'i18n', 'data');
const SOURCE = new Map(); // key -> { text, hint }
const tables = {};
const MAX_ENTRIES = 1500; // a dataset bigger than this is written in parts (<dataset>.<n>.json) so translators can share the work

function table(lang) {
  if (tables[lang]) return tables[lang];
  const out = {};
  const dir = path.join(DIR, lang);
  if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort()) {
    const data = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    for (const [k, v] of Object.entries(data)) if (!k.startsWith('@') && typeof v === 'string' && v.trim()) out[k] = v;
  }
  return (tables[lang] = out);
}

// Records the English text of a key and returns its text in `lang` (English when not translated yet).
function tr(lang, key, en, hint) {
  if (en == null || en === '') return en;
  if (!/^[a-z0-9-]+\.[\w.-]+$/.test(key)) throw new Error(`i18n data: bad key ${key}`);
  const known = SOURCE.get(key);
  if (!known) SOURCE.set(key, { text: en, hint });
  else if (known.text.toLowerCase() === en.toLowerCase()) en = known.text; // one value written with other capitals ("Credit Card Company"): one text
  else if (known.text !== en) throw new Error(`i18n data: key ${key} has two English texts:\n  ${known.text}\n  ${en}`);
  if (lang === 'en') return en;
  return table(lang)[key] || en;
}
const translated = (lang, key) => lang === 'en' || !!table(lang)[key];

// A translator for one page: T(key, en, hint) like tr(), and T.missing = how many texts fell back to English.
function scope(lang) {
  const T = (key, en, hint) => { if (en != null && en !== '' && !translated(lang, key)) T.missing++; return tr(lang, key, en, hint); };
  T.missing = 0;
  T.lang = lang;
  return T;
}
// Key part from a free text (for values used as their own id, such as a business type): "Clothing store" -> "clothing-store".
const keyOf = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'x';

// Markdown file in its language, else English: { text, missing }.
function readMd(dir, name, lang) {
  const own = path.join(dir, `${name}.${lang}.md`);
  if (lang !== 'en' && fs.existsSync(own)) return { text: fs.readFileSync(own, 'utf8'), missing: false };
  return { text: fs.readFileSync(path.join(dir, `${name}.en.md`), 'utf8'), missing: lang !== 'en' };
}

// Writes i18n/data/en/*.json from the keys recorded during the build. Hints are "@<key>" entries, next to their key.
function saveSource() {
  const byDataset = {};
  for (const [key, v] of SOURCE) (byDataset[key.split('.')[0]] = byDataset[key.split('.')[0]] || []).push([key, v]);
  const dir = path.join(DIR, 'en');
  fs.mkdirSync(dir, { recursive: true });
  for (const f of fs.readdirSync(dir)) if (f.endsWith('.json')) fs.unlinkSync(path.join(dir, f));
  for (const [ds, list] of Object.entries(byDataset)) {
    const parts = list.length > MAX_ENTRIES ? Math.ceil(list.length / MAX_ENTRIES) : 1;
    for (let p = 0; p < parts; p++) {
      const obj = {};
      for (const [key, v] of list.slice(p * MAX_ENTRIES, (p + 1) * MAX_ENTRIES)) { obj[key] = v.text; if (v.hint) obj[`@${key}`] = v.hint; }
      fs.writeFileSync(path.join(dir, parts > 1 ? `${ds}.${p + 1}.json` : `${ds}.json`), JSON.stringify(obj, null, 2) + '\n');
    }
  }
  return SOURCE.size;
}
module.exports = { tr, scope, translated, readMd, keyOf, saveSource, table, DIR };

// Small line under a page whose texts are not all translated yet (empty when everything is in the page's language).
function englishNote(lang, missing) {
  if (lang === 'en' || !missing) return '';
  const FX = require('../i18n/fivem.js');
  return `\n\n<small>${(FX[lang] || FX.en).englishNote.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</small>`;
}
module.exports.englishNote = englishNote;

// Texts translated in the code itself (the French of the FiveM pages, written next to the English): recorded so that
// tools/i18n-missing.js counts them as translated. Written by saveSource() to i18n/data/inline.json.
const INLINE = {};
function inline(lang, key, value) {
  if (Array.isArray(value)) return value.forEach((v, i) => inline(lang, `${key}.${i + 1}`, v));
  (INLINE[lang] = INLINE[lang] || new Set()).add(key);
}
const saveText = saveSource;
module.exports.inline = inline;
module.exports.saveSource = () => {
  const n = saveText();
  const out = Object.fromEntries(Object.entries(INLINE).map(([l, s]) => [l, [...s].sort()]));
  fs.writeFileSync(path.join(DIR, 'inline.json'), JSON.stringify(out, null, 1) + '\n');
  return n;
};
