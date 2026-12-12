// Builds the generated pages of the site, in every language of _config.yml.
// Usage: node tools/build/build.js
//
// - Facts live in tools/build/data/*.json (game data, FiveM documentation, GTA Wiki facts).
// - Texts live in tools/build/i18n/<lang>.js. Code names (classes, model names, hashes, DLC,
//   weapon groups, file and anchor names) are never translated.
// - The first language is written at the site root, the others in languages/<lang>/ (public URL /<lang>/, same paths).
// - Only files whose front matter has `generated: true` are overwritten. Hand-written pages are left alone.
const fs = require('fs'), path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const DATA = p => JSON.parse(fs.readFileSync(path.join(__dirname, 'data', p), 'utf8'));
const DATE = '2026-12-12'; // date the sources were consulted
const LANGS = [...fs.readFileSync(path.join(ROOT, '_config.yml'), 'utf8').matchAll(/^\s+- code: ([\w-]+)/gm)].map(m => m[1]);

const vehicles = DATA('vehicles.json');
const CARDS = require('./i18n/cards.js');
const { buildHeists, heistTexts } = require('./heists.js');
const COMPONENTS = DATA('weapon-components.json');
const brands = DATA('brands.json');
const others = DATA('other-brands.json');
const weapons = DATA('weapons.json');
const makers = DATA('weapon-manufacturers.json');

// ---------- game constants (code names, English everywhere) ----------
const CLASSES = ['Compacts', 'Sedans', 'SUVs', 'Coupes', 'Muscle', 'Sports Classics', 'Sports', 'Super', 'Motorcycles', 'Off-road', 'Industrial', 'Utility', 'Vans', 'Cycles', 'Boats', 'Helicopters', 'Planes', 'Service', 'Emergency', 'Military', 'Commercial', 'Trains', 'Open Wheel'];
const CLASS_SLUG = CLASSES.map(c => c.toLowerCase().replace(/ /g, '-'));
const CLASS_PIC = ['issi2', 'schafter2', 'baller', 'zion', 'dominator', 'ztype', 'elegy2', 'adder', 'bati', 'sandking', 'dump', 'tractor2', 'burrito', 'bmx', 'jetmax', 'maverick', 'luxor', 'bus', 'police', 'rhino', 'phantom', 'freight', 'openwheel1'];
const KIND = c => [0, 1, 2, 3, 4, 5, 6, 7, 9, 22].includes(c) ? 'cars' : c === 8 ? 'motorcycles' : c === 13 ? 'bicycles' : c === 14 ? 'boats' : c === 15 ? 'helicopters' : c === 16 ? 'planes' : c === 21 ? 'trains' : 'utility';
const KIND_ORDER = ['cars', 'motorcycles', 'bicycles', 'utility', 'boats', 'helicopters', 'planes', 'trains'];
const WEAPON_CATS = [
  ['melee', ['Melee', 'Unarmed'], 'WEAPON_BAT'],
  ['pistols', ['Pistol', 'Stun gun'], 'WEAPON_PISTOL'],
  ['smgs', ['SMG'], 'WEAPON_SMG'],
  ['assault-rifles', ['Rifle'], 'WEAPON_CARBINERIFLE'],
  ['shotguns', ['Shotgun'], 'WEAPON_PUMPSHOTGUN'],
  ['sniper-rifles', ['Sniper'], 'WEAPON_HEAVYSNIPER'],
  ['machine-guns', ['Machine gun'], 'WEAPON_COMBATMG'],
  ['heavy', ['Heavy'], 'WEAPON_RPG'],
  ['thrown', ['Thrown'], 'WEAPON_GRENADE'],
  ['misc', ['Petrol can', 'Fire extinguisher', 'Hacking device', 'Metal detector'], 'WEAPON_PETROLCAN'],
];
const FIVEM_VEHICLE = s => `https://docs.fivem.net/vehicles/${s}.webp`;
// Official GTA V logo, linked from the GTA Wiki (file page: https://gta.fandom.com/wiki/File:GTAV-Logo.png), never copied.
const GTAV_LOGO = 'https://static.wikia.nocookie.net/gtawiki/images/1/11/GTAV-Logo.png/revision/latest?cb=20130425164709';
const ART = name => `/assets/images/cards/${name}.webp`;
const wikiUrl = t => 'https://gta.fandom.com/wiki/' + encodeURI(t.replace(/ /g, '_'));
const fileUrl = f => wikiUrl('File:' + f);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const dlcLabel = d => !d ? '—' : d === 'core' ? 'Base game' : d;

