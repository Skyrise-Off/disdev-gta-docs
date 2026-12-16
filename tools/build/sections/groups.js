// Gangs, factions and jobs (GTA V): the section page, the gangs, factions and jobs pages and one sheet per group; plus the body of the GTA VI page.
// Facts: data/groups.json and data/jobs.json (GTA Wiki, game data, public code of the frameworks), data/gta-vi-groups.json (Rockstar's official site).
// The sentences that describe a group or a job are written in English in the data files; labels, titles and cards are translated (i18n/orgs.js).
const fs = require('fs'), path = require('path');
const { peds, vehicles, interiors, bySpawn, FIVEM_PED, FIVEM_VEHICLE, CLASS_SLUG, ART, esc } = require('../lib/data.js');
const { row, codeRow, vcard, vgrid, picture, cardName, subtitle, glyphPicture, vehicleCard } = require('../lib/html.js');
const { page, link, sourcesLine } = require('../lib/writer.js');
const { groups, GANGS, FACTIONS, PRIVATE, jobs, shortName, swatches, colourWords, groupByModel } = require('../lib/groups.js');
const ORGS = require('../i18n/orgs.js');
const FX = require('../i18n/fivem.js');
const { groupOf } = require('./characters.js');

const CONSULTED = '2026-12-16';
const pedByModel = Object.fromEntries(peds.map(p => [p.model, p]));
const bySlug = Object.fromEntries(groups.map(g => [g.slug, g]));
// Names found in the "enemies" and "allies" lists of the wiki -> the sheet of our own groups.
const ALIAS = {};
for (const g of groups) { ALIAS[g.name.toLowerCase()] = g; if (g.short) ALIAS[g.short.toLowerCase()] = g; }
Object.assign(ALIAS, { 'altruists': bySlug.altruists, 'merryweather': bySlug.merryweather, 'international affairs agency': bySlug.iaa, 'fib': bySlug.fib, 'kkangpae': bySlug.kkangpae });

const zoneLink = (a, base) => a.zone ? `<a href="${base}places/zones.html#${a.zone.toLowerCase()}">${esc(a.label)}</a>` : esc(a.label);
const pedLink = (m, base) => `<a href="${base}characters/${groupOf(m)}.html#${m}"><code>${m}</code></a>`;
const vehLink = (s, base) => `<a href="${base}vehicles/catalogue/${CLASS_SLUG[bySpawn[s].class]}.html#${s}">${esc(bySpawn[s].name)}</a>`;
const sheetLink = (g, base) => `<a href="${base}groups/${g.slug}.html">${esc(shortName(g))}</a>`;
const link2 = (url, label) => `<a href="${url}" target="_blank" rel="noopener">${esc(label)}</a>`;

