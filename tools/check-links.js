// Checks the site before a push:
// - every relative Markdown link [x](page.md#anchor) points to an existing page (and anchor),
// - every raw HTML link href="page.html#anchor" points to an existing page (and anchor),
// - every nav parent / grand_parent names an existing page title (Just the Docs).
// Anchors are the explicit id="..." of the target page (catalogue cards use the spawn name).
// - every page has a lang and its counterpart exists at the same path in every other language.
// Usage: node tools/check-links.js
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const pages = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || ['_site', 'tools', 'node_modules', 'docs'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    // Upper-case documents at the root (README, CHANGELOG, CONTRIBUTING…) and docs/ (release notes) are repository files, not site pages.
    if (e.isDirectory()) walk(p); else if (e.name.endsWith('.md') && !(dir === root && /^[A-Z_-]+(\.[a-z-]+)?\.md$/.test(e.name))) pages.push(p);
  }
})(root);

const meta = {}, byUrl = {};
for (const p of pages) {
  const s = fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
  const m = s.match(/^---\n([\s\S]*?)\n---\n/);
  const fm = {};
  if (m) for (const l of m[1].split('\n')) { const k = l.match(/^(\w+):\s*"?(.*?)"?\s*$/); if (k) fm[k[1]] = k[2]; }
  const rel = path.relative(root, p).replace(/\\/g, '/');
  const url = fm.permalink || '/' + rel.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '.html');
  const body = m ? s.slice(m[0].length) : s;
  const ids = new Set([...body.matchAll(/\bid="([^"]+)"/g)].map(x => x[1]));
  meta[p] = { fm, body, rel, url, ids };
  byUrl[url] = meta[p];
}

let errors = 0;
const fail = (rel, msg) => { console.log(`${rel}: ${msg}`); errors++; };
const titles = new Set(Object.values(meta).map(x => x.fm.lang + '|' + x.fm.title));
const checkAnchor = (rel, target, anchor, href) => {
  if (anchor && !target.ids.has(anchor)) fail(rel, `unknown anchor ${href}`);
};
for (const p of pages) {
  const { fm, body, rel, url } = meta[p];
  if (!fm.title) fail(rel, 'no title in front matter');
  for (const k of ['parent', 'grand_parent']) if (fm[k] && !titles.has(fm.lang + '|' + fm[k])) fail(rel, `unknown ${k} "${fm[k]}"`);
  const text = body.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
  for (const [, href] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(https?:|mailto:)/.test(href)) continue;
    const [file, anchor] = href.split('#');
    const target = file ? meta[path.resolve(path.dirname(p), file)] : meta[p];
    if (!target) fail(rel, `broken link ${href}`); else checkAnchor(rel, target, anchor, href);
  }
  for (const [, href] of text.matchAll(/\bhref="([^"]+)"/g)) {
    if (/^(https?:|mailto:)/.test(href)) continue;
    const [file, anchor] = href.split('#');
    const resolved = file ? new URL(file, 'https://site' + url).pathname : url;
    const target = byUrl[resolved];
    if (!target) fail(rel, `broken HTML link ${href}`); else checkAnchor(rel, target, anchor, href);
  }
}
// card urls (front matter cards: and _data/*.yml) must be site pages
const cardSources = pages.map(p => [meta[p].rel, (fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n/) || ['', ''])[1]]);
const dataDir = path.join(root, '_data');
if (fs.existsSync(dataDir)) for (const f of fs.readdirSync(dataDir).filter(f => f.endsWith('.yml'))) cardSources.push(['_data/' + f, fs.readFileSync(path.join(dataDir, f), 'utf8')]);
let cards = 0;
for (const [rel, text] of cardSources)
  for (const [, u] of text.matchAll(/^\s*-?\s*url:\s*"?([^"\s]+)"?/gm)) { cards++; const [p, a] = u.split('#'); if (!byUrl[p]) fail(rel, `card url not found ${u}`); else checkAnchor(rel, byUrl[p], a, u); }
console.log(`${cards} card links checked`);
// every page exists in every language (same path, /<lang>/ prefix for the other languages)
const langs = [...fs.readFileSync(path.join(root, '_config.yml'), 'utf8').matchAll(/^\s+- code: ([\w-]+)/gm)].map(m => m[1]);
const bare = u => { for (const l of langs.slice(1)) if (u === '/' + l + '/' || u.startsWith('/' + l + '/')) return u.slice(l.length + 1); return u; };
for (const x of Object.values(meta)) {
  if (!langs.includes(x.fm.lang)) fail(x.rel, 'missing or unknown lang');
  for (const l of langs) { const u = (l === langs[0] ? '' : '/' + l) + bare(x.url); if (!byUrl[u]) fail(x.rel, `no ${l} version (${u})`); }
}
// The icon sprite must stay well-formed SVG: one broken tag hides every icon after it.
const sprite = fs.readFileSync(path.join(root, 'assets/images/icons.svg'), 'utf8');
const symbols = sprite.match(/<symbol\b[^>]*>/g) || [];
for (const tag of symbols) if (/"[\w-]+=/.test(tag) || !/^<symbol id="[^"]+" /.test(tag)) fail('assets/images/icons.svg', `malformed tag ${tag.slice(0, 40)}`);
if (symbols.length !== (sprite.match(/<\/symbol>/g) || []).length) fail('assets/images/icons.svg', 'unbalanced <symbol> tags');
const spriteIds = new Set(symbols.map(t => (t.match(/id="([^"]+)"/) || [])[1]));
for (const x of Object.values(meta)) { const ic = x.fm.icon; if (ic && !spriteIds.has(ic)) fail(x.rel, `icon "${ic}" missing from the sprite`); }
console.log(`${pages.length} pages, ${errors} problem(s)`);
process.exit(errors ? 1 : 0);
