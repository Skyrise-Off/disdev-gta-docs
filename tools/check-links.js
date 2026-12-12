// Checks the site before a push:
// - every relative Markdown link [x](page.md#anchor) points to an existing page (and anchor),
// - every raw HTML link href="page.html#anchor" points to an existing page (and anchor),
// - every nav parent / grand_parent names an existing page title (Just the Docs).
// Anchors are the explicit id="..." of the target page (catalogue cards use the spawn name).
// Usage: node tools/check-links.js
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const pages = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || ['_site', 'tools', 'node_modules'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p); else if (e.name.endsWith('.md')) pages.push(p);
  }
})(root);

const meta = {}, byUrl = {};
for (const p of pages) {
  const s = fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
  const m = s.match(/^---\n([\s\S]*?)\n---\n/);
  const fm = {};
  if (m) for (const l of m[1].split('\n')) { const k = l.match(/^(\w+):\s*"?(.*?)"?\s*$/); if (k) fm[k[1]] = k[2]; }
  const rel = path.relative(root, p).replace(/\\/g, '/');
  const url = fm.permalink || '/' + rel.replace(/\.md$/, '.html');
  const body = m ? s.slice(m[0].length) : s;
  const ids = new Set([...body.matchAll(/\bid="([^"]+)"/g)].map(x => x[1]));
  meta[p] = { fm, body, rel, url, ids };
  byUrl[url] = meta[p];
}

let errors = 0;
const fail = (rel, msg) => { console.log(`${rel}: ${msg}`); errors++; };
const titles = new Set(Object.values(meta).map(x => x.fm.title));
const checkAnchor = (rel, target, anchor, href) => {
  if (anchor && !target.ids.has(anchor)) fail(rel, `unknown anchor ${href}`);
};
for (const p of pages) {
  const { fm, body, rel, url } = meta[p];
  if (!fm.title) fail(rel, 'no title in front matter');
  for (const k of ['parent', 'grand_parent']) if (fm[k] && !titles.has(fm[k])) fail(rel, `unknown ${k} "${fm[k]}"`);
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
if (fs.existsSync(dataDir)) for (const f of fs.readdirSync(dataDir)) cardSources.push(['_data/' + f, fs.readFileSync(path.join(dataDir, f), 'utf8')]);
let cards = 0;
for (const [rel, text] of cardSources)
  for (const [, u] of text.matchAll(/^\s*-?\s*url:\s*"?([^"\s]+)"?/gm)) { cards++; const [p, a] = u.split('#'); if (!byUrl[p]) fail(rel, `card url not found ${u}`); else checkAnchor(rel, byUrl[p], a, u); }
console.log(`${cards} card links checked`);
console.log(`${pages.length} pages, ${errors} problem(s)`);
process.exit(errors ? 1 : 0);
