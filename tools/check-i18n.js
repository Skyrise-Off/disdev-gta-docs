// Checks the translations of the generator (tools/build/i18n) in every language of _config.yml:
// 1. no key missing compared with English (a language may have more keys, for example translated brand descriptions);
// 2. no text identical to the English one (except proper names and codes, see ALLOWED_SAME);
// 3. every generated page has a translated page whose title is not the English one (except proper names, see ALLOWED_SAME_TITLES).
// Long page bodies kept in English with the "English note" are listed, not failed (see BODIES_IN_ENGLISH).
// Usage: node tools/check-i18n.js [--list]   (run by npm run build)
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const I18N = path.join(__dirname, 'build', 'i18n');
const LANGS = [...fs.readFileSync(path.join(root, '_config.yml'), 'utf8').matchAll(/^\s+- code: (\S+)/gm)].map(m => m[1]);
const load = f => require(path.join(I18N, f));

// Every translated table of the generator: name -> { lang: object }.
const tables = {};
for (const lang of LANGS) tables[`${lang}.js`] = { [lang]: load(`${lang}.js`) };
const merged = (name, obj) => { tables[name] = obj; };
for (const f of ['cards', 'sections', 'pages', 'gta-vi', 'fivem', 'fivem-tutorials', 'place-ui', 'place-browse', 'guide-ipl', 'about', 'gta-vi-classes', 'orgs', 'orgs-sub', 'gta-vi-story']) merged(`${f}.js`, load(`${f}.js`));
const groups = load('groups.js');
merged('groups.js (companies)', groups.companies); merged('groups.js (brands)', groups.brands);
merged('heists/*.json', Object.fromEntries(LANGS.map(l => [l, JSON.parse(fs.readFileSync(path.join(I18N, 'heists', `${l}.json`), 'utf8'))])));
delete tables[`${LANGS[0]}.js`]; // folded below
for (const lang of LANGS) delete tables[`${lang}.js`];
merged('<lang>.js', Object.fromEntries(LANGS.map(l => [l, load(`${l}.js`)])));

// Flattens an object into { path: text }. A function is called with sample arguments; what it returns is compared like a text.
const SAMPLES = [[3, 1, 2], [2, 'a', 'b'], ['a', 'b', 'c']];
function flatten(value, prefix, out) {
  if (typeof value === 'string') out[prefix] = value;
  else if (typeof value === 'function') {
    for (const args of SAMPLES) { try { const r = value(...args); if (typeof r === 'string') { out[`${prefix}()`] = r; return out; } if (r && typeof r === 'object') return flatten(r, `${prefix}()`, out); } catch (e) { /* try the next sample */ } }
    out[`${prefix}()`] = undefined;
  } else if (Array.isArray(value)) value.forEach((v, i) => flatten(v, `${prefix}[${i}]`, out));
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) flatten(v, prefix ? `${prefix}.${k}` : k, out);
  return out;
}

// Texts allowed to be identical to the English one. Keep this list short: a text that is not here and is the same as English fails the build.
// 1. Code names and technical terms, never translated (the project rule: classes, models, hashes, DLC, manifest fields, resources).
const CODE_NAMES = ['Model', 'Hash', 'Hash key', 'DLC', 'IPL', 'IPLs', 'NUI', 'OneSync', 'State bags', 'fxmanifest.lua', 'server.cfg', 'sv_enforceGameBuild', 'Asset Escrow',
  'ESX Legacy', 'QBCore', 'Qbox', 'ox_core', 'ox_lib', 'oxmysql', 'es_extended', 'qb-core', 'qbx_core', 'Script', 'Scripts', 'Software', 'Peds', 'Interior (MLO)', 'Interior'];
