// HTML pieces of the pages: logos, catalogue cards (vehicles and weapons share one component), weapon components and tints.
const { COMPONENTS, weapons, CLASSES, CLASS_SLUG, FIVEM_VEHICLE, esc, dlcLabel, brandByMake } = require('./data.js');

// Logo width (in % of a 16:9 frame) so that wide text logos and square badges look the same size:
// every logo gets the same visual area, within the frame's limits.
const logoWidth = ratio => {
  if (!ratio) return 50;
  let h = Math.min(Math.sqrt(40 / ratio), 6.3); // frame = 16 x 9 units, target area = 40 units²
  const w = Math.min(ratio * h, 13.6);
  return Math.round(w / 16 * 100);
};
const logoImg = (url, alt, ratio, size) => `<span class="dd-logo dd-logo--${size}"><img src="${url}" alt="${esc(alt)}" style="--logo-w: ${logoWidth(ratio)}%" loading="lazy" decoding="async"></span>`;

// ---------- catalogue cards (vehicles and weapons share one component) ----------
// Card = picture, name (one line, full name in title), subtitle (brand or maker with its mini logo),
// then a compact list of fields in an inset panel. Model and hash values get a copy button.
const joaat = key => { let h = 0; for (const ch of key.toLowerCase()) { h = (h + ch.charCodeAt(0)) >>> 0; h = (h + (h << 10)) >>> 0; h = (h ^ (h >>> 6)) >>> 0; } h = (h + (h << 3)) >>> 0; h = (h ^ (h >>> 11)) >>> 0; return (h + (h << 15)) >>> 0; };
const COPY_ICON = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg>';
const copyBtn = (value, L) => `<button type="button" class="vcopy" data-copy="${esc(value)}" data-done="${esc(L.copied)}" aria-label="${esc(L.copy)} ${esc(value)}" title="${esc(L.copy)}">${COPY_ICON}</button>`;
// row: plain value wrapped in a span so a long value ends with an ellipsis; codeRow: code value with a copy button.
const row = (label, html, title) => `<div><dt>${label}</dt><dd${title ? ` title="${esc(title)}"` : ''}><span class="vval">${html}</span></dd></div>`;
const codeRow = (label, value, L) => `<div><dt>${label}</dt><dd title="${esc(value)}"><code>${esc(value)}</code>${copyBtn(value, L)}</dd></div>`;
const picture = (src, alt, noImage, fit) => src ? `<span class="vpic${fit ? ' vpic--' + fit : ''}"><img src="${src}" alt="${esc(alt)}" width="160" height="90" loading="lazy" decoding="async"></span>` : `<span class="vpic vnopic">${noImage}</span>`;
const cardName = (name, href) => href ? `<a class="vname" href="${href}" title="${esc(name)}">${esc(name)}</a>` : `<span class="vname" title="${esc(name)}">${esc(name)}</span>`;
// Credit line for the pictures linked from the GTA Wiki when the FiveM documentation has none (vehicles and peds: imageUrl, weapons: imgFile).
const wikiPictures = (list, t) => list.some(x => x.imageUrl || x.imgFile) ? ' ' + t.words.wikiPictures : '';
const subtitle = (label, href, logo) => href ? `<a class="vsub" href="${href}">${logo ? `<img src="${logo}" alt="" loading="lazy" decoding="async">` : ''}<span>${esc(label)}</span></a>` : `<span class="vsub vsub--none">${esc(label)}</span>`;
// Trunk facts (vehicles.json, field trunk): where the trunk is; the tooltip names the sources.
// The engine and person fields stay in vehicles.json for scripts but are not shown.
const trunkPlace = (k, T) => k.location !== 'unknown' ? T.loc[k.location] : k.front === true ? T.frontOnlyKnown : k.rear === false ? T.notRear : T.loc.unknown;
const trunkRows = (k, T) => {
  if (!k || k.location === 'n/a') return '';
  const src = k.src.length ? `${T.source}: ${k.src.map(x => T.src[x]).join(', ')}` : '';
  const place = trunkPlace(k, T);
  const tip = x => src ? `${x} (${src})` : x;
  return row(T.label, esc(place), tip(place));
};
// dirs: { brands: path to the brands folder, catalogue: path to the catalogue folder } from the current page.
const vehicleCard = (v, t, L, dirs, opts = {}) => {
  const b = brandByMake[v.make];
  const sub = b ? subtitle(b.name, `${dirs.brands}${b.slug}.html`, b.logo) : subtitle(t.words.noBrand);
  const cls = `<a href="${dirs.catalogue}${CLASS_SLUG[v.class]}.html">${CLASSES[v.class]}</a>`;
  const edition = v.edition === 'enhanced' ? row(L.trunk.edition, esc(L.trunk.enhanced), L.trunk.enhancedLong) : '';
  return `<div class="vcard"${opts.withId ? ` id="${v.spawn}"` : ''}>${picture(v.image ? FIVEM_VEHICLE(v.spawn) : v.imageUrl, v.name, t.words.noImage)}<div class="vbody">${cardName(v.name, opts.nameHref)}${sub}<dl class="vfields">${codeRow('Model', v.spawn, L)}${codeRow('Hash', String(v.hash), L)}${row('DLC', esc(dlcLabel(v.dlc)), dlcLabel(v.dlc))}${row('Class', cls)}${edition}${trunkRows(v.trunk, L.trunk)}</dl></div></div>`;
};