// Logo width (in % of a 16:9 frame) so that wide text logos and square badges look the same size:
// every logo gets the same visual area, within the frame's limits.
const logoWidth = ratio => {
  if (!ratio) return 50;
  let h = Math.min(Math.sqrt(40 / ratio), 6.3); // frame = 16 x 9 units, target area = 40 units²
  const w = Math.min(ratio * h, 13.6);
  return Math.round(w / 16 * 100);
};
const logoImg = (url, alt, ratio, size) => `<span class="dd-logo dd-logo--${size}"><img src="${url}" alt="${esc(alt)}" style="--logo-w: ${logoWidth(ratio)}%" loading="lazy" decoding="async"></span>`;

// ---------- search: one small index per language (Just the Docs builds one index for the whole site) ----------
// tools/build/templates/search-data.json is the theme's v0.12.0 template filtered on page.lang.
function writeSearchData() {
  const tpl = fs.readFileSync(path.join(__dirname, 'templates', 'search-data.json'), 'utf8');
  for (const lang of LANGS) fs.writeFileSync(path.join(ROOT, 'assets', 'js', `search-${lang}.json`), tpl.replace(/__LANG__/g, lang));
}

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
const subtitle = (label, href, logo) => href ? `<a class="vsub" href="${href}">${logo ? `<img src="${logo}" alt="" loading="lazy" decoding="async">` : ''}<span>${esc(label)}</span></a>` : `<span class="vsub vsub--none">${esc(label)}</span>`;
// dirs: { brands: path to the brands folder, catalogue: path to the catalogue folder } from the current page.
const vehicleCard = (v, t, L, dirs, opts = {}) => {
  const b = brandByMake[v.make];
  const sub = b ? subtitle(b.name, `${dirs.brands}${b.slug}.html`, b.logo) : subtitle(t.words.noBrand);
  const cls = `<a href="${dirs.catalogue}${CLASS_SLUG[v.class]}.html">${CLASSES[v.class]}</a>`;
  return `<div class="vcard"${opts.withId ? ` id="${v.spawn}"` : ''}>${picture(v.image && FIVEM_VEHICLE(v.spawn), v.name, t.words.noImage)}<div class="vbody">${cardName(v.name, opts.nameHref)}${sub}<dl class="vfields">${codeRow('Model', v.spawn, L)}${codeRow('Hash', String(v.hash), L)}${row('DLC', esc(dlcLabel(v.dlc)), dlcLabel(v.dlc))}${row('Class', cls)}</dl></div></div>`;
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

// ---------- indexes ----------
const brandByMake = Object.fromEntries(brands.filter(b => b.make).map(b => [b.make, b]));
const bySpawn = Object.fromEntries(vehicles.map(v => [v.spawn, v]));
const byName = (a, b) => a.name.localeCompare(b.name) || (a.spawn || a.hash).localeCompare(b.spawn || b.hash);
const makerOf = {};
for (const m of makers) for (const t of m.wikiWeapons) makerOf[t.replace(/ \(HD Universe\)$/, '')] = m;
const weaponCat = w => WEAPON_CATS.find(c => c[1].includes(w.group));
for (const w of weapons) if (!weaponCat(w)) throw new Error('no category for weapon group ' + w.group);

// ---------- icons (assets/images/icons.svg: Tabler Icons, MIT) ----------
const CLASS_ICON = ['car', 'car', 'car-suv', 'car', 'car', 'car', 'car', 'car', 'motorbike', 'car-4wd', 'bulldozer', 'tractor', 'truck-delivery', 'bike', 'sailboat', 'helicopter', 'plane', 'bus', 'ambulance', 'tank', 'truck', 'train', 'steering-wheel'];
const WEAPON_ICON = { melee: 'sword', pistols: 'crosshair', smgs: 'bolt', 'assault-rifles': 'target', shotguns: 'circle-dot', 'sniper-rifles': 'focus-2', 'machine-guns': 'dots', heavy: 'rocket', thrown: 'bomb', misc: 'tool' };
const ICONS = {
  'index.md': 'home', 'gta-v/index.md': 'device-gamepad-2', 'gta-v/vehicles/index.md': 'car', 'gta-v/vehicles/catalogue/index.md': 'layout-grid',
  'gta-v/vehicles/brands/index.md': 'tag', 'gta-v/vehicles/brands/table.md': 'list-details', 'gta-v/vehicles/classes.md': 'list-details',
  'gta-v/weapons/index.md': 'crosshair', 'gta-v/weapons/manufacturers/index.md': 'building-factory-2', 'gta-v/weapons/components.md': 'puzzle',
  'gta-v/places/index.md': 'map-pin', 'gta-v/characters/index.md': 'users', 'gta-v/companies-and-brands/index.md': 'building-store',
  'gta-v/heists/index.md': 'moneybag', 'gta-v/missions/index.md': 'flag', 'gta-v/natives-and-data/index.md': 'code',
};
CLASS_SLUG.forEach((c, i) => { ICONS[`gta-v/vehicles/catalogue/${c}.md`] = CLASS_ICON[i]; });
for (const [c, ic] of Object.entries(WEAPON_ICON)) ICONS[`gta-v/weapons/${c}.md`] = ic;
// card url (site path, any language) -> icon of the page it opens
const iconForUrl = u => {
  let p = u.split('#')[0];
  for (const l of LANGS.slice(1)) if (p === '/' + l || p.startsWith('/' + l + '/')) p = p.slice(l.length + 1);
  p = p.replace(/^\//, '');
  return ICONS[p.endsWith('/') || p === '' ? p + 'index.md' : p.replace(/\.html$/, '.md')];
};

// ---------- writing ----------
let written = 0;
// The first language is written at the root; the others in languages/<code>/ with a permalink
// so that their public URL stays /<code>/<same path>.
const pageUrl = rel => '/' + rel.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '.html');
function page(lang, rel, front, body) {
  const file = path.join(ROOT, lang === LANGS[0] ? '' : path.join('languages', lang), rel);
  if (lang !== LANGS[0] && !front.permalink) front = { ...front, permalink: '/' + lang + pageUrl(rel) };
  if (fs.existsSync(file) && !/^generated: true$/m.test(fs.readFileSync(file, 'utf8').split('\n---')[0])) return; // hand-written page
  if (ICONS[rel] && !front.icon) front = { ...front, icon: ICONS[rel] };
  if (front.cards) front = { ...front, cards: front.cards.map(c => c.icon || !iconForUrl(c.url) ? c : { ...c, icon: iconForUrl(c.url) }) };
  const fm = Object.entries({ ...front, lang, generated: true }).filter(([, v]) => v !== undefined).map(([k, v]) => {
    if (k === 'cards') return 'cards:\n' + v.map(c => Object.entries(c).filter(([, x]) => x !== '' && x != null).map(([ck, cv], i) => (i ? '    ' : '  - ') + ck + ': ' + JSON.stringify(cv)).join('\n')).join('\n');
    return `${k}: ${typeof v === 'string' ? JSON.stringify(v) : v}`;
  }).join('\n');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `---\n${fm}\n---\n\n${body.trim()}\n`);
  written++;
}
const link = (lang, p) => (lang === LANGS[0] ? '' : '/' + lang) + p; // site path for card urls
const sourcesLine = t => `${t.words.consulted} ${DATE}.`;

