// Checks the site before a push: every relative .md link points to an existing page,
// and every nav parent / grand_parent names an existing page title (Just the Docs).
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

const meta = {};
for (const p of pages) {
  const s = fs.readFileSync(p, 'utf8');
  const m = s.match(/^---\n([\s\S]*?)\n---\n/);
  const fm = {};
  if (m) for (const l of m[1].split('\n')) { const k = l.match(/^(\w+):\s*"?(.*?)"?\s*$/); if (k) fm[k[1]] = k[2]; }
  const rel = path.relative(root, p).replace(/\\/g, '/');
  fm.url = fm.permalink || '/' + rel.replace(/\.md$/, '.html');
  meta[p] = { fm, body: m ? s.slice(m[0].length) : s, rel };
}

let errors = 0;
const titles = new Set(Object.values(meta).map(x => x.fm.title));
for (const p of pages) {
  const { fm, body, rel } = meta[p];
  if (!fm.title) { console.log(`${rel}: no title in front matter`); errors++; }
  for (const k of ['parent', 'grand_parent']) if (fm[k] && !titles.has(fm[k])) { console.log(`${rel}: unknown ${k} "${fm[k]}"`); errors++; }
  const text = body.replace(/```[\s\S]*?```/g, '');
  for (const [, href] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(https?:|mailto:|#)/.test(href)) continue;
    const target = path.resolve(path.dirname(p), href.split('#')[0]);
    if (!meta[target]) { console.log(`${rel}: broken link ${href}`); errors++; }
  }
}
console.log(`${pages.length} pages, ${errors} problem(s)`);
process.exit(errors ? 1 : 0);
