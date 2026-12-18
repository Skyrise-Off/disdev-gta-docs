// Visible texts of a generated page (Markdown + HTML + front matter), as short segments a reader sees:
// front matter title/text/badge, headings, paragraphs, list items, table cells, card fields, and the
// title, aria-label, alt and placeholder attributes. Code (``` blocks, `inline`, <code>) and Liquid tags are left out.
// Used by tools/check-i18n.js to find English left on a translated page.
const ENTITIES = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ', '&rsquo;': '’' };
const decode = s => s.replace(/&(amp|lt|gt|quot|#39|nbsp|rsquo);/g, m => ENTITIES[m]);
// A segment has words when, once links, code and URLs are removed, three letters follow each other.
const hasWords = s => /[A-Za-zÀ-ÿ]{3,}/.test(s.replace(/<[^>]+>|`[^`]*`|\[[^\]]*\]\([^)]*\)|https?:\/\/\S+/g, ''));

function splitFront(source) {
  const m = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  return m ? { front: m[1], body: source.slice(m[0].length) } : { front: '', body: source };
}

// Markdown/HTML text -> segments (array of strings).
function textSegments(text) {
  const out = [];
  let s = text
    .replace(/```[\s\S]*?```/g, '\n')
    .replace(/<!--[\s\S]*?-->/g, '\n')
    .replace(/\{%[\s\S]*?%\}|\{\{[\s\S]*?\}\}/g, '\n')
    .replace(/<svg[\s\S]*?<\/svg>/g, '')
    .replace(/<code>[\s\S]*?<\/code>/g, ' ')
    .replace(/``[^`]+``|`[^`\n]+`/g, ' ');
  // attributes a reader (or a screen reader) gets
  for (const m of s.matchAll(/\s(?:title|aria-label|alt|placeholder|data-done)="([^"]*)"/g)) out.push(m[1]);
  s = s.replace(/<(?:br|hr)\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '\n');
  s = s.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/<?https?:\/\/[^\s)>|]+>?/g, ' ')
    .replace(/\{:[^}]*\}/g, '');
  for (let line of s.split(/\n/)) {
    line = line.replace(/^\s*(#{1,6}\s|>\s?|[-*+]\s|\d+\.\s)+/, '');
    for (let cell of (/^\s*\|/.test(line) ? line.split('|') : [line])) { // table rows only: "Xbox Series X|S" is one text
      cell = cell.replace(/\*\*|__|(^|\s)[*_]|[*_](\s|$)/g, '$1$2').trim();
      if (/^:?-{3,}:?$/.test(cell)) continue;
      if (cell) out.push(cell);
    }
  }
  return out.map(x => decode(x).replace(/\s+/g, ' ').trim()).filter(x => x && hasWords(x));
}

// Segments of a whole page: [{ kind, text }].
function pageSegments(source) {
  const { front, body } = splitFront(source);
  const out = [];
  for (const line of front.split('\n')) {
    const k = line.match(/^\s*(?:- )?(title|text|badge): "(.*)"$/);
    if (k) { const v = JSON.parse(`"${k[2]}"`); if (hasWords(v)) out.push({ kind: `front ${k[1]}`, text: v }); }
  }
  for (const text of textSegments(body)) out.push({ kind: 'body', text });
  return out;
}
module.exports = { pageSegments, textSegments, hasWords, splitFront, decode };
