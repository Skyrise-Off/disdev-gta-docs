// Checks the translations of the site in every language of _config.yml. Run by npm run build and by the Pages workflow (before Jekyll).
// 1. Tables of the generator (tools/build/i18n/*.js): no key missing compared with English, no text identical to the English one
//    (except code names, proper names and the words a language really writes the same: tools/i18n-allow.js, per language).
// 2. Translations of the facts (tools/build/i18n/data/<lang>/*.json): no key unknown to English, only texts, no text identical to the
//    English one unless it is a name.
// 3. Generated pages: every page exists in every language, with its lang; and every text a reader sees (title, headings, paragraphs,
//    table cells, card fields, title= / aria-label= / alt= attributes) is not the English text of the same page, except names
//    (names of the game read from the data, code names, tools/i18n-allow.js per language and per page).
//    A text still waiting for its translation (a key or a Markdown file listed by tools/i18n-missing.js) is accepted for now and
//    counted: this allow list empties itself as translations land, and must end empty.
// Usage: node tools/check-i18n.js [--list] [--lang de] [--strict]   (--strict: texts waiting for a translation fail too)
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const I18N = path.join(__dirname, 'build', 'i18n');
const { pageSegments, textSegments, hasWords } = require('./lib/visible-text.js');
const MISSING = require('./i18n-missing.js');
const ALLOW = require('./i18n-allow.js');
const LANGS = MISSING.LANGS;
const args = process.argv.slice(2);
const onlyLang = args.includes('--lang') ? args[args.indexOf('--lang') + 1] : null;
const CHECK_LANGS = LANGS.filter(l => l !== 'en' && (!onlyLang || l === onlyLang));
const load = f => require(path.join(I18N, f));
const errors = [];

// Without --lang: one process per language, run side by side (the page check reads every page of a language).
if (require.main === module && !onlyLang) {
  const { spawn } = require('child_process');
  const queue = LANGS.filter(l => l !== 'en');
  const results = {};
  const width = Math.max(1, Math.min(queue.length, require('os').cpus().length));
  let running = 0;
  const next = () => {
    if (!queue.length) { if (!running) finish(); return; }
    const lang = queue.shift(); running++;
    const child = spawn(process.execPath, [__filename, ...args, '--lang', lang]);
    let out = '';
    child.stdout.on('data', d => { out += d; });
    child.stderr.on('data', d => { out += d; });
    child.on('close', code => { results[lang] = { code, out }; running--; next(); });
  };
  const finish = () => {
    let failed = 0;
    for (const lang of LANGS.filter(l => l !== 'en')) { const r = results[lang]; process.stdout.write(r.out); if (r.code) failed++; }
    console.log(failed ? `${failed} language(s) with translation problems` : 'Translations: OK in every language');
    process.exit(failed ? 1 : 0);
  };
  for (let i = 0; i < width; i++) next();
  return;
}

// ---------- names that stay as in the game ----------
const CODE_NAMES = ['Model', 'Hash', 'Hash key', 'DLC', 'IPL', 'IPLs', 'NUI', 'OneSync', 'State bags', 'fxmanifest.lua', 'server.cfg', 'sv_enforceGameBuild', 'Asset Escrow',
  'ESX Legacy', 'QBCore', 'Qbox', 'ox_core', 'ox_lib', 'oxmysql', 'es_extended', 'qb-core', 'qbx_core', 'Build', 'Code', 'Event', 'Logo',
  'Component']; // Component: header of the column of COMPONENT_… code names
const PROPER_NAMES = ['DisDev GTA Docs', 'GTA V', 'GTA VI', 'GTA Online', 'FiveM', 'DisDev', 'GTA Wiki', 'Strangers and Freaks', 'Heists', 'Bikers', 'The Chop Shop', 'The Doomsday Heist',
  'Discord', 'GitHub', 'Patreon', 'Tebex', 'Rockstar Games', 'Cfx.re', 'Cfx', 'Take-Two Interactive', 'Just the Docs', 'Tabler', 'Vehicles in GTA VI', 'Cfx.re Native Reference'];
