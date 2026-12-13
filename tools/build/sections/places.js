// Places: section page, map zones and IPLs (game data dumps). The interiors that no IPL holds are listed with the IPLs (one section, no separate Interiors page).
// IPLs: one page for the IPLs with a known purpose (by kind), then one page per update that adds IPLs.
const { zones, interiors, ipls, dlcPacks, esc, DATE_2, GTAV_LOGO } = require('../lib/data.js');
const { dlcArt, placeFor, placePic, whereMap, PIN } = require('../lib/place-media.js');
const PLACE_UI = require('../i18n/place-ui.js');
const { copyBtn, row, codeRow, picture, cardName } = require('../lib/html.js');
const { page, link, sourcesLine, redirectPage } = require('../lib/writer.js');

// pack code -> group of the IPL pages: base game, title updates, one page per update with 5 IPLs or more, the rest together.
const packBase = p => p.replace(/_g9ec$/, '');
// Interiors held by an IPL appear inside the IPL's card; the others become cards of their own (kind: 'interior').
const heldInteriors = new Set(ipls.filter(i => i.interior).map(i => i.interior));
const ALL = [...ipls, ...interiors.filter(i => !heldInteriors.has(i.name)).map(i => ({ ...i, kind: 'interior' }))];
const packCount = {};
for (const i of ALL) packCount[packBase(i.dlc)] = (packCount[packBase(i.dlc)] || 0) + 1;
const groupOf = i => { const p = packBase(i.dlc); return p === 'basegame' ? 'base-game' : /^patchday/.test(p) ? 'title-updates' : packCount[p] >= 5 && dlcPacks[p] ? p : 'other-updates'; };
const GROUPS = [...new Set(['base-game', 'title-updates', ...ALL.map(groupOf).filter(g => !['base-game', 'title-updates', 'other-updates'].includes(g)).sort((a, b) => ALL.findIndex(i => groupOf(i) === a) - ALL.findIndex(i => groupOf(i) === b)), 'other-updates'])].filter(g => ALL.some(i => groupOf(i) === g));
const CATEGORIES = [...new Set(ipls.filter(i => i.category).map(i => i.category))].sort();

