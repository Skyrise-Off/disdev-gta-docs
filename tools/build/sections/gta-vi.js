// GTA VI section: its own documentation, with no link to the GTA V pages (only the site menu is shared).
// Home page with illustrated cards + overview, locations, characters, gameplay, sources, and the vehicles part:
// gta-vi/vehicles/ (cards) -> catalogue (one page per class, one card per vehicle), brands (one page per brand), classes.
// Bodies are in data/gta-vi/<slug>.<lang>.md (English data/gta-vi/<slug>.en.md until a translation exists, with the English note). Only facts with a public source.
// Vehicle names: data/gta-vi-vehicles.js. Pictures: data/gta-vi-pictures.json and data/gta-vi-media.js, linked from the GTA Wiki,
// never copied. Brands: data/brands.json and data/other-brands.json entries whose wiki "games" field names GTA VI, plus the
// brands found in the vehicle names; a brand reuses the wiki logo URL only, its page is a GTA VI page.
const fs = require('fs');
const path = require('path');
const VI = require('../i18n/gta-vi.js');
const CLASS_NAMES = require('../i18n/gta-vi-classes.js');
const { brands, others, wikiUrl, esc } = require('../lib/data.js');
const { wikiImg } = require('../lib/place-media.js');
const { logoWidth, logoImg, row, vcard, vgrid, factsList, glyphPicture, cardName, subtitle } = require('../lib/html.js');
const { page, link, redirectPage } = require('../lib/writer.js');
const { scope, keyOf, englishNote, readMd } = require('../lib/tr.js');
const ORGS = require('../i18n/orgs.js');
const { buildViGroups } = require('./groups.js');
const { buildViStory, buildViDev, STORY_TITLES, ownArt, placesBlock, playBlock } = require('./gta-vi-story.js');
const { ART, hero } = require('../lib/data.js');

const DIR = path.join(__dirname, '..', 'data');
const VEHICLES = require('../data/gta-vi-vehicles.js');
const PICS = JSON.parse(fs.readFileSync(path.join(DIR, 'gta-vi-pictures.json'), 'utf8'));
const MEDIA = require('../data/gta-vi-media.js');
const OLD_PAGES = ['overview', 'locations', 'characters', 'vehicles', 'gameplay', 'sources']; // order of VI[lang].pages
const PAGES = ['overview', 'locations', 'characters', 'groups', 'missions', 'weapons', 'developers', 'vehicles', 'gameplay', 'sources']; // order of the menu (groups: titles in i18n/orgs.js)
const TITLE = 'GTA VI'; // the name of the game is not translated
// Body of a page in its language (the first line of the file is its title, left out). D counts a file still in English as one missing text.
const read = (f, D) => { const r = readMd(path.join(DIR, 'gta-vi'), f, D.lang); if (r.missing) D.missing++; return r.text.split('\n').slice(1).join('\n').trim(); };
const inGtaVi = games => typeof games === 'string' && /\bGTA VI\b/.test(games);
const plain = name => (typeof name === 'string' ? name : name.en);
const slugify = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const pic = (entry, width = 480) => (entry ? wikiImg(entry[1], width) : undefined);
// Picture span of a card: the wiki picture at the given URL (modifier = extra class, for example ' vpic--cover').
const photo = (url, alt, modifier = '') => `<span class="vpic${modifier}"><img src="${url}" alt="${esc(alt)}" width="160" height="90" loading="lazy" decoding="async"></span>`;

// ---------- vehicles ----------
// Icon of each class (assets/images/icons.svg, Tabler): card title, and the picture of a vehicle the wiki has no picture of.
const CLASS_ICON = { Coupes: 'car', 'Muscle cars': 'car', 'Off-road': 'car-4wd', Pickups: 'car-4wd', Sedans: 'car', 'Sports cars': 'car', Supercars: 'car', SUVs: 'car-suv', Vans: 'truck-delivery', 'Motorcycles and bicycles': 'motorbike', Watercraft: 'sailboat', Aircraft: 'plane', Trucks: 'truck', Utility: 'tool', Emergency: 'ambulance', Military: 'tank', Industrial: 'bulldozer', Transport: 'bus', Trains: 'train', Trailers: 'truck', Miscellaneous: 'steering-wheel' };
const CLASSES = VEHICLES.map(([name]) => ({ name, slug: slugify(name), icon: CLASS_ICON[name] || 'car' }));