// Code shown as text (a usage line, a domain, a repository and commit): never translated.
const LOOKS_LIKE_CODE = /^(exports[.[]|local |(shared|client|server)_scripts?\b|server_scripts|[\w.-]+\.(com|net|org|re|gg|dev|de|io)(\/\S*)?$|[\w.-]+\/[\w.-]+( @ [0-9a-f]{7,})?$|[\w./-]+\.(png|webp|jpg|lua|json)$|v?\d+\.\d+(\.\d+)?\b)|[{}=]|\w\(\S*\)/;
const BASE_SAME = new Set([...CODE_NAMES, ...PROPER_NAMES, ...(ALLOW.common || [])]);
const CODE_LIKE = /^(-- [\s\S]*|WEAPON_[A-Z0-9_]+|COMPONENT_[A-Z0-9_]+|[a-z0-9_.-]+\.(lua|cfg|json|md|sql|ytd|yft|ydr|ymap|ytyp|rpf|meta|dll|exe|zip|png|jpg|webp)|[A-Za-z0-9]+_[A-Za-z0-9_]+|(L?GPL|AGPL|MIT|MPL|Apache|BSD|CC0|CC BY(-SA)?)[- ][\d.]+.*|[a-z][a-z0-9]*[0-9][a-z0-9]*|[A-Z0-9_]{2,}|[a-z]+|0x[0-9A-Fa-f]+)$/;

// Names read from the data: every string of the fields below, in every data file (vehicles, weapons, brands, places, peds,
// missions, heists, companies…). Files whose texts are translated (jobs, GTA VI groups and activities) are left out: their
// names are not names of the game.
const NAME_KEYS = new Set(['name', 'short', 'label', 'wiki', 'giver', 'location', 'locations', 'characters', 'character', 'games', 'game', 'parody', 'strand', 'contact', 'update',
  'achievement', 'unlockedBy', 'unlocks', 'setups', 'weapons', 'vehicles', 'manufacturer', 'make', 'inspiration', 'tints', 'enemies', 'allies', 'approaches', 'planner', 'players',
  'title', 'group', 'zone', 'display', 'displayName', 'interior', 'model', 'spawn', 'page', 'region', 'place', 'crew', 'contactName', 'wikiWeapons', 'symbol', 'exchange', 'cells', 'heist', 'gold', 'grades']);
const SKIP_DATA = new Set(['jobs.json', 'gta-vi-groups.json', 'gta-vi-dev.json']);
const NAMES = new Set();
const addName = s => { if (typeof s === 'string' && s.length <= 600) { NAMES.add(s.trim()); NAMES.add(trimText(s)); } };
// keys: field names collected; from the files of SKIP_DATA only the labels of their sources (titles of the pages cited)
function collect(v, key, keys) {
  if (typeof v === 'string') { if (keys.has(key)) addName(v); return; }
  if (Array.isArray(v)) return v.forEach(x => collect(x, key, keys));
  if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) collect(x, k, keys);
}
for (const f of fs.readdirSync(path.join(__dirname, 'build', 'data')).filter(f => f.endsWith('.json')))
  collect(JSON.parse(fs.readFileSync(path.join(__dirname, 'build', 'data', f), 'utf8')), '', SKIP_DATA.has(f) ? new Set(['label', 'characters', 'vehicleName', 'place']) : NAME_KEYS);
for (const p of require('./build/data/peds.json')) addName(p.type); // ped types of the game (PED_TYPE), code values
(function all(v) { if (typeof v === 'string') addName(v); else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => { addName(k); all(x); }); })(require('./build/data/gta-vi-pictures.json')); // GTA VI names and wiki page titles
require('./build/lib/data.js').CLASSES.forEach(addName); // vehicle classes: code names of the game
for (const g of JSON.parse(fs.readFileSync(path.join(__dirname, 'build', 'data', 'jobs.json'), 'utf8')).frameworks ? Object.values(require('./build/data/jobs.json').frameworks) : [])
  for (const j of [...g.jobs, ...g.gangs]) { addName(j.label); j.grades.forEach(addName); }
