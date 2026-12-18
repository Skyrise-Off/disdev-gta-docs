// Places: section page, map zones, IPLs and interiors (game data dumps). IPLs = map files loaded with RequestIpl; interiors = rooms already in the map, only those that no IPL holds.
// IPLs: one page for the IPLs with a known purpose (by kind), then one page per update that adds IPLs.
const { zones, interiors, ipls, dlcPacks, esc, DATE_2, GTAV_LOGO } = require('../lib/data.js');
const { PP, wikiImg, dlcArt, placeFor, placePic, whereMap, PIN } = require('../lib/place-media.js');
const PLACE_UI = require('../i18n/place-ui.js');
const BROWSE = require('../i18n/place-browse.js');
const { KINDS, kindOf } = require('../lib/place-kinds.js');
const { copyBtn, codeRow, picture, cardName } = require('../lib/html.js');
const { page, link, sourcesLine } = require('../lib/writer.js');
const buildGuide = require('./guide-ipl.js');
const { tr, keyOf } = require('../lib/tr.js');

// pack code -> group of the IPL pages: base game, title updates, one page per update with 5 IPLs or more, the rest together.
const packBase = p => p.replace(/_g9ec$/, '');
// Interiors held by an IPL appear inside the IPL's card; the others become cards of their own (kind: 'interior').
const heldInteriors = new Set(ipls.filter(i => i.interior).map(i => i.interior));
const ALL = ipls;
const FREE_INTERIORS = interiors.filter(i => !heldInteriors.has(i.name));
const packCount = {};
for (const i of ALL) packCount[packBase(i.dlc)] = (packCount[packBase(i.dlc)] || 0) + 1;
const groupOf = i => { const p = packBase(i.dlc); return p === 'basegame' ? 'base-game' : /^patchday/.test(p) ? 'title-updates' : packCount[p] >= 5 && dlcPacks[p] ? p : 'other-updates'; };
const GROUPS = [...new Set(['base-game', 'title-updates', ...ALL.map(groupOf).filter(g => !['base-game', 'title-updates', 'other-updates'].includes(g)).sort((a, b) => ALL.findIndex(i => groupOf(i) === a) - ALL.findIndex(i => groupOf(i) === b)), 'other-updates'])].filter(g => ALL.some(i => groupOf(i) === g));

