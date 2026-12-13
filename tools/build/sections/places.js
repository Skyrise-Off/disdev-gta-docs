// Places: section page, map zones and interiors (game data dumps).
const { zones, interiors, esc } = require('../lib/data.js');
const { page, link } = require('../lib/writer.js');

module.exports = function buildPlaces(lang, s) {
  const { S, T } = s;
  const P = S.places, X = S.titles;
  page(lang, 'gta-v/places/index.md', { title: X.places, parent: T.gtav, nav_order: 2, has_children: true, has_toc: false, cards: [
    { title: X.zones, url: link(lang, '/gta-v/places/zones.html'), image: '/assets/images/cards/places.webp', text: P.zonesText(zones.length) },
    { title: X.interiors, url: link(lang, '/gta-v/places/interiors.html'), image: '/assets/images/cards/places.webp', text: P.interiorsText(interiors.length) },
  ] }, `
# ${X.places}

${P.intro}

{% include cards.html items=page.cards %}
`);
  const byName = (a, b) => a.name.localeCompare(b.name);
  page(lang, 'gta-v/places/zones.md', { title: X.zones, parent: X.places, grand_parent: T.gtav, nav_order: 1 }, `
# ${X.zones}

${P.zonesIntro(zones.length)}

| ${P.zonesCols.join(' | ')} |
|---|---|---|---|
${[...zones].sort(byName).map(z => `| \`${z.name.toUpperCase()}\` | ${esc(z.label)} | \`${z.center.join(', ')}\` | ${z.boxes} |`).join('\n')}

${P.sources}
`);
  page(lang, 'gta-v/places/interiors.md', { title: X.interiors, parent: X.places, grand_parent: T.gtav, nav_order: 2 }, `
# ${X.interiors}

${P.interiorsIntro(interiors.length)}

| ${P.interiorsCols.join(' | ')} |
|---|---|---|---|
${interiors.map(i => `| \`${i.name}\` | \`${i.dlc}\` | ${i.positions.length ? `\`${i.positions[0].join(', ')}\`` : '—'} | ${i.positions.length} |`).join('\n')}

${P.sources}
`);
};