module.exports = function buildPlaces(lang, s) {
  const { S, T, L, t } = s;
  const P = S.places, X = S.titles, I = S.ipl;
  const U = { ...PLACE_UI[lang], pin: PIN }; // texts of the pictures and the mini map
  const groupTitle = g => g === 'base-game' ? I.baseGame : g === 'title-updates' ? I.titleUpdates : g === 'other-updates' ? I.otherUpdates : dlcPacks[g];
  const pageTitle = g => `${X.ipls}: ${groupTitle(g)}`;
  page(lang, 'gta-v/places/index.md', { title: X.places, parent: T.gtav, nav_order: 2, has_children: true, has_toc: false, cards: [
    { title: X.zones, url: link(lang, '/gta-v/places/zones.html'), image: '/assets/images/cards/places.webp', text: P.zonesText(zones.length) },
    { title: X.ipls, url: link(lang, '/gta-v/places/ipls/'), image: '/assets/images/cards/places.webp', text: I.cardText(ALL.length) },
  ] }, `
# ${X.places}

${U.intro}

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
  // Interiors and IPLs are cards (same look as the vehicle and weapon cards): picture of the place (or of the update, or the no-image glyph),
  // name, area, pills, key identifier with a copy button, and the pin that opens the mini map of the position.
  const short = label => label.replace(/\s*\(.*\)\s*$/, '');
  const pill = (txt, title) => `<span class="dd-pill"${title ? ` title="${esc(title)}"` : ''}>${esc(txt)}</span>`;
  const cardPic = (pl, dlcPack, alt) => pl ? picture(placePic(pl), alt, '', '') : dlcArt(dlcPack) ? picture(dlcArt(dlcPack).url, alt, '', 'cover') : picture(null, alt, t.words.noImage);
  const posRow = (label, pos, w) => `<div><dt>${esc(label)}</dt><dd title="${esc(pos.join(', '))}"><code>${esc(pos.join(', '))}</code>${copyBtn(pos.join(', '), L)}${w.pin}</dd></div>`;
  const card = (pic, title, area, pills, rows, map) => `<div class="vcard dd-place-card">${pic}<div class="vbody">${cardName(title)}<span class="vsub vsub--none">${area ? esc(area) : '&nbsp;'}</span>${pills ? `<span class="dd-pills">${pills}</span>` : ''}<dl class="vfields">${rows}</dl>${map}</div></div>`;
  const interiorCard = i => {
    const w = whereMap(i.positions[0], i.name, U);
    return card(cardPic(null, packBase(i.dlc), i.name), i.name, '', pill(short(I.cols.interior)) + pill(i.dlc, I.cols.dlc) + pill(`${short(P.interiorsCols[3])}: ${i.positions.length}`),
      codeRow(short(P.interiorsCols[0]), i.name, L) + (i.positions.length ? posRow(short(P.interiorsCols[2]), i.positions[0], w) : ''), w.map);
  };
  // The old Interiors page is gone: its address redirects to the IPL index (no 404 for existing links).
  redirectPage(lang, 'gta-v/places/interiors.md', X.interiors, link(lang, '/gta-v/places/ipls/'));

  // ---------- IPLs ----------
  const areaOf = i => i.label && i.group && !/^Auto YMAP Group/.test(i.group) ? i.group : '';
  const titleOf = i => [i.label, i.group].find(x => x && !/^Auto YMAP Group/.test(x)) || i.name;
  const iplCard = (i, withKind) => {
    const pl = placeFor(i.group), title = titleOf(i), w = whereMap(i.position, title, U);
    return card(cardPic(pl, packBase(i.dlc), title), title, areaOf(i), (withKind && i.category ? pill(i.category, I.cols.kind) : '') + pill(i.dlc, I.cols.dlc),
      codeRow(I.cols.name, i.name, L) + posRow(short(I.cols.position), i.position, w) + (i.interior ? codeRow(short(I.cols.interior), i.interior, L) : ''), w.map);
  };
  const grid = (list, withKind) => `<div class="vgrid dd-pgrid">\n${list.map(i => i.kind === 'interior' ? interiorCard(i) : iplCard(i, withKind)).join('\n')}\n</div>`;
  const named = ipls.filter(i => i.category);
  // Card picture of an update: its official artwork from the GTA Wiki; the base game shows the GTA V logo; otherwise the generic picture.
  const groupArt = g => { const a = dlcArt(g); return a ? { image: a.url } : g === 'base-game' ? { image: GTAV_LOGO, fit: 'logo', logo_w: 46 } : { image: '/assets/images/cards/places.webp' }; };
  page(lang, 'gta-v/places/ipls/index.md', { title: X.ipls, parent: X.places, grand_parent: T.gtav, nav_order: 3, has_children: false, has_toc: false, cards: [
    { title: I.namedTitle, url: link(lang, '/gta-v/places/ipls/named.html'), image: '/assets/images/cards/places.webp', badge: String(named.length) },
    ...GROUPS.map(g => ({ title: groupTitle(g), url: link(lang, `/gta-v/places/ipls/${g}.html`), ...groupArt(g), badge: String(ALL.filter(i => groupOf(i) === g).length) })),
  ] }, `
# ${X.ipls}

${I.intro(ipls.length)} ${U.interiorNote}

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

${CATEGORIES.map(c => `## ${esc(c)}\n\n${grid(named.filter(i => i.category === c).sort(byName), false)}`).join('\n\n')}

${I.sources} ${sourcesLine(t, DATE_2)}

${U.credit}
`);
  GROUPS.forEach(g => {
    const list = ALL.filter(i => groupOf(i) === g).sort(byName);
    page(lang, `gta-v/places/ipls/${g}.md`, { title: pageTitle(g), parent: X.ipls, grand_parent: X.places, nav_exclude: true }, `
# ${esc(groupTitle(g))}

${I.groupIntro(list.length, g === 'other-updates' ? [...new Set(list.map(i => i.dlc))].map(p => `\`${p}\``).join(', ') : [...new Set(list.map(i => i.dlc))].map(p => `\`${p}\``).join(', '))}

${grid(list, true)}

${I.sources} ${sourcesLine(t, DATE_2)}

${U.credit}
`);
  });
};
