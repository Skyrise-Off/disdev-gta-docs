// Writing files: generated pages (front matter + body), per-language search data and UI texts.
const fs = require('fs'), path = require('path');
const { ROOT, DATE, LANGS } = require('./data.js');
const { ICONS, iconForUrl } = require('./icons.js');
const { placeholderUrl } = require('./html.js');
const SITE = require('../i18n/site.js');

// Description of a page for search engines and link previews (jekyll-seo-tag: description, og:description, twitter:description):
// the first sentence-like paragraph of its body, in the page's language; the site description of the language otherwise.
function describe(lang, body) {
  const text = body.replace(/```[\s\S]*?```/g, '').replace(/\{%[\s\S]*?%\}|\{\{[\s\S]*?\}\}/g, '').replace(/<(div|details|dl|table)[\s\S]*?<\/\1>/g, '')
    .split(/\n\s*\n/).map(p => p.trim()).find(p => p && !/^(#|\||<|-\s|\d+\.\s|\{:|!)/.test(p) && /[a-zA-ZÀ-ÿ]{3,}.*[.!?:)]$/.test(p.replace(/\s+/g, ' ')) && p.length > 40);
  if (!text) return SITE[lang].description;
  const plain = text.replace(/<[^>]+>/g, '').replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/`([^`]*)`/g, '$1').replace(/\*\*|__/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
  if (plain.length <= 160) return plain;
  return plain.slice(0, 157).replace(/\s+\S*$/, '') + '…';
}

// ---------- writing ----------
let written = 0;
const pending = []; // pages are written by flushPages(), once every page is known (nav_url needs the whole tree)
const pageCount = () => written;
// The first language is written at the root; the others in languages/<code>/ with a permalink
// so that their public URL stays /<code>/<same path>.
const pageUrl = rel => '/' + rel.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '.html');
function page(lang, rel, front, body) {
  const file = path.join(ROOT, lang === LANGS[0] ? '' : path.join('languages', lang), rel);
  if (lang !== LANGS[0] && !front.permalink) front = { ...front, permalink: '/' + lang + pageUrl(rel) };
  if (fs.existsSync(file) && !/^generated: true$/m.test(fs.readFileSync(file, 'utf8').split('\n---')[0])) return; // hand-written page
  if (ICONS[rel] && !front.icon) front = { ...front, icon: ICONS[rel] };
  if (!front.description) front = { ...front, description: describe(lang, body) };
  if (front.cards) front = { ...front, cards: front.cards.map(c => c.icon || !iconForUrl(c.url) ? c : { ...c, icon: iconForUrl(c.url) }) };
  // A card without a picture shows a placeholder icon (no-image by default): check the kind exists.
  if (front.cards) for (const c of front.cards) if (!c.image) placeholderUrl(c.placeholder || 'no-image');
  const fm = Object.entries({ ...front, lang, generated: true }).filter(([, v]) => v !== undefined).map(([k, v]) => {
    if (k === 'cards') return 'cards:\n' + v.map(c => Object.entries(c).filter(([, x]) => x !== '' && x != null).map(([ck, cv], i) => (i ? '    ' : '  - ') + ck + ': ' + JSON.stringify(cv)).join('\n')).join('\n');
    return `${k}: ${typeof v === 'string' ? JSON.stringify(v) : v}`;
  }).join('\n');
  // Phones: theme switch and language menu at the top of the page, as in DisDev Item Images (the header tools are hidden there).
  const tools = '<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>';
  pending.push({ file, lang, front, fm, tools, body });
}
// Pages left out of the menu (nav_exclude) would collapse the sidebar: each one gets nav_url = the URL of its nearest
// ancestor that is listed in the menu (found through parent / grand_parent titles), which the sidebar then expands and highlights.
function flushPages() {
  const byLang = {};
  for (const r of pending) (byLang[r.lang] || (byLang[r.lang] = [])).push(r);
  const urlOf = (r, rel) => r.front.permalink || pageUrl(rel);
  for (const list of Object.values(byLang)) {
    const relOf = r => path.relative(ROOT, r.file).replace(/\\/g, '/').replace(/^languages\/[\w-]+\//, '');
    for (const r of list) r.rel = relOf(r);
    for (const r of list) {
      if (!r.front.nav_exclude || !r.front.parent) continue;
      let cur = r, hops = 0, found = null;
      while (cur && cur.front.parent && hops++ < 5) {
        const top = f => f.rel.split('/')[0]; // GTA V and GTA VI can share a title ("Jobs"): the parent is in the same section
        const c = list.filter(x => x !== cur && top(x) === top(cur) && x.front.title === cur.front.parent && (x.front.parent || null) === (cur.front.grand_parent || null));
        const listed = c.find(x => !x.front.nav_exclude);
        if (listed) { found = listed; break; }
        cur = c[0];
      }
      if (found) { r.nav = urlOf(found, found.rel); r.navTitle = found.front.title; }
    }
  }
  for (const r of pending) {
    const fm = r.nav ? r.fm + '\nnav_url: ' + JSON.stringify(r.nav) + '\nnav_title: ' + JSON.stringify(r.navTitle) : r.fm;
    fs.mkdirSync(path.dirname(r.file), { recursive: true });
    fs.writeFileSync(r.file, `---\n${fm}\n---\n\n${r.tools}\n\n${r.body.trim()}\n`);
    written++;
  }
  pending.length = 0;
}

const link = (lang, p) => (lang === LANGS[0] ? '' : '/' + lang) + p; // site path for card urls
const sourcesLine = (t, date = DATE) => `${t.words.consulted} ${date}.`;

// ---------- search: one small index per language (Just the Docs builds one index for the whole site) ----------
// tools/build/templates/search-data.json is the theme's v0.12.0 template filtered on page.lang.
function writeSearchData() {
  const tpl = fs.readFileSync(path.join(__dirname, '..', 'templates', 'search-data.json'), 'utf8');
  for (const lang of LANGS) fs.writeFileSync(path.join(ROOT, 'assets', 'js', `search-${lang}.json`), tpl.replace(/__LANG__/g, lang));
}

// Redirect page for a removed page: same address, meta refresh to `to` (a site path), canonical link and a visible link. Never listed in the menu or the search.
function redirectPage(lang, rel, title, to) {
  const file = path.join(ROOT, lang === LANGS[0] ? '' : path.join('languages', lang), rel);
  const permalink = lang === LANGS[0] ? '' : `permalink: ${JSON.stringify('/' + lang + pageUrl(rel))}\n`;
  const dest = '{{ ' + JSON.stringify(to) + ' | relative_url }}';
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `---\nlayout: null\ntitle: ${JSON.stringify(title)}\n${permalink}lang: ${JSON.stringify(lang)}\nnav_exclude: true\nsearch_exclude: true\nsitemap: false\ngenerated: true\n---\n<!doctype html>\n<meta charset="utf-8">\n<title>${title}</title>\n<link rel="canonical" href='${dest}'>\n<meta http-equiv="refresh" content="0; url=${dest}">\n<p><a href='${dest}'>${title}</a></p>\n`);
  written++;
}
module.exports = { written, pageUrl, page, flushPages, redirectPage, link, sourcesLine, writeSearchData, pageCount };
