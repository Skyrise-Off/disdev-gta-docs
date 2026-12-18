// What is left to translate, per language: the texts of the facts (tools/build/i18n/data/<lang>/*.json, compared with
// the English source tools/build/i18n/data/en/*.json written by the build) and the long Markdown texts
// (tools/build/data/{gta-vi,guide-ipl,tutorials}/<name>.<lang>.md next to <name>.en.md).
//
// Usage:
//   node tools/i18n-missing.js                 summary: every language, missing keys and words per dataset
//   node tools/i18n-missing.js de              one language, with the list of datasets and Markdown files
//   node tools/i18n-missing.js de --keys       also every missing key (and the keys identical to English, to review)
//   node tools/i18n-missing.js de --scaffold   adds the missing keys, empty, to tools/build/i18n/data/de/<dataset>.json (same files as English):
//                                              a translator fills the empty values. An empty value counts as missing.
//   node tools/i18n-missing.js --json          machine-readable report (used by tools/check-i18n.js)
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const DATA = path.join(root, 'tools', 'build', 'i18n', 'data');
const MD_DIRS = ['gta-vi', 'guide-ipl', 'tutorials'].map(d => path.join(root, 'tools', 'build', 'data', d));
const LANGS = [...fs.readFileSync(path.join(root, '_config.yml'), 'utf8').matchAll(/^\s+- code: ([\w-]+)/gm)].map(m => m[1]);
const words = s => (String(s).replace(/`[^`]*`|<[^>]+>|https?:\/\/\S+/g, ' ').match(/[\p{L}\p{N}'’-]+/gu) || []).length;
const readJson = f => JSON.parse(fs.readFileSync(f, 'utf8'));

// English source: key -> { text, file }
function source() {
  const out = {};
  const dir = path.join(DATA, 'en');
  if (!fs.existsSync(dir)) throw new Error('no tools/build/i18n/data/en: run node tools/build/build.js first');
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort())
    for (const [k, v] of Object.entries(readJson(path.join(dir, f)))) if (!k.startsWith('@')) out[k] = { text: v, file: f };
  return out;
}
function langTable(lang) {
  const out = {};
  const dir = path.join(DATA, lang);
  if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json')))
    for (const [k, v] of Object.entries(readJson(path.join(dir, f)))) if (!k.startsWith('@')) out[k] = v;
  return out;
}
const inlineKeys = () => { const f = path.join(DATA, 'inline.json'); return fs.existsSync(f) ? readJson(f) : {}; };
const mdFiles = () => MD_DIRS.flatMap(d => fs.readdirSync(d).filter(f => f.endsWith('.en.md')).map(f => ({ dir: d, name: f.replace(/\.en\.md$/, '') })));

// Report of one language: { missing: [key], identical: [key], stale: [key], md: [{ file, words }], byDataset: { ds: { total, missing, words } } }
function report(lang, src = source(), inline = inlineKeys()) {
  const tr = langTable(lang), inl = new Set(inline[lang] || []);
  const r = { lang, missing: [], identical: [], stale: [], md: [], byDataset: {} };
  for (const [k, { text }] of Object.entries(src)) {
    const ds = k.split('.')[0];
    const b = r.byDataset[ds] || (r.byDataset[ds] = { total: 0, missing: 0, words: 0 });
    b.total++;
    const v = tr[k];
    if (inl.has(k)) continue;
    if (typeof v !== 'string' || !v.trim()) { r.missing.push(k); b.missing++; b.words += words(text); }
    else if (v === text) r.identical.push(k);
  }
  for (const k of Object.keys(tr)) if (!src[k]) r.stale.push(k);
  for (const { dir, name } of mdFiles()) if (!fs.existsSync(path.join(dir, `${name}.${lang}.md`)))
    r.md.push({ file: path.relative(root, path.join(dir, `${name}.en.md`)).replace(/\\/g, '/'), words: words(fs.readFileSync(path.join(dir, `${name}.en.md`), 'utf8')) });
  return r;
}

// Adds the missing keys, empty, to the language's files (same file names as English); keeps what is there.
function scaffold(lang, src = source()) {
  const dir = path.join(DATA, lang);
  fs.mkdirSync(dir, { recursive: true });
  const byFile = {};
  for (const [k, { file }] of Object.entries(src)) (byFile[file] = byFile[file] || []).push(k);
  const existing = langTable(lang);
  for (const [file, keys] of Object.entries(byFile)) {
    const f = path.join(dir, file);
    const cur = fs.existsSync(f) ? readJson(f) : {};
    const out = {};
    for (const k of keys) out[k] = cur[k] != null ? cur[k] : existing[k] != null ? existing[k] : '';
    for (const [k, v] of Object.entries(cur)) if (!(k in out) && !k.startsWith('@')) out[k] = v; // stale keys stay until removed by hand
    fs.writeFileSync(f, JSON.stringify(out, null, 2) + '\n');
  }
}
module.exports = { report, source, scaffold, LANGS, mdFiles };

if (require.main === module) {
  const args = process.argv.slice(2);
  const one = args.find(a => !a.startsWith('--'));
  const src = source(), inline = inlineKeys();
  const langs = one ? [one] : LANGS.filter(l => l !== 'en');
  if (one && !LANGS.includes(one)) { console.error(`unknown language ${one} (languages: ${LANGS.join(', ')})`); process.exit(2); }
  if (args.includes('--scaffold')) { if (!one) { console.error('--scaffold needs a language'); process.exit(2); } scaffold(one, src); }
  const reports = langs.map(l => report(l, src, inline));
  if (args.includes('--json')) { console.log(JSON.stringify(reports)); process.exit(0); }
  const total = Object.keys(src).length, totalWords = Object.values(src).reduce((n, x) => n + words(x.text), 0);
  console.log(`English source: ${total} keys, ${totalWords} words in tools/build/i18n/data/en; ${mdFiles().length} Markdown files.`);
  for (const r of reports) {
    const w = Object.values(r.byDataset).reduce((n, b) => n + b.words, 0) + r.md.reduce((n, m) => n + m.words, 0);
    console.log(`\n${r.lang}: ${r.missing.length} keys missing, ${r.md.length} Markdown files missing (${w} words), ${r.identical.length} identical to English (to review), ${r.stale.length} stale`);
    if (!one) continue;
    for (const [ds, b] of Object.entries(r.byDataset)) if (b.missing) console.log(`  ${ds}: ${b.missing}/${b.total} keys, ${b.words} words`);
    for (const m of r.md) console.log(`  ${m.file} -> ${m.file.replace(/\.en\.md$/, `.${r.lang}.md`)} (${m.words} words)`);
    if (args.includes('--keys')) {
      for (const k of r.missing) console.log(`  missing   ${k}`);
      for (const k of r.identical) console.log(`  identical ${k}`);
    }
    for (const k of r.stale) console.log(`  stale     ${k} (no longer in English: remove it)`);
  }
}
