// Companies (in-game businesses) and Brands (vehicle makers, weapon makers, product brands).
// Each section: landing page with one card per kind, one page per kind (card grid), detail pages
// (every product brand, and the companies with a stock ticker or a known real-world model).
// Facts: tools/build/data/companies.json and product-brands.json (GTA Wiki infoboxes).
const { companies, productBrands, brands, makers, wikiUrl, fileUrl, esc, DATE_2 } = require('../lib/data.js');
const { logoWidth, logoImg, row, vcard, vgrid, factsList, picture, cardName } = require('../lib/html.js');
const { page, link, sourcesLine } = require('../lib/writer.js');
const { scope, keyOf, englishNote } = require('../lib/tr.js');

const slug = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/&/g, ' and ').replace(/['’.!]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'x';
const wikiLink = w => wikiUrl(w).replace(/\(/g, '%28').replace(/\)/g, '%29');
// Cover logos of the kind cards: a well-known name first, else the first real logo (16:9 pictures are storefront photos).
const COVER = { banks: 'Maze Bank', media: 'Weazel', restaurants: 'Burger Shot', shops: 'Ammu-Nation', transport: 'Post OP', industry: 'RON', services: 'Bugstars', leisure: 'Vanilla Unicorn',
  fashion: 'Perseus', drinks: 'Sprunk', food: 'Ego Chaser', tobacco: 'Redwood', care: 'Facepalm Cosmetics', electronics: 'Fruit', 'vehicle-parts': 'Atomic', equipment: 'Rooster' };
const isPhoto = r => r && Math.abs(r - 1.778) < 0.01;
const cover = g => g.items.find(i => i.name === COVER[g.id] && i.logo) || g.items.find(i => i.logo && !isPhoto(i.logoRatio)) || g.items.find(i => i.logo);
// slugs unique inside each list
const withSlugs = groups => { const seen = {}; for (const g of groups) for (const i of g.items) { let s = slug(i.name); while (seen[s]) s += '-2'; seen[s] = 1; i.slug = s; i.group = g.id; } };
withSlugs(companies.groups); withSlugs(productBrands.groups);
const hasPage = (i, kind) => kind === 'brand' || !!(i.ticker || i.parody);
// same name elsewhere on the site (vehicle brand, weapon maker, company, product brand)

module.exports = function buildCompanies(lang, s) {
  const { S, L, T, t } = s;
  const C = S.companies, B = S.brands, X = S.titles, Z = S.bz;
  const src = sourcesLine(t, DATE_2);
  const dash = '—';
  // Texts of the GTA Wiki infoboxes in the page's language (keys businesses.*, shared by companies and product brands).
  let D = scope(lang);
  const newPage = () => { D = scope(lang); };
  const note = () => englishNote(lang, D.missing);
  const typeOf = i => i.type ? D(`businesses.type.${keyOf(i.type)}`, i.type, 'kind of business, from the GTA Wiki') : '';
  const statusOf = i => i.status ? D(`businesses.status.${keyOf(i.status)}`, i.status[0].toUpperCase() + i.status.slice(1).toLowerCase(), 'status of a business: active, defunct, unknown') : '';
  const foundedOf = i => i.founded && /[A-Za-z]{3}/.test(i.founded) ? D(`businesses.founded.${keyOf(i.founded)}`, i.founded, 'when the business was founded; names stay as in the game') : i.founded;
  const productOf = x => D(`businesses.product.${keyOf(x)}`, x, 'product of a brand; product names stay as in the game');
  const tickerText = i => i.ticker ? `${i.ticker.exchange}: ${i.ticker.symbol}` : dash;
  const gamesText = i => i.games && i.games.length ? i.games.join(', ') : dash;
  // root: path from the current page to gta-v/
  const related = (i, root) => {
    const out = [];
    const vb = brands.find(b => b.name.toLowerCase() === i.name.toLowerCase());
    if (vb) out.push(`<a href="${root}vehicles/brands/${vb.slug}.html">${esc(vb.name)}</a> (${Z.vehicleBrand})`);
    const wm = makers.find(m => m.name.toLowerCase() === i.name.toLowerCase());
    if (wm) out.push(`<a href="${root}weapons/manufacturers/${wm.slug}.html">${esc(wm.name)}</a> (${Z.weaponMaker})`);
    return out;
  };
  const card = (i, kind, base) => {
    const url = hasPage(i, kind) ? `${base}${i.group}/${i.slug}.html` : null;
    const rows = [
      row(Z.type, esc(typeOf(i) || dash), typeOf(i)),
      row(Z.games, esc(gamesText(i)), gamesText(i)),
      row(Z.locations, esc(i.locations && i.locations.length ? i.locations.join('; ') : dash), (i.locations || []).join('; ')),
      i.parody ? row(Z.parody, esc(i.parody), i.parody) : '',
      i.ticker ? row(Z.ticker, `<code>${esc(tickerText(i))}</code>`) : '',
    ];
    return vcard({ id: i.slug, media: picture(i.logo, i.name, Z.noLogo, '', 'company'),
      body: `${cardName(i.name, url)}<span class="vsub vsub--none" title="${esc(typeOf(i))}">${esc(typeOf(i) || dash)}</span><dl class="vfields">${rows.join('')}</dl>` });
  };
  const grid = (items, kind, base) => vgrid(items.map(i => card(i, kind, base)));
  const kindCard = (g, labels, dir, countText) => { const c = cover(g); return { title: labels[g.id], url: link(lang, `/gta-v/${dir}/${g.id}.html`), ...(c ? { image: c.logo, fit: 'logo', logo_w: logoWidth(c.logoRatio) } : { placeholder: 'company' }), text: countText(g.items.length) }; };
  const detail = (i, kind, dir, parent, grand) => {
    newPage();
    const rel = related(i, '../../../');
    const products = i.products && i.products.length ? `## ${Z.products}\n\n${i.products.map(x => `- ${esc(productOf(x))}`).join('\n')}\n` : '';
    page(lang, `gta-v/${dir}/${i.group}/${i.slug}.md`, { title: i.name, parent, grand_parent: grand, nav_exclude: true }, `
# ${esc(i.name)}

${i.logo ? `${logoImg(i.logo, 'Logo ' + i.name, i.logoRatio, 'lg')}

<small>${Z.logoSource}: [GTA Wiki](${fileUrl(i.logoFile)}) (Rockstar Games)</small>` : ''}

${factsList([
  [Z.type, esc(typeOf(i) || dash)],
  [Z.games, esc(gamesText(i))],
  [Z.parody, esc(i.parody || dash)],
  [Z.founded, esc(foundedOf(i) || dash)],
  [Z.ticker, i.ticker ? `<code>${esc(tickerText(i))}</code>` : dash],
  [Z.status, esc(statusOf(i) || dash)],
  [Z.logoFile, i.logoFile ? `<code>${esc(i.logoFile)}</code>` : dash],
])}

## ${Z.locations}

${i.locations && i.locations.length ? i.locations.map(x => `- ${esc(x)}`).join('\n') : Z.noLocations}

${Z.coordsNote}

${products}
${rel.length ? `## ${Z.related}\n\n${rel.map(x => `- ${x}`).join('\n')}\n` : ''}
<small>${t.words.sources}: GTA Wiki ([${esc(i.wiki)}](${wikiLink(i.wiki)})). ${src}</small>${note()}
`);
  };

  // ---------- Companies ----------
  const total = groups => groups.reduce((n, g) => n + g.items.length, 0);
  page(lang, 'gta-v/companies/index.md', { title: X.companies, parent: T.gtav, nav_order: 5, has_children: true, has_toc: false,
    cards: companies.groups.filter(g => g.items.length).map(g => kindCard(g, C.groups, 'companies', Z.companiesCount)) }, `
# ${X.companies}

${Z.companiesIntro} ${C.count(total(companies.groups))}

{% include cards.html items=page.cards %}

${C.sources} ${src}
`);
  companies.groups.filter(g => g.items.length).forEach((g, gi) => {
    newPage();
    const cards = grid(g.items, 'company', '');
    page(lang, `gta-v/companies/${g.id}.md`, { title: C.groups[g.id], parent: X.companies, grand_parent: T.gtav, nav_order: gi + 1, has_toc: false }, `
# ${C.groups[g.id]}

${Z.companiesGroupIntro(g.items.length)}

${cards}

${C.sources} ${src}${note()}
`);
    for (const i of g.items) if (hasPage(i, 'company')) detail(i, 'company', 'companies', C.groups[g.id], X.companies);
  });

  // ---------- Brands ----------
  const pegassi = brands.find(b => b.slug === 'pegassi');
  page(lang, 'gta-v/brands/index.md', { title: X.brands, parent: T.gtav, nav_order: 5.5, has_children: true, has_toc: false, cards: [
    { title: T.brands, url: link(lang, '/gta-v/vehicles/brands/'), image: pegassi.logo, fit: 'logo', logo_w: logoWidth(pegassi.logoRatio), text: B.vehiclesText(brands.length) },
    { title: T.manufacturers, url: link(lang, '/gta-v/weapons/manufacturers/'), image: makers[0].logo, fit: 'logo', logo_w: logoWidth(makers[0].logoRatio), text: B.weaponsText(makers.length) },
    ...productBrands.groups.filter(g => g.items.length).map(g => kindCard(g, B.groups, 'brands', Z.brandsCount)),
  ] }, `
# ${X.brands}

${B.intro}

{% include cards.html items=page.cards %}

${B.productIntro(total(productBrands.groups))} ${Z.brandsLine}

${B.sources} ${src}
`);
  productBrands.groups.filter(g => g.items.length).forEach((g, gi) => {
    newPage();
    const cards = grid(g.items, 'brand', '');
    page(lang, `gta-v/brands/${g.id}.md`, { title: B.groups[g.id], parent: X.brands, grand_parent: T.gtav, nav_order: gi + 3, has_toc: false }, `
# ${B.groups[g.id]}

${Z.brandsGroupIntro(g.items.length)}

${cards}

${B.sources} ${src}${note()}
`);
    for (const i of g.items) detail(i, 'brand', 'brands', B.groups[g.id], X.brands);
  });
};
