// Writing files: generated pages (front matter + body), per-language search data and UI texts.
const fs = require('fs'), path = require('path');
const { ROOT, DATE, LANGS } = require('./data.js');
const { ICONS, iconForUrl } = require('./icons.js');
const { placeholderUrl } = require('./html.js');

// ---------- writing ----------
let written = 0;
const pageCount = () => written;
// The first language is written at the root; the others in languages/<code>/ with a permalink
// so that their public URL stays /<code>/<same path>.
const pageUrl = rel => '/' + rel.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '.html');
function page(lang, rel, front, body) {
  const file = path.join(ROOT, lang === LANGS[0] ? '' : path.join('languages', lang), rel);
  if (lang !== LANGS[0] && !front.permalink) front = { ...front, permalink: '/' + lang + pageUrl(rel) };
  if (fs.existsSync(file) && !/^generated: true$/m.test(fs.readFileSync(file, 'utf8').split('\n---')[0])) return; // hand-written page
  if (ICONS[rel] && !front.icon) front = { ...front, icon: ICONS[rel] };
  if (front.cards) front = { ...front, cards: front.cards.map(c => c.icon || !iconForUrl(c.url) ? c : { ...c, icon: iconForUrl(c.url) }) };
  // A card without a picture shows a placeholder icon (no-image by default): check the kind exists.
  if (front.cards) for (const c of front.cards) if (!c.image) placeholderUrl(c.placeholder || 'no-image');
  const fm = Object.entries({ ...front, lang, generated: true }).filter(([, v]) => v !== undefined).map(([k, v]) => {
    if (k === 'cards') return 'cards:\n' + v.map(c => Object.entries(c).filter(([, x]) => x !== '' && x != null).map(([ck, cv], i) => (i ? '    ' : '  - ') + ck + ': ' + JSON.stringify(cv)).join('\n')).join('\n');
    return `${k}: ${typeof v === 'string' ? JSON.stringify(v) : v}`;
  }).join('\n');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  // Phones: theme switch and language menu at the top of the page, as in DisDev Item Images (the header tools are hidden there).
  const tools = '<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>';
  fs.writeFileSync(file, `---\n${fm}\n---\n\n${tools}\n\n${body.trim()}\n`);
  written++;
}
const link = (lang, p) => (lang === LANGS[0] ? '' : '/' + lang) + p; // site path for card urls
const sourcesLine = (t, date = DATE) => `${t.words.consulted} ${date}.`;

// ---------- search: one small index per language (Just the Docs builds one index for the whole site) ----------
// tools/build/templates/search-data.json is the theme's v0.12.0 template filtered on page.lang.
function writeSearchData() {
  const tpl = fs.readFileSync(path.join(__dirname, '..', 'templates', 'search-data.json'), 'utf8');
  for (const lang of LANGS) fs.writeFileSync(path.join(ROOT, 'assets', 'js', `search-${lang}.json`), tpl.replace(/__LANG__/g, lang));
}

module.exports = { written, pageUrl, page, link, sourcesLine, writeSearchData, pageCount };