module.exports = function buildPlaces(lang, s) {
  const { S, T, L, t } = s;
  const P = S.places, X = S.titles, I = S.ipl;
  const U = { ...PLACE_UI[lang], pin: PIN }; // texts of the pictures and the mini map
  const groupTitle = g => g === 'base-game' ? I.baseGame : g === 'title-updates' ? I.titleUpdates : g === 'other-updates' ? I.otherUpdates : dlcPacks[g];
  const pageTitle = g => `${X.ipls}: ${groupTitle(g)}`;
  page(lang, 'gta-v/places/index.md', { title: X.places, parent: T.gtav, nav_order: 2, has_children: true, has_toc: false, cards: [
    { title: X.zones, url: link(lang, '/gta-v/places/zones.html'), image: wikiImg(PP.map.file, 480), text: P.zonesText(zones.length) },
    { title: X.ipls, url: link(lang, '/gta-v/places/ipls/'), image: placePic(PP.places['North Yankton']), text: I.cardText(ALL.length) },
    { title: X.interiors, url: link(lang, '/gta-v/places/interiors.html'), image: placePic(PP.places['Online Bunkers']), text: P.interiorsText(FREE_INTERIORS.length) },
    buildGuide.card(lang, link(lang, '/gta-v/places/guide/')),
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
${[...zones].sort(byName).map(z => `| <code id="${z.name.toLowerCase()}">${z.name.toUpperCase()}</code> | ${esc(z.label)} | \`${z.center.join(', ')}\` | ${z.boxes} |`).join('\n')}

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
    return card(cardPic(placeFor(null, i.name), packBase(i.dlc), i.name), i.name, '', pill(short(I.cols.interior)) + pill(i.dlc, I.cols.dlc) + pill(`${short(P.interiorsCols[3])}: ${i.positions.length}`),
      codeRow(short(P.interiorsCols[0]), i.name, L) + (i.positions.length ? posRow(short(P.interiorsCols[2]), i.positions[0], w) : ''), w.map);
  };

  // ---------- IPLs ----------
  const areaOf = i => i.label && i.group && !/^Auto YMAP Group/.test(i.group) ? i.group : '';
  const titleOf = i => [i.label, i.group].find(x => x && !/^Auto YMAP Group/.test(x)) || i.name;
  const iplCard = (i, withKind) => {
    const pl = placeFor(i.group), title = titleOf(i), w = whereMap(i.position, title, U);
    return card(cardPic(pl, packBase(i.dlc), title), title, areaOf(i), (withKind && i.category ? pill(tr(lang, `places.ipl-category.${keyOf(i.category)}`, i.category, 'kind of place of an IPL (game data category)'), I.cols.kind) : '') + pill(i.dlc, I.cols.dlc),
      codeRow(I.cols.name, i.name, L) + posRow(short(I.cols.position), i.position, w) + (i.interior ? codeRow(short(I.cols.interior), i.interior, L) : ''), w.map);
  };
  // Long lists: sections by what the place is (collapsible, first 12 cards then « Show all »), search box, filter chips and jump links (assets/js/gtadocs.js).
  const B = BROWSE[lang];
  // sectionOf(entry) = key of its section, order = keys in display order, label(key) = section title, draw(entry) = its card.
  const browse = (list, sectionOf, order, label, draw) => {
    const by = {};
    for (const e of list) (by[sectionOf(e)] = by[sectionOf(e)] || []).push(e);
    const keys = order.filter(k => by[k]);
    const toolbar = list.length > 12 ? `<div class="dd-toolbar"><input type="search" class="dd-search" placeholder="${esc(B.search)}" aria-label="${esc(B.search)}">${keys.length > 1 ? `<div class="dd-chips" role="group"><button type="button" class="dd-chip is-on" data-k="all">${esc(B.all)} <b>${list.length}</b></button>${keys.map(k => `<button type="button" class="dd-chip" data-k="${k}">${esc(label(k))} <b>${by[k].length}</b></button>`).join('')}</div><nav class="dd-jump" aria-label="${esc(B.jump)}"><span>${esc(B.jump)}</span>${keys.map(k => `<a href="#k-${k}">${esc(label(k))}</a>`).join('')}</nav>` : ''}</div>` : '';
    const sec = k => `<details class="dd-sec" id="k-${k}" data-k="${k}" open><summary><span class="dd-sec-title">${esc(label(k))}</span><span class="dd-count">${by[k].length}</span></summary><div class="vgrid dd-pgrid">\n${by[k].map(draw).join('\n')}\n</div>${by[k].length > 12 ? `<button type="button" class="dd-all" data-more="${esc(B.showAll.replace('{n}', by[k].length))}" data-less="${esc(B.showLess)}">${esc(B.showAll.replace('{n}', by[k].length))}</button>` : ''}</details>`;
    return `<div class="dd-browse">${toolbar}\n${keys.map(sec).join('\n')}\n<p class="dd-empty" hidden>${esc(B.empty)}</p></div>`;
  };
  const grid = (list, withKind) => `<div class="vgrid dd-pgrid">\n${list.map(i => i.kind === 'interior' ? interiorCard(i) : iplCard(i, withKind)).join('\n')}\n</div>`;
  const named = ipls.filter(i => i.category);
  // Card picture of an update: its official artwork from the GTA Wiki; the base game shows the GTA V logo; otherwise the generic picture.
  const groupArt = g => { const a = dlcArt(g); return a ? { image: a.url } : g === 'base-game' ? { image: GTAV_LOGO, fit: 'logo', logo_w: 46 } : { image: '/assets/images/cards/places.webp' }; };
  page(lang, 'gta-v/places/ipls/index.md', { title: X.ipls, parent: X.places, grand_parent: T.gtav, nav_order: 2, has_children: false, has_toc: false, cards: [
    { title: I.namedTitle, url: link(lang, '/gta-v/places/ipls/named.html'), image: '/assets/images/cards/places.webp', badge: String(named.length) },
    ...GROUPS.map(g => ({ title: groupTitle(g), url: link(lang, `/gta-v/places/ipls/${g}.html`), ...groupArt(g), badge: String(ALL.filter(i => groupOf(i) === g).length) })),
  ] }, `
# ${X.ipls}

${I.intro(ipls.length)} ${B.diff}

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

${browse(named.slice().sort(byName), kindOf, KINDS, k => B.kinds[k], e => iplCard(e, true))}

${I.sources} ${sourcesLine(t, DATE_2)}

${U.credit}
`);
  GROUPS.forEach(g => {
    const list = ALL.filter(i => groupOf(i) === g).sort(byName);
    page(lang, `gta-v/places/ipls/${g}.md`, { title: pageTitle(g), parent: X.ipls, grand_parent: X.places, nav_exclude: true }, `
# ${esc(groupTitle(g))}

${I.groupIntro(list.length, g === 'other-updates' ? [...new Set(list.map(i => i.dlc))].map(p => `\`${p}\``).join(', ') : [...new Set(list.map(i => i.dlc))].map(p => `\`${p}\``).join(', '))}

${browse(list, kindOf, KINDS, k => B.kinds[k], e => iplCard(e, true))}

${I.sources} ${sourcesLine(t, DATE_2)}

${U.credit}
`);
  });
  // ---------- Interiors (rooms already in the map, no RequestIpl; only those that no IPL holds) ----------
  const ipacks = {};
  for (const i of FREE_INTERIORS) ipacks[packBase(i.dlc)] = (ipacks[packBase(i.dlc)] || 0) + 1;
  const iGroup = i => { const p = packBase(i.dlc); return p === 'basegame' ? 'base-game' : /^patchday/.test(p) ? 'title-updates' : ipacks[p] >= 5 && dlcPacks[p] ? p : 'other-updates'; };
  const iOrder = ['base-game', 'title-updates', ...[...new Set(FREE_INTERIORS.map(iGroup))].filter(g => !['base-game', 'title-updates', 'other-updates'].includes(g)).sort(), 'other-updates'].filter(g => FREE_INTERIORS.some(i => iGroup(i) === g));
  const iTitle = g => `${X.interiors}: ${groupTitle(g)}`;
  const iArt = g => groupArt(g);
  page(lang, 'gta-v/places/interiors.md', { title: X.interiors, parent: X.places, grand_parent: T.gtav, nav_order: 3, has_children: false, has_toc: false, cards: iOrder.map(g => ({ title: groupTitle(g), url: link(lang, `/gta-v/places/interiors/${g}.html`), ...iArt(g), badge: String(FREE_INTERIORS.filter(i => iGroup(i) === g).length) })) }, `
# ${X.interiors}

${P.interiorsIntro(FREE_INTERIORS.length)} ${B.diff}

${B.noiplNote}

## ${I.browseHead}

{% include cards.html items=page.cards size="small" %}

${P.sources}
`);
  iOrder.forEach(g => {
    const list = FREE_INTERIORS.filter(i => iGroup(i) === g).sort(byName);
    page(lang, `gta-v/places/interiors/${g}.md`, { title: iTitle(g), parent: X.interiors, grand_parent: X.places, nav_exclude: true }, `
# ${esc(groupTitle(g))}

${P.interiorsIntro(list.length)} ${[...new Set(list.map(i => i.dlc))].map(c => "`" + c + "`").join(", ")}

${browse(list, kindOf, KINDS, k => B.kinds[k], interiorCard)}

${P.sources}

${U.credit}
`);
  });
  buildGuide(lang, s);
};