for (const v of Object.values(require('./build/data/dlc-packs.json').packs)) addName(v);
for (const list of Object.values(require('./build/data/gta-vi-media.js'))) for (const x of list) addName(x[0]);
{ const V = require('./build/data/gta-vi-vehicles.js'); V.forEach(([cls, names, suffix]) => names.forEach(n => { addName(n.replace(/\sVI$/, '')); addName(n.replace(/\sVI$/, '') + (suffix || '')); })); (V.standout || []).forEach(addName); (V.extraBrands || []).forEach(addName); }
for (const p of Object.values(require('./build/data/gta-vi-more.json').places)) for (const x of p) addName(x.name);
{ const F = require('./build/data/fivem.js'); for (const k of ['frameworks', 'otherFrameworks', 'libraries', 'resources', 'tools']) for (const x of F[k]) addName(x.name); for (const b of F.builds) { addName(b.name); if (b.aliases) addName(b.aliases); } }

// A text is a name when it is a name of the game or code, or a list of them ("GTA V, GTA Online"), with or without a build suffix.
// Lists are split on their separators, one level after the other; "Name (other name)" is two names.
const SEPARATORS = ['. ', '; ', ', ', ' · ', ': ', ' / ', ' & ', ' and ', ' + '];
function trimText(x) { x = x.trim().replace(/^[\s,;:.·*]+|[\s,;:.·*]+$/g, ''); if (/^\([^()]*\)$/.test(x)) x = x.slice(1, -1); else if (x.startsWith('(') && !x.includes(')')) x = x.slice(1); else if (x.endsWith(')') && !x.includes('(')) x = x.slice(0, -1); return x.trim(); }
const isName = (s, extra, depth = 0) => {
  const raw = s.trim().replace(/^Logo /, ''), x = trimText(raw).replace(/\s*\(build \d+\)$/, '');
  if (!x || !hasWords(x) || NAMES.has(x) || NAMES.has(raw) || BASE_SAME.has(x) || CODE_LIKE.test(x) || LOOKS_LIKE_CODE.test(raw) || (extra && (extra.has(x) || extra.has(raw))) || /^\$[\d,.]+/.test(x)) return true;
  const paren = x.match(/^(.+?)\s*\(([^()]+)\)$/);
  if (paren && isName(paren[1], extra, depth) && isName(paren[2], extra, depth)) return true;
  for (let d = depth; d < SEPARATORS.length; d++) if (x.includes(SEPARATORS[d])) return x.split(SEPARATORS[d]).every(p => isName(p, extra, d + 1));
  return false;
};

// ---------- 1. tables of the generator ----------
const tables = {};
for (const f of ['cards', 'sections', 'pages', 'gta-vi', 'fivem', 'fivem-tutorials', 'place-ui', 'place-browse', 'guide-ipl', 'about', 'gta-vi-classes', 'orgs', 'orgs-sub', 'gta-vi-story', 'site']) tables[`${f}.js`] = load(`${f}.js`);
const groups = load('groups.js');
tables['groups.js (companies)'] = groups.companies; tables['groups.js (brands)'] = groups.brands;
tables['heists/*.json'] = Object.fromEntries(LANGS.map(l => [l, JSON.parse(fs.readFileSync(path.join(I18N, 'heists', `${l}.json`), 'utf8'))]));
tables['<lang>.js'] = Object.fromEntries(LANGS.map(l => [l, load(`${l}.js`)]));

