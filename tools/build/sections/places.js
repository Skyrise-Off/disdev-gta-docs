// Places: section page, map zones, interiors and IPLs (game data dumps).
// IPLs: one page for the IPLs with a known purpose (by kind), then one page per update that adds IPLs.
const { zones, interiors, ipls, dlcPacks, esc, DATE_2, GTAV_LOGO } = require('../lib/data.js');
const { dlcArt, placeFor, thumb, whereMap, PIN } = require('../lib/place-media.js');
const PLACE_UI = require('../i18n/place-ui.js');
const { copyBtn } = require('../lib/html.js');
const { page, link, sourcesLine } = require('../lib/writer.js');

// pack code -> group of the IPL pages: base game, title updates, one page per update with 5 IPLs or more, the rest together.
const packBase = p => p.replace(/_g9ec$/, '');
const packCount = {};
for (const i of ipls) packCount[packBase(i.dlc)] = (packCount[packBase(i.dlc)] || 0) + 1;
const groupOf = i => { const p = packBase(i.dlc); return p === 'basegame' ? 'base-game' : /^patchday/.test(p) ? 'title-updates' : packCount[p] >= 5 && dlcPacks[p] ? p : 'other-updates'; };
const GROUPS = [...new Set(['base-game', 'title-updates', ...ipls.map(groupOf).filter(g => !['base-game', 'title-updates', 'other-updates'].includes(g)).sort((a, b) => ipls.findIndex(i => groupOf(i) === a) - ipls.findIndex(i => groupOf(i) === b)), 'other-updates'])].filter(g => ipls.some(i => groupOf(i) === g));
const CATEGORIES = [...new Set(ipls.filter(i => i.category).map(i => i.category))].sort();

module.exports = function buildPlaces(lang, s) {
  const { S, T, L, t } = s;
  const P = S.places, X = S.titles, I = S.ipl;
  const U = { ...PLACE_UI[lang], pin: PIN }; // texts of the pictures and the mini map
  const groupTitle = g => g === 'base-game' ? I.baseGame : g === 'title-updates' ? I.titleUpdates : g === 'other-updates' ? I.otherUpdates : dlcPacks[g];
  const pageTitle = g => `${X.ipls}: ${groupTitle(g)}`;
  page(lang, 'gta-v/places/index.md', { title: X.places, parent: T.gtav, nav_order: 2, has_children: true, has_toc: false, cards: [
    { title: X.zones, url: link(lang, '/gta-v/places/zones.html'), image: '/assets/images/cards/places.webp', text: P.zonesText(zones.length) },
    { title: X.interiors, url: link(lang, '/gta-v/places/interiors.html'), image: '/assets/images/cards/places.webp', text: P.interiorsText(interiors.length) },
    { title: X.ipls, url: link(lang, '/gta-v/places/ipls/'), image: '/assets/images/cards/places.webp', text: I.cardText(ipls.length) },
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
  // Interiors: the picture of the place when the interior belongs to a known one, and the mini map of its first position.
  const interiorPic = i => placeFor(null, i.name);
  page(lang, 'gta-v/places/interiors.md', { title: X.interiors, parent: X.places, grand_parent: T.gtav, nav_order: 2 }, `
# ${X.interiors}

${P.interiorsIntro(interiors.length)}

| ${P.interiorsCols.join(' | ')} |
|---|---|---|---|
${interiors.map(i => `| ${thumb(interiorPic(i), false, true)}<code>${i.name}</code> | <code>${i.dlc}</code> | ${i.positions.length ? `<code>${i.positions[0].join(', ')}</code> ${whereMap(i.positions[0], i.name, U)}` : '—'} | ${i.positions.length} |`).join('\n')}

${P.sources} ${U.credit}
`);

  // ---------- IPLs ----------
  const code = v => `<code>${esc(v)}</code>${copyBtn(v, L)}`;
  const place = i => [i.label, i.group].filter(x => x && !/^Auto YMAP Group/.test(x)).map(esc).join(' · ') || '—';
  const tableRow = (i, withKind, pics) => `| ${code(i.name)} | ${thumb(placeFor(i.group), pics)} ${place(i)} |${withKind ? ` ${esc(i.category || '—')} |` : ''} ${code(i.position.join(', '))} ${whereMap(i.position, i.label || i.group || i.name, U)} | ${i.interior ? `<code>${esc(i.interior)}</code>` : '—'} | <code>${esc(i.dlc)}</code> |`;
  const table = (list, withKind) => { const pics = list.some(i => placeFor(i.group)); return `| ${I.cols.name} | ${I.cols.place} |${withKind ? ` ${I.cols.kind} |` : ''} ${I.cols.position} | ${I.cols.interior} | ${I.cols.dlc} |
|---|---|${withKind ? '---|' : ''}---|---|---|
${list.map(i => tableRow(i, withKind, pics)).join('\n')}`; };
  const named = ipls.filter(i => i.category);
  // Card picture of an update: its official artwork from the GTA Wiki; the base game shows the GTA V logo; otherwise the generic picture.
  const groupArt = g => { const a = dlcArt(g); return a ? { image: a.url } : g === 'base-game' ? { image: GTAV_LOGO, fit: 'logo', logo_w: 46 } : { image: '/assets/images/cards/places.webp' }; };
  page(lang, 'gta-v/places/ipls/index.md', { title: X.ipls, parent: X.places, grand_parent: T.gtav, nav_order: 3, has_children: false, has_toc: false, cards: [
    { title: I.namedTitle, url: link(lang, '/gta-v/places/ipls/named.html'), image: '/assets/images/cards/places.webp', badge: String(named.length) },
    ...GROUPS.map(g => ({ title: groupTitle(g), url: link(lang, `/gta-v/places/ipls/${g}.html`), ...groupArt(g), badge: String(ipls.filter(i => groupOf(i) === g).length) })),
  ] }, `
# ${X.ipls}

${I.intro(ipls.length)}

## ${I.nativesHead}

${I.natives}

\`\`\`lua
${I.example}
\`\`\`

${I.notes.map(x => '- ' + x).join('\n')}

## ${I.browseHead}

{% include cards.html items=page.cards size="small" %}

${I.sources} ${sourcesLine(t, DATE_2)}
`);
  page(lang, 'gta-v/places/ipls/named.md', { title: `${X.ipls}: ${I.namedTitle}`, parent: X.ipls, grand_parent: X.places, nav_exclude: true }, `
# ${I.namedTitle}

${I.namedIntro(named.length)}

${CATEGORIES.map(c => `## ${esc(c)}\n\n${table(named.filter(i => i.category === c).sort(byName), false)}`).join('\n\n')}

${I.sources} ${sourcesLine(t, DATE_2)}

${U.credit}
`);
  GROUPS.forEach(g => {
    const list = ipls.filter(i => groupOf(i) === g).sort(byName);
    page(lang, `gta-v/places/ipls/${g}.md`, { title: pageTitle(g), parent: X.ipls, grand_parent: X.places, nav_exclude: true }, `
# ${esc(groupTitle(g))}

${I.groupIntro(list.length, g === 'other-updates' ? [...new Set(list.map(i => i.dlc))].map(p => `\`${p}\``).join(', ') : [...new Set(list.map(i => i.dlc))].map(p => `\`${p}\``).join(', '))}

${table(list, true)}

${I.sources} ${sourcesLine(t, DATE_2)}

${U.credit}
`);
  });
};
