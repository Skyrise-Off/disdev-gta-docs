// Companies (in-game businesses) and Brands (vehicle makers, weapon makers, product brands): two sections, GTA Wiki facts.
const { companies, productBrands, brands, makers, wikiUrl, esc } = require('../lib/data.js');
const { logoWidth } = require('../lib/html.js');
const { page, link } = require('../lib/writer.js');

// One heading per group, then the names in columns; each name links to its GTA Wiki page.
const groupList = (groups, labels) => groups.filter(g => g.items.length).map(g => `## ${labels[g.id]} (${g.items.length})

<ul class="dd-cols">
${g.items.map(x => `<li><a href="${wikiUrl(x.wiki)}">${esc(x.name)}</a></li>`).join('\n')}
</ul>`).join('\n\n');

module.exports = function buildCompanies(lang, s) {
  const { S, T } = s;
  const C = S.companies, B = S.brands, X = S.titles;
  const total = groups => groups.reduce((n, g) => n + g.items.length, 0);
  page(lang, 'gta-v/companies/index.md', { title: X.companies, parent: T.gtav, nav_order: 5 }, `
# ${X.companies}

${C.intro} ${C.count(total(companies.groups))}

${groupList(companies.groups, C.groups)}

${C.sources}
`);
  const pegassi = brands.find(b => b.slug === 'pegassi');
  page(lang, 'gta-v/brands/index.md', { title: X.brands, parent: T.gtav, nav_order: 5.5, cards: [
    { title: T.brands, url: link(lang, '/gta-v/vehicles/brands/'), image: pegassi.logo, fit: 'logo', logo_w: logoWidth(pegassi.logoRatio), text: B.vehiclesText(brands.length) },
    { title: T.manufacturers, url: link(lang, '/gta-v/weapons/manufacturers/'), image: '/assets/images/cards/weapons.webp', text: B.weaponsText(makers.length) },
  ] }, `
# ${X.brands}

${B.intro}

{% include cards.html items=page.cards %}

## ${B.productHead}

${B.productIntro(total(productBrands.groups))}

${groupList(productBrands.groups, B.groups).replace(/^## /gm, '### ')}

${B.sources}
`);
};