// Flattens an object into { path: text }. A function is called with sample arguments; what it returns is compared like a text.
const SAMPLES = [[3, 1, 2], [2, 'a', 'b'], ['a', 'b', 'c']];
function flatten(value, prefix, out) {
  if (typeof value === 'string') out[prefix] = value;
  else if (typeof value === 'function') {
    for (const sample of SAMPLES) { try { const r = value(...sample); if (typeof r === 'string') { out[`${prefix}()`] = r; return out; } if (r && typeof r === 'object') return flatten(r, `${prefix}()`, out); } catch (e) { /* try the next sample */ } }
    out[`${prefix}()`] = undefined;
  } else if (Array.isArray(value)) value.forEach((v, i) => flatten(v, `${prefix}[${i}]`, out));
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) flatten(v, prefix ? `${prefix}.${k}` : k, out);
  return out;
}
const sameOk = (lang, text) => BASE_SAME.has(text) || CODE_LIKE.test(text) || ((ALLOW.lang || {})[lang] || []).includes(text);
for (const [name, byLang] of Object.entries(tables)) {
  const en = flatten(byLang.en, '', {});
  for (const lang of CHECK_LANGS) {
    if (!byLang[lang]) { errors.push(`${name}: no ${lang}`); continue; }
    const tr = flatten(byLang[lang], '', {});
    for (const k of Object.keys(en)) if (!(k in tr)) errors.push(`${name} [${lang}] missing key ${k}`);
    for (const k of Object.keys(en)) {
      const e = en[k];
      if (typeof e !== 'string' || tr[k] !== e || !hasWords(e) || sameOk(lang, e) || isName(e)) continue;
      errors.push(`${name} [${lang}] same as English: ${k} = ${e.slice(0, 70)}`);
    }
  }
}

// ---------- 2. translations of the facts ----------
const SRC = MISSING.source();
const reports = Object.fromEntries(CHECK_LANGS.map(l => [l, MISSING.report(l, SRC)]));
for (const lang of CHECK_LANGS) {
  const r = reports[lang];
  for (const k of r.stale) errors.push(`i18n/data/${lang}: key ${k} is not in English any more`);
  const dir = path.join(I18N, 'data', lang);
  if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json'))) {
    let data; try { data = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); } catch (e) { errors.push(`i18n/data/${lang}/${f}: not valid JSON (${e.message})`); continue; }
    for (const [k, v] of Object.entries(data)) if (typeof v !== 'string') errors.push(`i18n/data/${lang}/${f}: ${k} is not a text`);
  }
  for (const k of r.identical) if (!isName(SRC[k].text) && !sameOk(lang, SRC[k].text)) errors.push(`i18n/data/${lang}: ${k} is the English text: ${SRC[k].text.slice(0, 70)}`);
}