// 2. Proper names: games, sites, updates and mission strands of GTA.
const PROPER_NAMES = ['DisDev GTA Docs', 'GTA V', 'GTA VI', 'GTA Online', 'FiveM', 'DisDev', 'GTA Wiki', 'Strangers and Freaks', 'Heists', 'Bikers', 'The Chop Shop', 'The Doomsday Heist', 'Logo', 'Discord', 'GitHub', 'Patreon', 'Tebex'];
// 3. International words that are the same word in several languages (the language names the check by hand: a real word of the language).
const INTERNATIONAL = ['Internet', 'Multiplayer', 'Gameplay', 'Frameworks', 'Status', 'Games', 'Games (wiki)', 'Update', 'Crew', 'Edition', 'Version', 'Repository', 'Link', 'Licence', 'Documentation', 'Position',
  'Position (x, y, z)', 'Centre (x, y)', 'Source', 'Sources', 'Notes', 'Events', 'Concepts', 'Zone', 'Zones', 'Home', 'Missions', 'Mission', 'Resources', 'Services', 'Image', 'Name', 'Index', 'Tip', 'Type', 'Types',
  'Job', 'Rank', 'Arguments', 'Aliases', 'Fast food', 'Cafés', 'Restaurants', 'Finance', 'Alcohol', 'Hotels', 'Culture', 'Pharmacies', 'Agriculture', 'Ports', 'Construction', 'Press', 'Classes', 'Shotguns', 'Side',
  '1 model', 'Military', 'Game', 'model', 'trains',
  'Trains', 'Muscle cars', 'Off-road', 'Pickups', 'SUVs', 'Supercars', 'Sedans', 'Vans', 'Transport',
  'Gangs', 'Factions', 'Idea', 'Note', 'Mode', 'Framework', 'Turquoise', 'Label', 'Grades'];