// Brands: the site's brand data listed by the wiki for GTA VI, and every brand prefix of a vehicle name.
const BRAND_SRC = brands.map(b => ({ name: b.name, slug: b.slug, wiki: b.wiki, logo: b.logo, logoRatio: b.logoRatio, listed: inGtaVi(b.games) }))
  .concat(others.other.map(o => ({ name: plain(o.name), slug: slugify(plain(o.name)), wiki: o.wiki, listed: inGtaVi(o.games) })))
  .concat(VEHICLES.extraBrands.map(n => ({ name: n, slug: slugify(n), wiki: n.replace(/ /g, '_'), listed: false })));
const brandByName = {};
for (const b of BRAND_SRC) if (!brandByName[b.name]) brandByName[b.name] = b;
const knownNames = Object.keys(brandByName).sort((a, b) => b.length - a.length);

// One record per vehicle of the wiki list. "New in GTA VI" = the wiki's trailing "VI" mark; 'NN = model year.
const CARS = [];
VEHICLES.forEach(([cls, names, suffix], ci) => names.forEach(raw => {
  const name = raw.replace(/\sVI$/, '') + (suffix || '');
  const year = (name.match(/^'(\d\d)\s/) || [])[1];
  const rest = name.replace(/^'\d\d\s/, '');
  const brand = brandByName[knownNames.find(k => rest.startsWith(`${k} `))];
  CARS.push({ name, isNew: /\sVI$/.test(raw), year, brand, cls: CLASSES[ci], id: slugify(name), pic: PICS.vehicles[cls][raw] });
}));
const ALL_BRANDS = Object.values(brandByName).map(b => ({ ...b, cars: CARS.filter(c => c.brand === b) }))
  .filter(b => b.listed || b.cars.length).sort((a, b) => a.name.localeCompare(b.name));
// A brand page needs vehicles to show: brands the wiki lists without any vehicle yet have no page (their old address redirects to the brands index).
const BRANDS = ALL_BRANDS.filter(b => b.cars.length);
const EMPTY_BRANDS = ALL_BRANDS.filter(b => !b.cars.length);
const byName = (a, b) => a.name.replace(/^'\d\d /, '').localeCompare(b.name.replace(/^'\d\d /, '')) || a.name.localeCompare(b.name);
const newCount = list => list.filter(c => c.isNew).length;

// Card of one vehicle (same component as the GTA V catalogue). dirs: path from the current page to the catalogue and brands folders.
const carCard = (c, U, t, dirs) => {
  const media = c.pic ? photo(pic(c.pic, 320), c.name) : glyphPicture(c.cls.icon, t.words.noImage);
  const sub = c.brand ? subtitle(c.brand.name, `${dirs.brands}${c.brand.slug}.html`, c.brand.logo) : subtitle(t.words.noBrand);
  const fields = [
    row(U.cls, `<a href="${dirs.catalogue}${c.cls.slug}.html">${esc(U.className(c.cls))}</a>`),
    c.year ? row(U.year, `'${c.year}`) : '',
    row('GTA Wiki', c.pic && c.pic[0] ? `<a href="${wikiUrl(c.pic[0].replace(/ /g, '_'))}" target="_blank" rel="noopener">${esc(c.pic[0])}</a>` : `<a href="https://gta.fandom.com/wiki/Vehicles_in_GTA_VI" target="_blank" rel="noopener">Vehicles in GTA VI</a>`),
  ].join('');
  return vcard({ id: c.id, media, body: `${cardName(c.name)}${sub}${c.isNew ? `<span class="vnew">${esc(U.isNew)}</span>` : ''}<dl class="vfields">${fields}</dl>` });
};
const grid = (list, U, t, dirs) => vgrid(list.map(c => carCard(c, U, t, dirs)));
// Picture of a class card: its first vehicle with a picture.
const classPic = cls => (CARS.find(c => c.cls === cls && c.pic) || {}).pic;

// ---------- locations and characters: cards with the official picture ----------
const mediaCard = ([name, desc, wiki, file], fit, D) => vcard({ media: photo(wikiImg(file, 480), name, ` vpic--cover${fit ? ' vpic--' + fit : ''}`),
  body: `${cardName(name)}${subtitle('GTA Wiki', wikiUrl(wiki.replace(/ /g, '_')))}<p class="vdesc">${esc(D(`gta-vi-media.${keyOf(name)}.text`, desc, `short description of ${name}`))}</p>` });
const mediaGrid = (list, fit, D) => vgrid(list.map(x => mediaCard(x, fit, D)));

// Official GTA VI logo, linked from the GTA Wiki, never copied.
const LOGO = wikiImg(PICS.pages.logo[1], 480);

module.exports = function buildGtaVi(lang, s) {
  const { t, n } = s;
  const G = VI[lang];
  const U = { ...G.ui, className: cls => CLASS_NAMES[lang][CLASSES.indexOf(cls)] }; // the class names are translated, their addresses stay in English
  const P = PICS.pages;
  const info = slug => slug === 'groups' ? [ORGS[lang].titles.groups, ORGS[lang].vi.card] : STORY_TITLES(lang)[slug] || G.pages[OLD_PAGES.indexOf(slug)]; // [title, card text] of a page
  const title = i => info(PAGES[i])[0];

  // Home of the section: one illustrated card per page.
  const art = { overview: { image: LOGO, fit: 'logo', tone: 'dark', logo_w: logoWidth(807 / 540) }, locations: { image: ART('vi-locations') }, characters: { image: ART('vi-characters') },
    vehicles: { image: ART('vi-vehicles'), badge: n('vehicle', CARS.length) }, gameplay: { image: ART('vi-gameplay') },
    sources: { image: ART('vi-sources') },
    groups: { image: ART('vi-gangs') }, missions: { image: ART('vi-missions') }, weapons: { image: ownArt('vi-weapons'), ...(ownArt('vi-weapons') ? {} : { blank: true }) }, developers: { image: ART('vi-developers') } };
  page(lang, 'gta-vi/index.md', { title: TITLE, nav_order: 4, has_children: true, has_toc: false,
    cards: PAGES.map((slug, i) => ({ title: title(i), url: link(lang, slug === 'vehicles' ? '/gta-vi/vehicles/' : `/gta-vi/${slug}.html`), text: info(slug)[1], ...art[slug] })) }, `
# ${TITLE}

${hero('gta-vi', LOGO)}

${U.intro}

{% include cards.html items=page.cards %}

${t.home.images}

<small>${esc(U.credit)}</small>
`);

  // Overview, locations, characters, gameplay, sources.
  PAGES.forEach((slug, i) => {
    if (slug === 'vehicles') return;
    if (slug === 'groups') return buildViGroups(lang, s, TITLE);
    if (slug === 'missions') return buildViStory(lang, s, TITLE);
    if (slug === 'developers') return buildViDev(lang, s, TITLE);
    if (slug === 'weapons') return;
    const D = scope(lang);
    const body = read(slug, D).replace('<!--REGIONS-->', () => mediaGrid(MEDIA.regions, '', D))
      .replace('<!--PROTAGONISTS-->', () => mediaGrid(MEDIA.protagonists, 'portrait', D)).replace('<!--SUPPORTING-->', () => mediaGrid(MEDIA.supporting, 'portrait', D));
    const extra = slug === 'locations' ? placesBlock(D) : slug === 'gameplay' ? playBlock(D) : '';
    page(lang, `gta-vi/${slug}.md`, { title: title(i), parent: TITLE, nav_order: i + 1 }, `
# ${title(i)}

${body}${extra}${englishNote(lang, D.missing)}
`);
  });

  // Vehicles: index with three cards.
  const V = info('vehicles')[0];
  const pegassi = BRANDS.find(b => b.slug === 'pegassi');
  const DV = scope(lang);
  const vehiclesBody = read('vehicles', DV).replace('<!--CARDS-->', '{% include cards.html items=page.cards %}');
  page(lang, 'gta-vi/vehicles/index.md', { title: V, parent: TITLE, nav_order: PAGES.indexOf('vehicles') + 1, has_children: true, has_toc: false, cards: [
    { title: U.catalogue, url: link(lang, '/gta-vi/vehicles/catalogue/'), image: pic(P.vehicles), fit: 'contain', text: U.catalogueCard(CARS.length, CLASSES.length) },
    { title: U.brands, url: link(lang, '/gta-vi/vehicles/brands/'), ...(pegassi && pegassi.logo ? { image: pegassi.logo, fit: 'logo', logo_w: logoWidth(pegassi.logoRatio) } : { placeholder: 'brand' }), text: U.brandsCard(BRANDS.length) },
    { title: U.classes, url: link(lang, '/gta-vi/vehicles/classes.html'), image: pic(classPic(CLASSES.find(c => c.name === 'Emergency'))), fit: 'contain', text: U.classesCard(CLASSES.length) },
  ] }, `
# ${V}

${vehiclesBody}${englishNote(lang, DV.missing)}
`);
  redirectPage(lang, 'gta-vi/vehicles.md', V, link(lang, '/gta-vi/vehicles/'));

  // Catalogue: one card per class, then the standout vehicles.
  const standout = VEHICLES.standout.map(name => ({ name, pic: PICS.standout[name] }));
  page(lang, 'gta-vi/vehicles/catalogue/index.md', { title: U.catalogue, parent: V, grand_parent: TITLE, nav_order: 1, has_children: true, has_toc: false,
    cards: CLASSES.map(c => { const list = CARS.filter(x => x.cls === c); const p = classPic(c);
      return { title: U.className(c), url: link(lang, `/gta-vi/vehicles/catalogue/${c.slug}.html`), icon: c.icon, ...(p ? { image: pic(p), fit: 'contain' } : {}), badge: n('vehicle', list.length) }; }) }, `
# ${U.catalogue}

${U.catalogueIntro(CARS.length)}

{% include cards.html items=page.cards %}

## ${U.standout}

${U.standoutIntro}

${vgrid(standout.map(x => vcard({ media: x.pic ? photo(pic(x.pic, 480), x.name, ' vpic--cover') : glyphPicture('car', t.words.noImage),
  body: `${cardName(x.name)}${subtitle('GTA Wiki', 'https://gta.fandom.com/wiki/Vehicles_in_GTA_VI')}` })))}

<small>${esc(U.credit)}</small>
`);
  CLASSES.forEach((c, i) => {
    const list = CARS.filter(x => x.cls === c).sort(byName);
    page(lang, `gta-vi/vehicles/catalogue/${c.slug}.md`, { title: U.className(c), parent: U.catalogue, grand_parent: V, nav_order: i + 1, nav_exclude: true, icon: c.icon }, `
# ${U.className(c)}

${U.classIntro(list.length, newCount(list))} [${U.catalogue}](index.md) · [${U.classes}](../classes.md) · [${U.brands}](../brands/index.md)

${grid(list, U, t, { catalogue: '', brands: '../brands/' })}

<small>${esc(U.credit)}</small>
`);
  });

  // Classes: table with the counts.
  page(lang, 'gta-vi/vehicles/classes.md', { title: U.classes, parent: V, grand_parent: TITLE, nav_order: 3 }, `
# ${U.classes}

${U.classesIntro}

| ${U.classesCols.join(' | ')} |
|---|---|---|
${CLASSES.map(c => { const list = CARS.filter(x => x.cls === c); return `| [${U.className(c)}](catalogue/${c.slug}.md) | ${list.length} | ${newCount(list)} |`; }).join('\n')}

<small>${esc(U.credit)}</small>
`);

  // Brands: cards, then one page per brand with its vehicles.
  page(lang, 'gta-vi/vehicles/brands/index.md', { title: U.brands, parent: V, grand_parent: TITLE, nav_order: 2, has_children: true, has_toc: false,
    cards: BRANDS.map(b => ({ title: b.name, url: link(lang, `/gta-vi/vehicles/brands/${b.slug}.html`), ...(b.logo ? { image: b.logo, fit: 'logo', logo_w: logoWidth(b.logoRatio) } : { placeholder: 'brand' }), badge: b.cars.length ? n('vehicle', b.cars.length) : '' })) }, `
# ${U.brands}

${U.brandsIntro(BRANDS.length)}

{% include cards.html items=page.cards size="small" %}

<small>${esc(U.credit)}</small>
`);
  for (const b of EMPTY_BRANDS) redirectPage(lang, `gta-vi/vehicles/brands/${b.slug}.md`, b.name, link(lang, '/gta-vi/vehicles/brands/'));
  for (const b of BRANDS) {
    const list = b.cars.slice().sort(byName);
    const classes = CLASSES.filter(c => list.some(x => x.cls === c));
    page(lang, `gta-vi/vehicles/brands/${b.slug}.md`, { title: b.name, parent: U.brands, grand_parent: V, nav_exclude: true }, `
# ${b.name}

${b.logo ? logoImg(b.logo, 'Logo ' + b.name, b.logoRatio, 'lg') : ''}

${factsList([
  [U.facts[0], String(list.length)],
  [U.facts[1], classes.map(c => `<a href="../catalogue/${c.slug}.html">${esc(U.className(c))}</a>`).join(', ') || '—'],
  ['GTA Wiki', `<a href="${wikiUrl(b.wiki)}" target="_blank" rel="noopener">${esc(b.wiki.replace(/_/g, ' '))}</a>`],
])}

${U.brandModels(list.length)}

${grid(list, U, t, { catalogue: '../catalogue/', brands: '' })}

<small>${esc(U.credit)}</small>
`);
  }
};
module.exports.homeText = lang => VI[lang].home;
module.exports.TITLE = TITLE;
module.exports.logo = LOGO;
module.exports.CARS = CARS;