// ---------- 3. generated pages ----------
const SKIP_DIRS = new Set(['languages', 'tools', 'docs', '.git', '.github', '_data', '_includes', '_sass', '_layouts', 'assets', 'node_modules', '_site', 'vendor']);
const generatedPages = [];
(function walk(dir, rel) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (rel === '' && SKIP_DIRS.has(e.name)) continue;
    if (e.isDirectory()) walk(path.join(dir, e.name), `${rel}${e.name}/`);
    else if (e.name.endsWith('.md') && (rel !== '' || e.name === 'index.md' || e.name === 'about.md')) generatedPages.push(`${rel}${e.name}`);
  }
})(root, '');
// Texts waiting for a translation, per language: their segments (exact) and their whole texts (a card shows the first sentence).
const pending = {};
for (const lang of CHECK_LANGS) {
  const r = reports[lang], seg = new Set(), whole = [];
  // a Markdown text may be shown as HTML (links and code cut it in pieces): its link labels and pieces count too
  const add = text => {
    for (const s of textSegments(text)) seg.add(s);
    for (const m of text.matchAll(/\[([^\]]+)\]\(/g)) seg.add(m[1]);
    for (const piece of text.split(/\[[^\]]*\]\([^)]*\)|`[^`]*`/)) for (const s of textSegments(piece)) seg.add(s);
    whole.push(text.replace(/\s+/g, ' '), text.replace(/`[^`]*`/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_]{1,2}/g, '').replace(/\s+/g, ' '));
  };
  for (const k of r.missing) add(SRC[k].text);
  for (const m of r.md) add(fs.readFileSync(path.join(root, m.file), 'utf8'));
  pending[lang] = { seg, whole: whole.join('\n'), count: 0, pages: new Set() };
}
// "Name: text" (a gold medal and its goal), "a, b" (a list of rewards), or a part of a long text (first sentence of a card).
const isPending = (lang, text, depth = 0) => {
  const p = pending[lang], raw = text.trim(), x = trimText(text);
  if (p.seg.has(raw) || p.seg.has(x)) return true;
  if (x.length >= 20 && p.whole.includes(x.replace(/…$/, ''))) return true;
  const colon = raw.indexOf(': ');
  if (colon > 0 && (isName(raw.slice(0, colon)) || sameOk(lang, raw.slice(0, colon))) && isPending(lang, raw.slice(colon + 2), depth + 1)) return true;
  const paren = raw.match(/^(.+?)\s*\(([^()]+)\)\.?$/);
  if (paren && (isPending(lang, paren[1], depth + 1) || isName(paren[1])) && (isPending(lang, paren[2], depth + 1) || isName(paren[2]))) return true;
  return depth < 3 && /,\s|;\s|\s·\s/.test(raw) && raw.split(/,\s|;\s|\s·\s/).every(y => isPending(lang, y, depth + 1) || isName(y));
};
const pageAllow = rel => { const out = new Set(); for (const [pre, list] of Object.entries(ALLOW.pages || {})) if (rel.startsWith(pre)) list.forEach(x => out.add(x)); return out; };
const counts = {};
for (const rel of generatedPages) {
  const en = fs.readFileSync(path.join(root, rel), 'utf8');
  if (!/^generated: true$/m.test(en.split('\n---')[0])) continue;
  const enSeg = new Set(pageSegments(en).map(x => x.text));
  const pageExtra = pageAllow(rel);
  for (const lang of CHECK_LANGS) {
    const file = path.join(root, 'languages', lang, rel);
    if (!fs.existsSync(file)) { errors.push(`page ${rel}: no ${lang} version`); continue; }
    const tr = fs.readFileSync(file, 'utf8');
    if (!new RegExp(`^lang: "${lang}"$`, 'm').test(tr)) errors.push(`page ${lang}/${rel}: front matter lang is not ${lang}`);
    const seen = new Set(), extra = new Set([...pageExtra, ...((ALLOW.lang || {})[lang] || [])]);
    for (const { kind, text } of pageSegments(tr)) {
      if (!enSeg.has(text) || seen.has(text)) continue;
      seen.add(text);
      if (sameOk(lang, text) || isName(text, extra)) continue;
      if (isPending(lang, text)) { pending[lang].count++; pending[lang].pages.add(rel); continue; }
      counts[lang] = (counts[lang] || 0) + 1;
      errors.push(`page ${lang}/${rel}: ${kind} in English: ${text.slice(0, 90)}`);
    }
  }
}

module.exports = { errors, flatten, isName, NAMES };
if (require.main === module) {
  const strict = args.includes('--strict');
  for (const lang of CHECK_LANGS) {
    const r = reports[lang];
    console.log(`${lang}: waiting for a translation (accepted for now, list: node tools/i18n-missing.js ${lang}): ${r.missing.length} keys, ${r.md.length} Markdown files, seen on ${pending[lang].pages.size} pages`);
    if (strict && (r.missing.length || r.md.length)) errors.push(`${lang}: ${r.missing.length} keys and ${r.md.length} Markdown files still in English`);
  }
  if (args.includes('--list')) for (const p of [...(pending[CHECK_LANGS[0]] || { pages: [] }).pages].sort()) console.log(`    ${p}`);
  const shown = args.includes('--all') ? errors : errors.slice(0, 80);
  shown.forEach(e => console.log(`ERROR: ${e}`));
  console.log(`${CHECK_LANGS.join(', ')}: ${errors.length} translation problem(s)`);
  process.exit(errors.length ? 1 : 0);
}
