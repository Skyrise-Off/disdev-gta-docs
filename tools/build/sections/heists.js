// Heists section: one card per heist on gta-v/heists/, one page per heist.
// Facts come from tools/build/data/heists.json (GTA Wiki), texts from tools/build/i18n/heists/<lang>.json.
// Heist, mission, place and approach names stay in English in every language.
const fs = require('fs'), path = require('path');
const { esc, CLASS_SLUG, bySpawn } = require('../lib/data.js');
const { row, picture, cardName, vgrid, factsList } = require('../lib/html.js');
const { page, link, sourcesLine } = require('../lib/writer.js');

const heists = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'heists.json'), 'utf8'));
const texts = lang => {
  const file = path.join(__dirname, '..', 'i18n', 'heists', `${lang}.json`);
  const en = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'i18n', 'heists', 'en.json'), 'utf8'));
  if (!fs.existsSync(file)) return en;
  const t = JSON.parse(fs.readFileSync(file, 'utf8'));
  return { ui: { ...en.ui, ...t.ui }, summaries: { ...en.summaries, ...t.summaries } };
};

// Links from a heist page to the vehicle and weapon pages (the heist pages sit in gta-v/heists/).
const vehicleUrl = spawn => `../vehicles/catalogue/${CLASS_SLUG[bySpawn[spawn].class]}.md#${spawn}`;
const weaponUrl = hash => `../weapons/details/${hash.toLowerCase()}.md`;

function buildHeists(lang, s) {
  const { t, T, L } = s;
  const X = texts(lang), U = X.ui;
  const sources = sourcesLine(t);
  const list = (items, fmt) => items.length ? items.map(fmt).join(', ') : U.none;
  const card = x => `<div class="vcard vcard--heist" id="${x.slug}">${picture(x.image, x.name, '', 'cover', 'mission')}<div class="vbody">${cardName(x.name, `${x.slug}.html`)}<span class="vsub vsub--none">${esc(x.game)}</span><dl class="vfields vfields--wide">${[
    row(U.update, esc(x.update), x.update),
    row(U.year, String(x.year)),
    row(U.setups, String(x.setups.length)),
    row(U.players, esc(x.players), x.players),
    row(U.location, esc(x.location), x.location),
    row(U.approaches, esc(x.approaches.join(', ') || U.none), x.approaches.join(', ')),
  ].join('')}</dl></div></div>`;
  const grid = items => vgrid(items.map(card));

  // Heists page = two cards (story mode, GTA Online); each sub-category lists its heists as cards.
  const groups = [
    { slug: 'story-mode', title: U.storyHead, list: heists.filter(x => x.game === 'GTA V'), cover: 'blitz-play', source: 'https://gta.fandom.com/wiki/Heists_in_GTA_V' },
    { slug: 'gta-online', title: U.onlineHead, list: heists.filter(x => x.game !== 'GTA V'), cover: 'the-diamond-casino-heist', source: 'https://gta.fandom.com/wiki/Heists_in_GTA_Online' },
  ];
  const groupOf = x => groups.find(g => g.list.includes(x));
  page(lang, 'gta-v/heists/index.md', { title: U.title, parent: T.gtav, nav_order: 6, has_children: true, has_toc: false,
    cards: groups.map(g => ({ title: g.title, url: link(lang, `/gta-v/heists/${g.slug}.html`), image: heists.find(x => x.slug === g.cover).image, fit: 'cover', badge: String(g.list.length) })) }, `
# ${U.title}

${U.intro}

{% include cards.html items=page.cards %}

${U.sources}: ${groups.map(g => `[GTA Wiki, ${decodeURI(g.source.split('/wiki/')[1]).replace(/_/g, ' ')}](${g.source})`).join(', ')}. ${sources}
`);
  groups.forEach((g, i) => page(lang, `gta-v/heists/${g.slug}.md`, { title: g.title, parent: U.title, grand_parent: T.gtav, nav_order: i + 1, has_toc: false }, `
# ${g.title}

${grid(g.list)}

${U.sources}: [GTA Wiki](${g.source}). ${sources}
`));

  heists.forEach((x, i) => {
    const vehicles = [...x.vehicleRefs.map(r => `[${r.name}](${vehicleUrl(r.spawn)})`), ...x.vehicles.filter(n => !x.vehicleRefs.some(r => r.name === n)).map(n => `${n} <span class="muted">(${U.notInCatalogue})</span>`)];
    const weapons = [...x.weaponRefs.map(r => `[${r.name}](${weaponUrl(r.hash)})`), ...x.weapons.filter(n => !x.weaponRefs.some(r => r.name === n)).map(n => `${n} <span class="muted">(${U.notInCatalogue})</span>`)];
    page(lang, `gta-v/heists/${x.slug}.md`, { title: x.name, parent: groupOf(x).title, grand_parent: U.title, nav_order: i + 1, nav_exclude: true }, `
# ${x.name}

${x.image ? `<img class="dd-banner dd-banner--photo" src="${x.image}" alt="${esc(x.name)}" width="1200" height="675" loading="lazy">\n\n<small>${L.image || 'Image'}: [GTA Wiki](https://gta.fandom.com/wiki/File:${encodeURI(x.imageFile.replace(/ /g, '_'))}) (Rockstar Games)</small>` : ''}

${X.summaries[x.slug] || x.summary}

${factsList([
  [U.game, esc(x.game)], [U.update, esc(x.update)], [U.year, String(x.year)], [U.players, esc(x.players)],
  [U.location, esc(x.location)], [U.planner, esc(x.planner || U.none)], [U.approaches, esc(x.approaches.join(', ') || U.none)], [U.crew, esc(x.crew.join(', ') || U.none)],
])}

## ${U.setupList} (${x.setups.length})

${x.setups.map(s => `- ${s}`).join('\n')}

## ${U.vehicles}

${list(vehicles, s => s)}

## ${U.weapons}

${list(weapons, s => s)}

## ${U.sources}

${x.sources.map(s => `- <${s}>`).join('\n')}

${sources}
`);
  });
  return U;
}

module.exports = { buildHeists, heistTexts: texts };