for (const lang of LANGS) {
  const t = require(`./i18n/${lang}.js`);
  const L = CARDS[lang] || CARDS.en;
  const HX = heistTexts(lang).ui; // every language of _config.yml needs its file
  const T = t.titles;
  const n = (k, count) => t.count(count, t.words[k], t.words[k + 's']);
  const kinds = list => KIND_ORDER.filter(k => list.some(v => KIND(v.class) === k));

  // --- home and GTA V
  page(lang, 'index.md', { title: T.home, nav_order: 1, permalink: link(lang, '/'), cards: [{ title: 'GTA V', url: link(lang, '/gta-v/'), image: GTAV_LOGO, fit: 'logo', tone: 'dark', logo_w: logoWidth(674 / 515), text: t.home.gtavText }] }, `
# GTA Docs

${t.home.intro}

{% include cards.html items=page.cards %}

<p class="dd-stats"><a href="https://github.com/Skyrise-Off/gta-docs/stargazers"><img src="https://img.shields.io/github/stars/Skyrise-Off/gta-docs?style=flat-square&color=7C3AED&labelColor=2a2d36" alt="GitHub stars" height="20"></a> <a href="https://github.com/Skyrise-Off/gta-docs/commits/main"><img src="https://img.shields.io/github/last-commit/Skyrise-Off/gta-docs?style=flat-square&color=7C3AED&labelColor=2a2d36" alt="Last update" height="20"></a></p>

${t.home.notice}

${t.home.images}

${t.home.license}

${t.home.contribute}
`);
  const C = t.gtav.cards;
  page(lang, 'gta-v/index.md', { title: T.gtav, nav_order: 2, has_children: true, has_toc: false, cards: [
    { title: T.vehicles, url: link(lang, '/gta-v/vehicles/'), image: ART('vehicles'), text: C.vehicles, badge: n('vehicle', vehicles.length) },
    { title: T.places, url: link(lang, '/gta-v/places/'), image: ART('places'), text: C.places },
    { title: T.weapons, url: link(lang, '/gta-v/weapons/'), image: ART('weapons'), text: C.weapons, badge: n('weapon', weapons.length) },
    { title: T.characters, url: link(lang, '/gta-v/characters/'), image: ART('characters'), text: C.characters },
    { title: T.companies, url: link(lang, '/gta-v/companies-and-brands/'), image: ART('companies'), text: C.companies },
    { title: HX.title, url: link(lang, '/gta-v/heists/'), image: ART('heists'), text: HX.cardText },
    { title: HX.missionsTitle, url: link(lang, '/gta-v/missions/'), image: ART('missions'), text: HX.missionsCard },
    { title: T.natives, url: link(lang, '/gta-v/natives-and-data/'), image: ART('natives'), text: C.natives },
  ] }, `
# ${T.gtav}

<img class="dd-banner" src="{{ '/assets/images/cards/gta-v.webp' | relative_url }}" alt="" width="960" height="540">

${t.gtav.intro}

{% include cards.html items=page.cards %}
`);

  // --- stubs (written once, then hand-edited)
  const stubs = [['places', T.places, 2], ['characters', T.characters, 4], ['companies-and-brands', T.companies, 5], ['missions', HX.missionsTitle, 7]];
  const stubText = { places: t.stubs.places, characters: t.stubs.characters, 'companies-and-brands': t.stubs.companies, missions: HX.missionsText };
  for (const [slug, title, order] of stubs) page(lang, `gta-v/${slug}/index.md`, { title, parent: T.gtav, nav_order: order }, `# ${title}\n\n${stubText[slug]}\n\n${t.stubs.todo}`);
  page(lang, 'gta-v/natives-and-data/index.md', { title: T.natives, parent: T.gtav, nav_order: 8 }, `
# ${T.natives}

${t.stubs.natives}

| ${t.stubs.nativesCols.join(' | ')} |
|---|---|
${t.stubs.nativesRows.map(r => `| ${r.join(' | ')} |`).join('\n')}
`);

  // --- vehicles
  const gtavBrands = brands;
  page(lang, 'gta-v/vehicles/index.md', { title: T.vehicles, parent: T.gtav, nav_order: 1, has_children: true, has_toc: false, cards: [
    { title: T.catalogue, url: link(lang, '/gta-v/vehicles/catalogue/'), image: FIVEM_VEHICLE('zentorno'), fit: 'contain', text: t.vehicles.catalogueText(vehicles.length) },
    { title: T.brands, url: link(lang, '/gta-v/vehicles/brands/'), image: brands.find(b => b.slug === 'pegassi').logo, fit: 'logo', logo_w: logoWidth(brands.find(b => b.slug === 'pegassi').logoRatio), text: t.vehicles.brandsText(gtavBrands.length) },
    { title: T.classes, url: link(lang, '/gta-v/vehicles/classes.html'), image: FIVEM_VEHICLE('police'), fit: 'contain', text: t.vehicles.classesText(CLASSES.length) },
  ] }, `
# ${T.vehicles}

{% include cards.html items=page.cards %}
`);
  page(lang, 'gta-v/vehicles/classes.md', { title: T.classes, parent: T.vehicles, grand_parent: T.gtav, nav_order: 3 }, `
# ${T.classes}

${t.classes.intro}

| ${t.classes.head.join(' | ')} |
|---|---|---|
${CLASSES.map((c, i) => `| ${i} | [${c}](catalogue/${CLASS_SLUG[i]}.md) | ${vehicles.filter(v => v.class === i).length} |`).join('\n')}

${sourcesLine(t)}
`);

  // catalogue: one page per class
  page(lang, 'gta-v/vehicles/catalogue/index.md', { title: T.catalogue, parent: T.vehicles, grand_parent: T.gtav, nav_order: 1, has_children: true, has_toc: false,
    cards: CLASSES.map((c, i) => ({ title: c, url: link(lang, `/gta-v/vehicles/catalogue/${CLASS_SLUG[i]}.html`), image: FIVEM_VEHICLE(CLASS_PIC[i]), fit: 'contain', badge: n('vehicle', vehicles.filter(v => v.class === i).length) })) }, `
# ${T.catalogue}

${t.catalogue.intro(vehicles.length)}

{% include cards.html items=page.cards %}

${t.catalogue.noBrand(vehicles.filter(v => !v.make).length)}

${t.catalogue.sources} ${sourcesLine(t)}
`);
  CLASSES.forEach((c, i) => {
    const list = vehicles.filter(v => v.class === i).sort(byName);
    const cards = list.map(v => vehicleCard(v, t, L, { brands: '../brands/', catalogue: '' }, { withId: true }));
    page(lang, `gta-v/vehicles/catalogue/${CLASS_SLUG[i]}.md`, { title: c, parent: T.catalogue, grand_parent: T.vehicles, nav_order: i + 1, nav_exclude: true }, `
# ${c}

${t.catalogue.classIntro(list.length, i)} ${t.catalogue.backLinks}

<div class="vgrid">
${cards.join('\n')}
</div>

${t.catalogue.sources} ${sourcesLine(t)}
`);
  });

  // brands
  const modelLink = (spawn, label) => { const v = bySpawn[spawn]; return `[${label || v.name}](../catalogue/${CLASS_SLUG[v.class]}.md#${spawn})`; };
  const brandCards = brands.map(b => {
    const list = vehicles.filter(v => v.make === b.make && b.make);
    return { title: b.name, url: link(lang, `/gta-v/vehicles/brands/${b.slug}.html`), ...(b.logo ? { image: b.logo, fit: 'logo', logo_w: logoWidth(b.logoRatio) } : { emoji: b.name[0] }), text: kinds(list).map(k => t.kinds[k]).join(', ') || t.words.noModel, badge: list.length ? n('model', list.length) : '' };
  });
  const B = t.brands;
  const pick = v => typeof v === 'object' ? (v[lang] || (t.otherText || {})[v.en] || v.en) : v;
  page(lang, 'gta-v/vehicles/brands/index.md', { title: T.brands, parent: T.vehicles, grand_parent: T.gtav, nav_order: 2, has_children: true, has_toc: false, cards: brandCards }, `
# ${T.brands}

${B.intro}

## ${B.gtavHead(brands.length)}

{% include cards.html items=page.cards size="small" %}

${B.tableLink}

${B.notes.map(x => '- ' + (typeof x === 'function' ? x(vehicles.filter(v => !v.make).length) : x)).join('\n')}

## ${B.mentionedHead}

${B.mentionedIntro}

| ${B.mentionedCols.join(' | ')} |
|---|---|---|
${others.mentioned.map(o => `| ${o.name} | ${pick(o.note)} | [wiki](${o.wiki}) |`).join('\n')}

## ${B.otherHead}

${B.otherIntro}

| ${B.otherCols.join(' | ')} |
|---|---|---|---|
${others.other.map(o => `| ${pick(o.name)} | ${pick(o.games)} | ${o.inspiration || '—'} | [wiki](${wikiUrl(o.wiki)}) |`).join('\n')}

${B.otherNote}

## ${t.words.sources}

${B.sourcesList.map(x => '- ' + x).join('\n')}

${sourcesLine(t)}
`);
  page(lang, 'gta-v/vehicles/brands/table.md', { title: T.brandsTable, parent: T.brands, grand_parent: T.vehicles, nav_order: 0 }, `
# ${T.brandsTable}

${B.tableIntro(brands.length)} ${sourcesLine(t)}

| ${B.tableCols.join(' | ')} |
|---|---|---|---|---|
${brands.map(b => `| ${b.logo ? logoImg(b.logo, b.name, b.logoRatio, 'sm') : ''} | [${b.name}](${b.slug}.md) | ${b.inspiration || '—'} | ${kinds(vehicles.filter(v => v.make === b.make && b.make)).map(k => t.kinds[k]).join(', ') || '—'} | [wiki](${wikiUrl(b.wiki)}) |`).join('\n')}
`);
  const Br = t.brand;
  for (const b of brands) {
    const list = vehicles.filter(v => v.make === b.make && b.make).sort(byName);
    const notes = [];
    if (b.wikiModels.length) notes.unshift(Br.wikiModels(b.wikiModels.map(m => modelLink(m.spawn, m.label)).join(', '), wikiUrl('Category:Vehicles manufactured by ' + b.wiki)));
    if (b.slug === 'western' || b.slug === 'westerncompany') notes.push(Br.western('[Western Company](westerncompany.md)', '[Western Motorcycle Company](western.md)', ['maverick', 'cargobob', 'annihilator'].map(s => modelLink(s)).join(', ')));
    if (b.slug === 'vomfeuer') notes.push(Br.vomfeuer);
    if (b.slug === 'coil') notes.push(Br.coil);
    if (b.slug === 'pedcycles') notes.push(Br.pedcycles);
    notes.push(sourcesLine(t));
    const models = list.length ? `${Br.modelsIntro(list.length)}

${Br.imagesLine}

<div class="vgrid">
${list.map(v => vehicleCard(v, t, L, { brands: '', catalogue: '../catalogue/' }, { nameHref: `../catalogue/${CLASS_SLUG[v.class]}.html#${v.spawn}` })).join('\n')}
</div>` : '';
    page(lang, `gta-v/vehicles/brands/${b.slug}.md`, { title: b.name, parent: T.brands, grand_parent: T.vehicles, nav_exclude: true }, `
# ${b.name}

${b.logo ? `${logoImg(b.logo, 'Logo ' + b.name, b.logoRatio, 'lg')}

<small>${Br.logoSource}${lang === 'fr' ? ' :' : ':'} [GTA Wiki](${fileUrl(b.logoFile)}) (Rockstar Games)</small>` : ''}

${b.desc[lang] || (t.brandDesc || {})[b.slug] || b.desc.en}

<dl class="dd-facts">
${[
  [Br.info[0], `<a href="${wikiUrl(b.wiki)}">${esc(b.wiki)}</a>`],
  [Br.info[1], esc(b.games || '—')],
  [Br.info[2], esc(b.inspiration || '—')],
  [Br.info[3], b.make ? `<code>${b.make.startsWith('Western') ? 'Western' : b.make}</code>` : Br.noData],
  [Br.info[4], kinds(list).map(k => t.kinds[k]).join(', ') || '—'],
  [Br.info[5], b.logoFile ? `<a href="${fileUrl(b.logoFile)}">${esc(b.logoFile)}</a>` : '—'],
].map(([k, v]) => row(k, v)).join('\n')}
</dl>

## ${Br.modelsHead}

${models}

## ${t.words.notes}

${notes.map(x => '- ' + x).join('\n')}
`);
  }

  // --- weapons
  const W = t.weapons;
  const weaponAnchor = w => w.hash.toLowerCase();
  const makerCards = makers.map(m => {
    const count = weapons.filter(w => makerOf[w.name] === m).length;
    return { title: m.name, url: link(lang, `/gta-v/weapons/manufacturers/${m.slug}.html`), image: m.logo, fit: 'logo', logo_w: logoWidth(m.logoRatio), text: m.desc[lang] || (t.makerDesc || {})[m.slug] || m.desc.en, badge: n('weapon', count) };
  });
  page(lang, 'gta-v/weapons/index.md', { title: T.weapons, parent: T.gtav, nav_order: 3, has_children: true, has_toc: false,
    cards: WEAPON_CATS.map(([slug, groups, pic]) => ({ title: t.weaponCats[slug], url: link(lang, `/gta-v/weapons/${slug}.html`), image: weapons.find(w => w.hash === pic).img, fit: 'contain', text: groups.join(', '), badge: n('weapon', weapons.filter(w => groups.includes(w.group)).length) })) }, `
# ${T.weapons}

${W.intro(weapons.length)}

{% include cards.html items=page.cards %}

## ${W.manufacturersHead}

{% include cards.html items=site.data.weapon_manufacturers_${lang} size="small" %}

${W.directLink}

[${L.allComponents} →](components.md)

${W.sources} ${sourcesLine(t)}
`);
  fs.mkdirSync(path.join(ROOT, '_data'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, '_data', `weapon_manufacturers_${lang}.yml`), '# Generated by tools/build/build.js\n' + makerCards.map(c => Object.entries(c).filter(([, v]) => v !== '' && v != null).map(([k, v], i) => (i ? '  ' : '- ') + k + ': ' + JSON.stringify(v)).join('\n')).join('\n') + '\n');
  WEAPON_CATS.forEach(([slug, groups], i) => {
    const list = weapons.filter(w => groups.includes(w.group)).sort((a, b) => a.name.localeCompare(b.name) || a.hash.localeCompare(b.hash));
    const cards = list.map(w => {
      const m = makerOf[w.name];
      const d = COMPONENTS[w.hash] || { components: [], tints: [] };
      const sub = m ? subtitle(m.name, `manufacturers/${m.slug}.html`, m.logo) : subtitle(t.words.unknownMaker);
      const more = `<a class="vmore" href="details/${weaponAnchor(w)}.html">${L.components} (${d.components.length}) · ${L.tints} (${d.tints.length})</a>`;
      return `<div class="vcard vcard--weapon" id="${weaponAnchor(w)}">${picture(w.img, w.name, t.words.noImage)}<div class="vbody">${cardName(w.name, `details/${weaponAnchor(w)}.html`)}${sub}<dl class="vfields">${codeRow('Hash', w.hash, L)}${codeRow('Model', w.model, L)}${row('DLC', esc(dlcLabel(w.dlc)), dlcLabel(w.dlc))}${row('Group', esc(w.group))}</dl>${more}</div></div>`;
    });
    page(lang, `gta-v/weapons/${slug}.md`, { title: t.weaponCats[slug], parent: T.weapons, grand_parent: T.gtav, nav_order: i + 1 }, `
# ${t.weaponCats[slug]}

${W.catIntro(list.length)} ${W.backLinks}

<div class="vgrid">
${cards.join('\n')}
</div>

${W.sources} ${sourcesLine(t)}
`);
  });
  // one page per weapon: facts, components by type, tints (not in the menu, reached from the cards)
  const weaponByHash = Object.fromEntries(weapons.map(w => [w.hash, w]));
  const compTable = (list, toWeapon, self) => `<div class="table-wrapper"><table class="comp-table">
<thead><tr><th>${L.name}</th><th>Component</th><th>Hash</th><th>${self ? L.alsoUsedBy : L.weapons}</th></tr></thead>
<tbody>
${list.map(c => {
    const e = compIndex[c.name];
    const others = e.weapons.filter(h => h !== self);
    const users = others.length ? others.map(h => `<a href="${toWeapon(h)}">${esc(weaponByHash[h].name)}</a>`).join(', ') : `<span class="muted">${L.onlyThis}</span>`;
    return `<tr id="${compAnchor(c.name)}"><td>${esc(c.label)}</td><td><code>${c.name}</code>${copyBtn(c.name, L)}</td><td><code>${joaat(c.name)}</code>${copyBtn(String(joaat(c.name)), L)}</td><td>${self ? `${users}${others.length ? ` · <a href="${self ? '../components.html' : ''}#${compAnchor(c.name)}">${L.allComponents.toLowerCase()}</a>` : ''}` : users}</td></tr>`;
  }).join('\n')}
</tbody></table></div>`;
  const tintTable = tints => `<div class="table-wrapper"><table class="tint-table">
<thead><tr><th>${L.index}</th><th>${L.name}</th></tr></thead>
<tbody>
${tints.map((x, i) => `<tr><td><code>${i}</code></td><td>${swatch(x)}${esc(x)}</td></tr>`).join('\n')}
</tbody></table></div>`;
  for (const w of weapons) {
    const d = COMPONENTS[w.hash] || { components: [], tints: [] };
    const cat = weaponCat(w)[0], m = makerOf[w.name];
    const groups = COMP_TYPES.map(ty => [ty, d.components.filter(c => compType(c.name) === ty)]).filter(([, l]) => l.length);
    page(lang, `gta-v/weapons/details/${weaponAnchor(w)}.md`, { title: w.name, parent: t.weaponCats[cat], grand_parent: T.weapons, nav_exclude: true, search_exclude: true }, `
# ${w.name}

<div class="weapon-head">
${picture(w.img, w.name, t.words.noImage)}
<dl class="vfields vfields--page">
${codeRow('Hash', w.hash, L)}
${codeRow('Hash key', String(joaat(w.hash)), L)}
${codeRow('Model', w.model, L)}
${row('DLC', esc(dlcLabel(w.dlc)))}
${row('Group', `<a href="../${cat}.html#${weaponAnchor(w)}">${esc(w.group)}</a>`)}
${row(t.words.manufacturer, m ? `<a href="../manufacturers/${m.slug}.html">${esc(m.name)}</a>` : t.words.unknownMaker)}
</dl>
</div>

${L.weaponIntro}

## ${L.components} (${d.components.length})

${groups.length ? groups.map(([ty, l]) => `### ${L.types[ty]}\n\n${compTable(l, h => `${weaponAnchor(weaponByHash[h])}.html`, w.hash)}`).join('\n\n') : L.noComponents}

## ${d.tints.length > 8 ? L.mk2 : L.normal} (${d.tints.length})

${d.tints.length ? tintTable(d.tints) + '\n\n' + L.swatches : L.noTints}

${W.sources} ${sourcesLine(t)}
`);
  }
  const allComps = Object.values(compIndex);
  page(lang, 'gta-v/weapons/components.md', { title: L.allComponents, parent: T.weapons, grand_parent: T.gtav, nav_order: 21, search_exclude: true }, `
# ${L.allComponents}

${L.componentsIntro(allComps.length)}

${COMP_TYPES.map(ty => [ty, allComps.filter(c => compType(c.name) === ty).sort((a, b) => a.label.localeCompare(b.label) || a.name.localeCompare(b.name))]).filter(([, l]) => l.length).map(([ty, l]) => `## ${L.types[ty]} (${l.length})\n\n${compTable(l, h => `details/${weaponAnchor(weaponByHash[h])}.html`, null)}`).join('\n\n')}

${W.sources} ${sourcesLine(t)}
`);
  buildHeists(lang, { page, link, esc, row, picture, cardName, T, L, sourcesLine: sourcesLine(t),
    vehicleUrl: spawn => `../vehicles/catalogue/${CLASS_SLUG[bySpawn[spawn].class]}.md#${spawn}`,
    weaponUrl: hash => `../weapons/details/${hash.toLowerCase()}.md` });
  page(lang, 'gta-v/weapons/manufacturers/index.md', { title: T.manufacturers, parent: T.weapons, grand_parent: T.gtav, nav_order: 20, has_children: true, has_toc: false }, `
# ${T.manufacturers}

${W.manIntro}

{% include cards.html items=site.data.weapon_manufacturers_${lang} %}

${W.manOthers} ${sourcesLine(t)}
`);
  for (const m of makers) {
    const list = weapons.filter(w => makerOf[w.name] === m).sort((a, b) => a.name.localeCompare(b.name));
    const wikiOnly = m.wikiWeapons.map(x => x.replace(/ \(HD Universe\)$/, '')).filter(x => !weapons.some(w => w.name === x));
    const vb = m.vehicleBrand ? brands.find(b => b.slug === m.vehicleBrand) : null;
    page(lang, `gta-v/weapons/manufacturers/${m.slug}.md`, { title: W.manTitle(m.name), parent: T.manufacturers, grand_parent: T.weapons, nav_exclude: true,
      cards: list.map(w => ({ title: w.name, url: link(lang, `/gta-v/weapons/${weaponCat(w)[0]}.html#${weaponAnchor(w)}`), image: w.img, fit: 'contain', text: w.hash })) }, `
# ${m.name}

${logoImg(m.logo, 'Logo ' + m.name, m.logoRatio, 'lg')}

<small>${t.brand.logoSource}${lang === 'fr' ? ' :' : ':'} [GTA Wiki](${wikiUrl(m.wiki)}) (Rockstar Games)</small>

${m.desc[lang] || (t.makerDesc || {})[m.slug] || m.desc.en}${vb ? ` ${W.manSeeVehicle(m.name)}(../../vehicles/brands/${vb.slug}.md).` : ''}

## ${W.manWeaponsHead(list.length)}

{% include cards.html items=page.cards size="small" %}
${wikiOnly.length ? '\n' + W.manWikiOnly(wikiOnly.join(', ')) + '\n' : ''}
${t.words.sources}${lang === 'fr' ? ' :' : ':'} [GTA Wiki, ${m.wiki}](${wikiUrl(m.wiki)}) ; [FiveM, weapons](https://docs.fivem.net/docs/game-references/weapon-models/). ${sourcesLine(t)}
`);
  }

  // UI texts for the includes (search, footer, switcher)
  fs.mkdirSync(path.join(ROOT, '_data', 'i18n'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, '_data', 'i18n', `${lang}.yml`), '# Generated by tools/build/build.js\n' + Object.entries({ ...t.ui, toLight: L.toLight, toDark: L.toDark, top: L.top, lbClose: L.lbClose, lbPrev: L.lbPrev, lbNext: L.lbNext, lbOpen: L.lbOpen, lbImage: L.lbImage }).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join('\n') + '\n');
}
writeSearchData();
console.log(`${written} pages written for ${LANGS.join(', ')}`);