const ALLOWED_SAME = new Set([...CODE_NAMES, ...PROPER_NAMES, ...INTERNATIONAL]);
// Code-like values: weapon hashes, resource names, file names.
const CODE_LIKE = /^(-- [\s\S]*|WEAPON_[A-Z0-9_]+|[a-z0-9_.-]+\.(lua|cfg|json)|[a-z]+_[A-Za-z0-9_]+)$/;
// Pages whose titles and headings are names from the game (brands, heists, missions, companies, vehicle classes, update names): never translated.
const NAME_PAGES = /^(gta-v\/(vehicles\/(brands|catalogue)|brands|heists|missions|companies|weapons\/(manufacturers|details)|places\/(ipls|interiors)|characters)(\/|\.md)|gta-v\/groups\/(?!(?:index|gangs|factions|jobs)\.md$)[a-z0-9-]+\.md$|gta-v\/groups\/jobs\/(?!(?:story-mode|gta-online|roleplay|frameworks)\.md$)[a-z0-9-]+\.md$|gta-vi\/groups\/(?!(?:gangs|factions|jobs)\.md$)[a-z0-9-]+\.md$|gta-vi\/vehicles\/brands\/|gta-v\/weapons\/index\.md)/;
const hasWords = s => /[A-Za-zÀ-ÿ]{3,}/.test(s.replace(/<[^>]+>|`[^`]*`|\[[^\]]*\]\([^)]*\)|https?:\/\/\S+/g, ''));

const errors = [];
for (const [name, byLang] of Object.entries(tables)) {
  const en = flatten(byLang.en, '', {});
  for (const lang of LANGS.filter(l => l !== 'en')) {
    if (!byLang[lang]) { errors.push(`${name}: no ${lang}`); continue; }
    const tr = flatten(byLang[lang], '', {});
    for (const k of Object.keys(en)) if (!(k in tr)) errors.push(`${name} [${lang}] missing key ${k}`);
    for (const k of Object.keys(en)) {
      const e = en[k];
      if (typeof e !== 'string' || tr[k] !== e || !hasWords(e) || ALLOWED_SAME.has(e) || CODE_LIKE.test(e)) continue;
      errors.push(`${name} [${lang}] same as English: ${k} = ${e.slice(0, 60)}`);
    }
  }
}
module.exports = { errors, tables, flatten, ALLOWED_SAME, CODE_LIKE, NAME_PAGES };

// ---------- generated pages: every page has its translation, with translated labels, cards and titles ----------
const BODY_NOTE = lang => `<small>${require(path.join(I18N, 'fivem.js'))[lang].englishNote}</small>`;
const SKIP_DIRS = new Set(['languages', 'tools', 'docs', '.git', '.github', '_data', '_includes', '_sass', 'assets', 'node_modules', '_site']);
const generatedPages = [];
(function walk(dir, rel) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (rel === '' && SKIP_DIRS.has(e.name)) continue;
    if (e.isDirectory()) walk(path.join(dir, e.name), `${rel}${e.name}/`);
    else if (e.name.endsWith('.md') && (rel !== '' || e.name === 'index.md' || e.name === 'about.md')) generatedPages.push(`${rel}${e.name}`);
  }
})(root, '');
// Texts a reader sees on a page: title, card titles, texts and badges, field labels (dt), headings and table headers.
function visibleTexts(source, withBody) {
  const m = source.match(/^---\n([\s\S]*?)\n---\n/), front = m ? m[1] : '', body = m ? source.slice(m[0].length) : source;
  const out = [];
  for (const line of front.split('\n')) { const k = line.match(/^\s*(?:- )?(title|text|badge): "(.*)"$/); if (k) out.push([`front ${k[1]}`, k[2]]); }
  for (const x of body.matchAll(/<dt>([^<]*)<\/dt>/g)) out.push(['field label', x[1]]);
  const prose = body.replace(/```[\s\S]*?```/g, ''); // headings inside code blocks are comments of the code
  if (withBody) for (const x of prose.matchAll(/^#{1,3} (.+)$/gm)) out.push(['heading', x[1]]);
  return out;
}
const bodiesInEnglish = {};
for (const rel of generatedPages) {
  const en = fs.readFileSync(path.join(root, rel), 'utf8');
  if (!/^generated: true$/m.test(en.split('\n---')[0])) continue;
  const enTexts = visibleTexts(en, true);
  for (const lang of LANGS.filter(l => l !== 'en')) {
    const file = path.join(root, 'languages', lang, rel);
    if (!fs.existsSync(file)) { errors.push(`page ${rel}: no ${lang} version`); continue; }
    const tr = fs.readFileSync(file, 'utf8');
    if (!new RegExp(`^lang: "${lang}"$`, 'm').test(tr)) errors.push(`page ${lang}/${rel}: front matter lang is not ${lang}`);
    const english = tr.includes(BODY_NOTE(lang));
    if (english) bodiesInEnglish[lang] = (bodiesInEnglish[lang] || []).concat(rel);
    const seen = new Set(visibleTexts(tr, !english).map(x => x.join('|')));
    for (const [kind, text] of enTexts) {
      if (kind === 'heading' && english) continue; // body kept in English with the note
      if (!hasWords(text) || ALLOWED_SAME.has(text) || CODE_LIKE.test(text) || !seen.has(`${kind}|${text}`)) continue;
      if (NAME_PAGES.test(rel) && kind !== 'field label') continue; // names of the game
      errors.push(`page ${lang}/${rel}: ${kind} not translated: ${text.slice(0, 60)}`);
    }
  }
}

module.exports.bodiesInEnglish = bodiesInEnglish;
if (require.main === module) {
  const counts = Object.entries(bodiesInEnglish).map(([l, p]) => `${l} ${p.length}`).join(', ');
  console.log(`English bodies with the English note (accepted): ${counts}`);
  if (process.argv.includes('--list')) for (const p of bodiesInEnglish[LANGS[1]] || []) console.log(`  ${p}`);
  const shown = [...new Set(errors.map(e => e.replace(/^page [a-z-]+\//, 'page ')))];
  errors.slice(0, 60).forEach(e => console.log(`ERROR: ${e}`));
  console.log(`${errors.length} translation problem(s)`);
  process.exit(errors.length ? 1 : 0);
}