module.exports = function buildGroups(lang, s) {
  const { t, S, L, T } = s;
  const O = ORGS[lang] || ORGS.en, C = S.characters;
  const note = lang === 'en' ? '' : `\n\n<small>${esc((FX[lang] || FX.en).englishNote)}</small>`;
  const consulted = sourcesLine(t, CONSULTED);
  const colourText = c => {
    if (!c) return '—';
    const words = colourWords(c).map(w => O.colors[w] || (w[0].toUpperCase() + w.slice(1)));
    return `${swatches(c)}${esc(words.join(O.colors.and))}`;
  };
  const colourRow = g => g.color ? row(O.f.colour, colourText(g.color), g.color) : '';
  const firstPic = g => { const p = g.peds.map(m => pedByModel[m]).find(x => x && x.image); return p ? FIVEM_PED(p.model) : undefined; };

  // ---------- group cards (gangs and factions pages) ----------
  const groupCard = g => vcard({ id: g.slug, media: picture(firstPic(g), g.name, t.words.noImage, 'contain', 'person'),
    body: `${cardName(g.name, `${g.slug}.html`)}${subtitle(g.short ? `${g.short} · ${g.type}` : g.type)}<dl class="vfields">${[
      colourRow(g),
      g.areas.length ? row(O.f.areas, esc(g.areas.slice(0, 3).map(a => a.label).join(', ')), g.areas.map(a => a.label).join(', ')) : '',
      row(O.f.ped, String(g.peds.length)),
      row(O.f.veh, String(g.vehicles.length)),
    ].join('')}</dl>` });
  const listPage = (slug, title, intro, list, order, extra = '') => page(lang, `gta-v/groups/${slug}.md`, { title, parent: O.titles.groups, grand_parent: T.gtav, nav_order: order, has_toc: false }, `
# ${title}

${intro}${note}

${vgrid(list.map(groupCard))}
${extra}
${O.head.src}: [GTA Wiki](https://gta.fandom.com/), [gta-v-data-dumps](https://github.com/DurtyFree/gta-v-data-dumps). ${consulted}
`);

  // ---------- section page ----------
  const cards = [
    { title: O.titles.gangs, url: link(lang, '/gta-v/groups/gangs.html'), image: ART('v-gangs'), text: O.cards.gangs, badge: String(GANGS.length) },
    { title: O.titles.factions, url: link(lang, '/gta-v/groups/factions.html'), image: ART('v-factions'), text: O.cards.factions, badge: String(FACTIONS.length + PRIVATE.length) },
    { title: O.titles.jobs, url: link(lang, '/gta-v/groups/jobs.html'), image: ART('v-jobs'), text: O.cards.jobs, badge: String(jobs.game.length + jobs.ideas.length) },
  ];
  page(lang, 'gta-v/groups/index.md', { title: O.titles.groups, parent: T.gtav, nav_order: 4.5, has_children: true, has_toc: false, cards }, `
# ${O.titles.groups}

${O.cards.groups}.

{% include cards.html items=page.cards %}
`);
  listPage('gangs', O.titles.gangs, O.intro.gangs, GANGS, 1);
  listPage('factions', O.titles.factions, O.intro.factions, FACTIONS, 2, `\n## ${O.head.private}\n\n${vgrid(PRIVATE.map(groupCard))}\n`);

  // ---------- one sheet per group ----------
  const base = '../';
  const pedCard = m => {
    const p = pedByModel[m];
    return vcard({ media: picture(p.image ? FIVEM_PED(m) : p.imageUrl, p.name || m, t.words.noImage, '', 'person'),
      body: `${cardName(p.name || m, `${base}characters/${groupOf(m)}.html#${m}`)}${p.name ? subtitle(m) : ''}<dl class="vfields">${codeRow('Model', m, L)}${codeRow('Hash', String(p.hash), L)}${row(C.type, `<code>${esc(p.type)}</code>`, p.type)}</dl>` });
  };
  const listOf = (names, empty) => names.length ? names.map(n => { const g = ALIAS[n.toLowerCase()]; return g ? sheetLink(g, base) : esc(n); }).join(', ') : empty;
  groups.forEach((g, i) => {
    const kindPage = g.kind === 'gang' ? O.titles.gangs : O.titles.factions;
    const areas = g.areas.length ? g.areas.map(a => zoneLink(a, base)).join(', ') : '—';
    const facts = [
      [O.f.type, esc(g.type)], g.color ? [O.f.colour, colourText(g.color)] : null, [O.f.games, esc(g.games)], [O.f.areas, areas],
      [O.f.rel, g.relationshipGroups.length ? g.relationshipGroups.map(r => `<code>${esc(r)}</code>`).join(', ') : '—'],
    ].filter(Boolean);
    const st = g.stations.length ? `\n## ${O.head.st}\n\n| ${O.c.name} | ${O.c.where} |\n|---|---|\n${g.stations.map(x => `| ${esc(x.name)} | ${esc(x.where)} |`).join('\n')}\n` : '';
    const ints = g.interiors.map(n => interiors.find(x => x.name === n)).filter(Boolean);
    const intHtml = ints.length ? `\n## ${O.head.int}\n\n| ${O.c.model} | ${O.c.position} |\n|---|---|\n${ints.map(x => `| <code>${x.name}</code> | ${x.positions.map(p => `<code>${p.join(', ')}</code>`).join('<br>')} |`).join('\n')}\n` : '';
    const rel = g.kind === 'gang' ? `\n## ${O.head.en}\n\n${listOf(g.enemies, O.w.none)}\n\n## ${O.head.al}\n\n${listOf(g.allies, O.w.none)}\n` : '';
    page(lang, `gta-v/groups/${g.slug}.md`, { title: g.name, parent: kindPage, grand_parent: O.titles.groups, nav_order: i + 1, nav_exclude: true }, `
# ${g.name}

${g.summary}

${`<dl class="dd-facts">\n${facts.map(([k, v]) => row(k, v)).join('\n')}\n</dl>`}

${O.notes.rel}

## ${O.f.ped}

${g.peds.length ? vgrid(g.peds.map(pedCard)) : O.w.noPed}

## ${O.head.veh}

${g.vehicles.length ? vgrid(g.vehicles.map(v => vehicleCard(bySpawn[v], t, L, { brands: `${base}vehicles/brands/`, catalogue: `${base}vehicles/catalogue/`, groups: '' }, { nameHref: `${base}vehicles/catalogue/${CLASS_SLUG[bySpawn[v].class]}.html#${v}` }))) : O.w.noVeh}
${st}${intHtml}${rel}
## ${O.head.src}

${g.sources.map(x => `- ${link2(x.url, x.label)}`).join('\n')}

${consulted}${note}
`);
  });

  // ---------- jobs ----------
  const jobCard = j => {
    const v = j.vehicles.map(x => bySpawn[x]).find(x => x.image), p = j.peds.map(m => pedByModel[m]).find(x => x && x.image);
    const media = v ? picture(FIVEM_VEHICLE(v.spawn), j.name, t.words.noImage, 'contain') : p ? picture(FIVEM_PED(p.model), j.name, t.words.noImage, 'contain', 'person') : glyphPicture('tool', t.words.noImage);
    return vcard({ id: j.slug, media, body: `${cardName(j.name)}${subtitle(j.source.label.replace(/^GTA Wiki: /, 'GTA Wiki · '), j.source.url)}<p class="vdesc">${esc(j.summary)}</p><dl class="vfields">${[
      row(O.f.place, esc(j.place), j.place),
      j.vehicles.length ? row(O.f.veh, j.vehicles.map(x => vehLink(x, base)).join(', ')) : '',
      j.peds.length ? row(O.f.ped, j.peds.map(m => pedLink(m, base)).join(', ')) : '',
    ].join('')}</dl>` });
  };
  const FW = { esx: ['[core]/es_extended/es_extended.sql'], qbcore: ['shared/jobs.lua', 'shared/gangs.lua'], qbox: ['shared/jobs.lua', 'shared/gangs.lua'] };
  const fwBlock = ([key, f]) => {
    const links = FW[key].map(p => link2(`https://github.com/${f.repo}/blob/${f.commit}/${encodeURI(p)}`, p.split('/').pop())).join(', ');
    const jobRows = f.jobs.map(j => `| <code>${j.name}</code> | ${esc(j.label)}${j.type ? ` <code>${j.type}</code>` : ''} | ${esc(j.grades.join(', '))} |`).join('\n');
    const gangRows = f.gangs.length ? `\n\n**${O.c.gangs}:** ${f.gangs.map(g => `<code>${g.name}</code> (${esc(g.label)})`).join(', ')}. ${esc(f.gangs[0].grades.join(', '))}.` : '';
    return `### ${f.name}\n\n${link2(`https://github.com/${f.repo}/tree/${f.commit}`, `${f.repo} @ ${f.commit}`)} (${f.date}): ${links}\n\n${f.note ? esc(f.note) + '\n\n' : ''}| ${O.c.job} | ${O.c.label} | ${O.c.grades} |\n|---|---|---|\n${jobRows}${gangRows}\n`;
  };
  const ideaRow = i => `| ${esc(i.name)}${i.group ? ` (${sheetLink(bySlug[i.group], base)})` : ''} | ${i.qbcore ? i.qbcore.split(', ').map(x => `<code>${x}</code>`).join(', ') : '—'} | ${i.qbox ? i.qbox.split(', ').map(x => `<code>${x}</code>`).join(', ') : '—'} | ${i.vehicles.map(x => vehLink(x, base)).join(', ') || '—'} | ${i.peds.map(m => pedLink(m, base)).join(', ') || '—'} |`;
  const workers = peds.filter(p => /^s_/.test(p.model) && p.name).sort((a, b) => a.name.localeCompare(b.name) || a.model.localeCompare(b.model));
  const story = jobs.game.filter(j => j.mode !== 'online'), online = jobs.game.filter(j => j.mode === 'online');
  page(lang, 'gta-v/groups/jobs.md', { title: O.titles.jobs, parent: O.titles.groups, grand_parent: T.gtav, nav_order: 3, has_toc: false }, `
# ${O.titles.jobs}

${O.intro.jobs}${note}

## ${O.head.ingame}

### GTA V

${vgrid(story.map(jobCard))}

### GTA Online

${vgrid(online.map(jobCard))}

## ${O.head.frameworks}

${Object.entries(jobs.frameworks).map(fwBlock).join('\n')}
## ${O.head.ideas}

${O.notes.ideas}

| ${O.c.idea} | QBCore | Qbox | ${O.f.veh} | ${O.f.ped} |
|---|---|---|---|---|
${jobs.ideas.map(ideaRow).join('\n')}

## ${O.head.workers}

| ${O.c.model} | ${O.c.name} |
|---|---|
${workers.map(p => `| ${pedLink(p.model, base)} | ${esc(p.name)} |`).join('\n')}

${O.head.src}: ${jobs.game.map(j => link2(j.source.url, j.source.label.replace(/^GTA Wiki: /, ''))).filter((x, i, a) => a.indexOf(x) === i).join(', ')}; ${Object.values(jobs.frameworks).map(f => link2(`https://github.com/${f.repo}`, f.repo)).join(', ')}. ${consulted}
`);
};

// ---------- GTA VI page body: official facts only, from data/gta-vi-groups.json ----------
const VI_DATA = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'gta-vi-groups.json'), 'utf8'));
const VI_HEADS = { groups: 'Groups and crime', services: 'Law enforcement and services seen', jobs: 'Jobs, businesses and activities shown' };
module.exports.viGroupsBody = function viGroupsBody() {
  const item = x => `- **${x.name}** (${x.kind}). ${x.text} Source: [${x.source.label}](${x.source.url})${x.source2 ? `, [${x.source2.label}](${x.source2.url})` : ''}.`;
  return `Everything here comes from Rockstar's own pages for GTA VI, read on 16 December 2026: the character biographies, the region texts, the screenshot descriptions and the pre-order editions page. Rockstar has not published a list of gangs, police departments or jobs, so this page is short on purpose. Each entry says what kind of source it comes from, and the summaries are in our own words.

${VI_DATA.sections.map(sec => `## ${VI_HEADS[sec.id]}\n\n${sec.items.map(item).join('\n')}`).join('\n\n')}

## Left out on purpose

${VI_DATA.left_out.map(x => `- ${x}`).join('\n')}

The same facts are in [\`gta-vi-groups.json\`](https://github.com/Skyrise-Off/disdev-gta-docs/blob/main/tools/build/data/gta-vi-groups.json).`;
};