// ---------- weapon components and tints (FiveM documentation) ----------
const COMP_TYPES = ['clip', 'scope', 'suppressor', 'flashlight', 'grip', 'barrel', 'muzzle', 'finish', 'other'];
const compType = n => /CLIP/.test(n) ? 'clip' : /SCOPE|SIGHT/.test(n) ? 'scope' : /SUPP/.test(n) ? 'suppressor' : /FLSH|FLASHLIGHT/.test(n) ? 'flashlight' : /AFGRIP/.test(n) ? 'grip' : /BARREL/.test(n) ? 'barrel' : /MUZZLE|_COMP(_|$)/.test(n) ? 'muzzle' : /VARMOD|CAMO|LUXE|LIVERY/.test(n) ? 'finish' : 'other';
const compAnchor = n => n.toLowerCase();
// component name -> { label, weapons: [hash] }
const compIndex = {};
for (const [hash, d] of Object.entries(COMPONENTS)) for (const c of d.components) {
  const e = compIndex[c.name] || (compIndex[c.name] = { name: c.name, labels: {}, weapons: [] });
  e.labels[c.label] = (e.labels[c.label] || 0) + 1; e.weapons.push(hash);
}
for (const e of Object.values(compIndex)) e.label = Object.entries(e.labels).sort((a, b) => b[1] - a[1])[0][0];
// Indicative colour swatches drawn from the tint names (no official colour values exist in the source).
const TINT_COLORS = [['black', '#1f1f22'], ['gray', '#8a8d93'], ['grey', '#8a8d93'], ['white', '#f3f3f3'], ['beige', '#d9c8a3'], ['green', '#3f7f3b'], ['blue', '#2f62b6'], ['earth', '#7b6446'], ['brown', '#6c4a2c'], ['red', '#c0392b'], ['yellow', '#f1c40f'], ['orange', '#e67e22'], ['pink', '#e85d9a'], ['purple', '#7d4bb3'], ['cyan', '#1fb5c8'], ['gold', '#d4af37'], ['platinum', '#dcdcd8'], ['lilac', '#b9a3d8'], ['lime', '#9bd13a'], ['aqua', '#5fd3d0'], ['army', '#4b5320'], ['lspd', '#1f3a6b'], ['two-tone', '#1f1f22,#8a8d93']];
const swatch = name => {
  const low = name.toLowerCase();
  const cols = TINT_COLORS.filter(([k]) => low.includes(k)).flatMap(([, c]) => c.split(','));
  if (!cols.length) return '';
  const bg = cols.length === 1 ? cols[0] : `linear-gradient(135deg, ${cols[0]} 50%, ${cols[1]} 50%)`;
  return `<span class="tint-swatch" style="background: ${bg}" aria-hidden="true"></span>`;
};

module.exports = { wikiPictures, trunkPlace, logoWidth, logoImg, joaat, COPY_ICON, copyBtn, row, codeRow, picture, cardName, subtitle, vehicleCard, COMP_TYPES, compType, compAnchor, compIndex, TINT_COLORS, swatch };
