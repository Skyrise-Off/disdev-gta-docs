// Gangs, factions and jobs (GTA V and GTA VI).
// GTA V: section page -> Gangs / Factions / Jobs -> sub-categories (cards) -> one sheet per gang, faction or job.
// GTA VI: same shape, from data/gta-vi-groups.json (Rockstar's official pages only).
// Facts: data/groups.json, data/jobs.json (GTA Wiki, game data, public code of the frameworks), data/gta-vi-groups.json.
// The sentences that describe a group or a job are English in the data files; labels, titles and cards are translated (i18n/orgs.js, orgs-sub.js).
const { peds, interiors, bySpawn, FIVEM_PED, FIVEM_VEHICLE, CLASS_SLUG, ART, esc } = require('../lib/data.js');
const { row, codeRow, vcard, vgrid, picture, cardName, subtitle, glyphPicture, vehicleCard } = require('../lib/html.js');
const { page, link, sourcesLine } = require('../lib/writer.js');
const G = require('../lib/groups.js');
const { groups, GANGS, FACTIONS, PRIVATE, jobs, groupsFile, shortName, swatches, colourWords, GANG_CATS, FACTION_CATS, DOMAINS, otherLaw } = G;
const ORGS = require('../i18n/orgs.js');
const SUB = require('../i18n/orgs-sub.js');
const FX = require('../i18n/fivem.js');
const VI_DATA = require('../data/gta-vi-groups.json');
const { groupOf } = require('./characters.js');

const CONSULTED = '2026-12-17';
const pedByModel = Object.fromEntries(peds.map(p => [p.model, p]));
const bySlug = Object.fromEntries(groups.map(g => [g.slug, g]));
const ALIAS = {}; // names found in the "enemies" and "allies" lists of the wiki -> our sheets
for (const g of groups) { ALIAS[g.name.toLowerCase()] = g; if (g.short) ALIAS[g.short.toLowerCase()] = g; }
Object.assign(ALIAS, { 'international affairs agency': bySlug.iaa });

const vehImg = s => { const v = bySpawn[s]; return v ? (v.image ? FIVEM_VEHICLE(s) : v.imageUrl) : undefined; };
const pedImg = m => { const p = pedByModel[m]; return p ? (p.image ? FIVEM_PED(m) : p.imageUrl) : undefined; };
const REP = { // picture of each sub-category card: a typical vehicle or ped (never an invented picture)
  'street-gangs': ['ped', 'g_m_y_ballaeast_01'], 'cartels-and-mafias': ['ped', 'g_m_m_mexboss_01'], 'motorcycle-clubs': ['veh', 'daemon'], 'cults-and-other-groups': ['veh', 'kamacho'],
  'police-and-sheriff': ['veh', 'police'], 'federal-agencies': ['veh', 'fbi'], 'rescue-services': ['veh', 'firetruk'], 'armed-forces': ['veh', 'crusader'], 'private-security': ['veh', 'stockade'],
  'story-mode': ['veh', 'taxi'], 'gta-online': ['veh', 'towtruck'], 'public-services': ['veh', 'ambulance'], transport: ['veh', 'bus'], 'cars-and-workshops': ['veh', 'towtruck'], 'trade-and-media': ['veh', 'taco'],
  'security-and-bounty': ['veh', 'stockade'], 'farming-and-daily-life': ['veh', 'tractor'],
};
const repImage = slug => { const r = REP[slug]; if (!r) return {}; const url = r[0] === 'ped' ? pedImg(r[1]) : vehImg(r[1]); if (!url) throw new Error(`groups: no picture for ${slug} (${r[1]})`); return { image: url, fit: 'contain' }; };

module.exports = function buildGroups(lang, s) {
  const { t, L, T } = s;
  const O = ORGS[lang] || ORGS.en, X = SUB[lang] || SUB.en, C = s.S.characters;
  const note = lang === 'en' ? '' : `\n\n<small>${esc((FX[lang] || FX.en).englishNote)}</small>`;
  const consulted = sourcesLine(t, CONSULTED);
  const base = '../'; // from gta-v/groups/<page>.html to gta-v/
  const colourText = c => { if (!c) return '—'; return `${swatches(c)}${esc(colourWords(c).map(w => O.colors[w] || (w[0].toUpperCase() + w.slice(1))).join(O.colors.and))}`; };
  const link2 = (url, label) => `<a href="${url}" target="_blank" rel="noopener">${esc(label)}</a>`;
  const zoneLink = (a, b) => a.zone ? `<a href="${b}places/zones.html#${a.zone.toLowerCase()}">${esc(a.label)}</a>` : esc(a.label);
  const pedLink = (m, b) => `<a href="${b}characters/${groupOf(m)}.html#${m}"><code>${m}</code></a>`;
  const vehLink = (sp, b) => `<a href="${b}vehicles/catalogue/${CLASS_SLUG[bySpawn[sp].class]}.html#${sp}">${esc(bySpawn[sp].name)}</a>`;
  const sheetLink = (g, b) => `<a href="${b}groups/${g.slug}.html">${esc(shortName(g))}</a>`;
  const GT = O.titles, ST = X.titles;
  const vehGrid = (list, b, dirs) => vgrid(list.map(v => {
    const html = vehicleCard(bySpawn[v.s], t, L, { brands: `${b}vehicles/brands/`, catalogue: `${b}vehicles/catalogue/`, groups: dirs }, { nameHref: `${b}vehicles/catalogue/${CLASS_SLUG[bySpawn[v.s].class]}.html#${v.s}` });
    return v.note ? html.replace(/<\/dl>/, `<div class="vnote"><dt>${X.l.note}</dt><dd><span class="vval">${esc(v.note)}</span></dd></div></dl>`) : html;
  }));

  // ---------- section page and the three categories ----------
  const nGroupsOrJobs = { gangs: GANGS.length, factions: FACTIONS.length + PRIVATE.length, jobs: jobs.game.length + jobs.ideas.length };
  page(lang, 'gta-v/groups/index.md', { title: GT.groups, parent: T.gtav, nav_order: 4.5, has_children: true, has_toc: false, cards: [
    { title: GT.gangs, url: link(lang, '/gta-v/groups/gangs.html'), image: ART('v-gangs'), text: O.cards.gangs, badge: String(nGroupsOrJobs.gangs) },
    { title: GT.factions, url: link(lang, '/gta-v/groups/factions.html'), image: ART('v-factions'), text: O.cards.factions, badge: String(nGroupsOrJobs.factions) },
    { title: GT.jobs, url: link(lang, '/gta-v/groups/jobs.html'), image: ART('v-jobs'), text: O.cards.jobs, badge: String(nGroupsOrJobs.jobs) }] }, `
# ${GT.groups}

${O.cards.groups}.

{% include cards.html items=page.cards %}
`);

  // A group card (list of a sub-category)
  const groupCard = g => {
    const pm = g.peds.find(m => pedImg(m)), vs = g.vehiclesOfficial.find(v => vehImg(v.s)) || g.vehiclesSeen.find(v => vehImg(v.s));
    const media = pm ? picture(pedImg(pm), g.name, t.words.noImage, 'contain', 'person') : vs ? picture(vehImg(vs.s), g.name, t.words.noImage, 'contain') : glyphPicture('users', t.words.noImage);
    const nveh = g.vehiclesOfficial.length + g.vehiclesSeen.length;
    return vcard({ id: g.slug, media, body: `${cardName(g.name, `../${g.slug}.html`)}${subtitle(g.short ? `${g.short} · ${g.type}` : g.type)}<dl class="vfields">${[
      g.color ? row(O.f.colour, colourText(g.color), g.color) : '',
      g.areas.length ? row(O.f.areas, esc(g.areas.slice(0, 3).map(a => a.label).join(', ')), g.areas.map(a => a.label).join(', ')) : '',
      row(O.f.ped, String(g.peds.length)), row(g.kind === 'gang' ? X.l.vehGang : X.l.vehOfficial, String(g.vehiclesOfficial.length)), row(X.l.vehSeen, String(nveh - g.vehiclesOfficial.length)),
    ].join('')}</dl>` });
  };
  const srcLine = `${O.head.src}: [GTA Wiki](https://gta.fandom.com/), [gta-v-data-dumps](https://github.com/DurtyFree/gta-v-data-dumps). ${consulted}`;

  // Category page (cards of sub-categories) and sub-category pages (cards of groups)
  const categories = [
    { slug: 'gangs', title: GT.gangs, intro: O.intro.gangs, defs: GANG_CATS, list: GANGS, order: 1, noteKey: 'gangs' },
    { slug: 'factions', title: GT.factions, intro: O.intro.factions, defs: FACTION_CATS, list: [...FACTIONS, ...PRIVATE], order: 2 },
  ];
  for (const c of categories) {
    const subs = c.defs.map(([slug, key, cat]) => ({ slug, key, cat, items: c.list.filter(g => g.category === cat) })).filter(x => x.items.length);
    for (const g of c.list) if (!subs.some(x => x.cat === g.category)) throw new Error(`groups: ${g.slug} has no sub-category`);
    page(lang, `gta-v/groups/${c.slug}.md`, { title: c.title, parent: GT.groups, grand_parent: T.gtav, nav_order: c.order, has_toc: false,
      cards: subs.map(x => ({ title: ST[x.key], url: link(lang, `/gta-v/groups/${c.slug}/${x.slug}.html`), ...repImage(x.slug), badge: String(x.items.length) })) }, `
# ${c.title}

${c.intro}${note}

{% include cards.html items=page.cards %}
`);
    for (const x of subs) {
      const extra = x.cat === 'police' && otherLaw.length ? `\n## ${X.l.otherLaw}\n\n${X.l.otherLawText}\n\n${vehGrid(otherLaw.map(v => ({ s: v.s, note: v.reason })), '../../', '../')}\n` : '';
      page(lang, `gta-v/groups/${c.slug}/${x.slug}.md`, { title: ST[x.key], parent: c.title, grand_parent: GT.groups, nav_exclude: true, has_toc: false }, `
# ${ST[x.key]}

${vgrid(x.items.map(groupCard))}
${extra}
${srcLine}
`);
    }
  }

  // ---------- one sheet per group ----------
  const pedTitle = (m, p) => { if (!p.name) return m; const twin = Object.values(pedByModel).some(o => o !== p && o.name === p.name); return twin ? `${p.name} (${/_f_/.test(m) ? X.l.female : /_m_/.test(m) ? X.l.male : m})` : p.name; };
  const pedCard = m => {
    const p = pedByModel[m];
    return vcard({ media: picture(pedImg(m), p.name || m, t.words.noImage, '', 'person'),
      body: `${cardName(pedTitle(m, p), `${base}characters/${groupOf(m)}.html#${m}`)}${p.name ? subtitle(m) : ''}<dl class="vfields">${codeRow('Model', m, L)}${codeRow('Hash', String(p.hash), L)}${row(C.type, `<code>${esc(p.type)}</code>`, p.type)}</dl>` });
  };
  const listOf = (names, empty) => names.length ? names.map(n => { const g = ALIAS[n.toLowerCase()]; return g ? sheetLink(g, base) : esc(n); }).join(', ') : empty;
  const hasJob = g => jobs.ideas.filter(i => i.group === g.slug);
  groups.forEach((g, i) => {
    const catDefs = g.kind === 'gang' ? GANG_CATS : FACTION_CATS, def = catDefs.find(d => d[2] === g.category);
    const top = g.kind === 'gang' ? GT.gangs : GT.factions;
    const areas = g.areas.length ? g.areas.map(a => zoneLink(a, base)).join(', ') : '';
    const facts = [[O.f.type, esc(g.type)], g.color ? [O.f.colour, colourText(g.color)] : null, [O.f.games, esc(g.games)], areas ? [O.f.areas, areas] : null,
      [O.f.rel, g.relationshipGroups.length ? g.relationshipGroups.map(r => `<code>${esc(r)}</code>`).join(', ') : '—'],
      hasJob(g).length ? [O.c.job, hasJob(g).map(j => `<a href="jobs/${j.id}.html">${esc(j.name)}</a>`).join(', ')] : null].filter(Boolean);
    const st = g.stations.length ? `\n## ${O.head.st}\n\n| ${O.c.name} | ${O.c.where} |\n|---|---|\n${g.stations.map(x => `| ${esc(x.name)} | ${esc(x.where)} |`).join('\n')}\n` : '';
    const ints = g.interiors.map(n => interiors.find(x => x.name === n)).filter(Boolean);
    const intHtml = ints.length ? `\n## ${O.head.int}\n\n| ${O.c.model} | ${O.c.position} |\n|---|---|\n${ints.map(x => `| <code>${x.name}</code> | ${x.positions.map(p => `<code>${p.join(', ')}</code>`).join('<br>')} |`).join('\n')}\n` : '';
    const rel = g.kind === 'gang' ? `\n## ${O.head.en}\n\n${listOf(g.enemies, O.w.none)}\n\n## ${O.head.al}\n\n${listOf(g.allies, O.w.none)}\n` : '';
    const reason = (groupsFile.vehicleReasons || {})[g.slug];
    const officialBlock = g.vehiclesOfficial.length ? vehGrid(g.vehiclesOfficial, base, '') : `${X.l.noOfficial}${reason ? `\n\n*${esc(reason)}*` : ''}`;
    const seenBlock = g.vehiclesSeen.length ? `\n### ${g.kind === 'gang' ? X.l.vehMission : X.l.vehSeen}\n\n${vehGrid(g.vehiclesSeen, base, '')}` : '';
    page(lang, `gta-v/groups/${g.slug}.md`, { title: g.name, parent: ST[def[1]], grand_parent: top, nav_order: i + 1, nav_exclude: true }, `
# ${g.name}

${g.summary}

<dl class="dd-facts">
${facts.map(([k, v]) => row(k, v)).join('\n')}
</dl>

${O.notes.rel}

## ${O.f.ped}

${g.peds.length ? vgrid(g.peds.map(pedCard)) : O.w.noPed}

## ${O.head.veh}

### ${g.kind === 'gang' ? X.l.vehGang : X.l.vehOfficial}

${officialBlock}
${seenBlock}
${st}${intHtml}${rel}
## ${O.head.src}

${g.sources.map(x => `- ${link2(x.url, x.label)}`).join('\n')}
- ${esc(groupsFile.vehiclesNote)}

${consulted}${note}
`);
  });

  // ---------- jobs ----------
  const ideasByName = { qbcore: {}, qbox: {} };
  for (const i of jobs.ideas) for (const k of ['qbcore', 'qbox']) if (i[k]) for (const n of i[k].split(', ')) ideasByName[k][n] = i;
  const fwJobs = (i, key) => (i[key] ? i[key].split(', ') : []).map(n => jobs.frameworks[key].jobs.find(j => j.name === n)).filter(Boolean);
  const domainOf = id => DOMAINS.find(d => d[2] === id);
  const gameJob = j => ({ slug: j.slug, name: j.name, vehicles: j.vehicles, peds: j.peds, kind: j.category, summary: j.summary, place: j.place, source: j.source });
  const jobPic = j => {
    const v = j.vehicles.find(vehImg), p = j.peds.find(pedImg);
    return v ? picture(vehImg(v), j.name, t.words.noImage, 'contain') : p ? picture(pedImg(p), j.name, t.words.noImage, 'contain', 'person') : glyphPicture('tool', t.words.noImage);
  };
  const jobCard = (j, summary) => vcard({ id: j.slug, media: jobPic(j), body: `${cardName(j.name, `${j.slug}.html`)}<p class="vdesc">${esc(summary)}</p><dl class="vfields">${[
    j.place ? row(O.f.place, esc(j.place), j.place) : '', j.vehicles.length ? row(O.f.veh, String(j.vehicles.length)) : '', j.peds.length ? row(O.f.ped, String(j.peds.length)) : ''].join('')}</dl>` });
  const jobParents = j => j.kind === 'story' ? [ST.story, GT.jobs] : j.kind === 'online' ? [ST.online, GT.jobs] : [ST[domainOf(j.domain)[1]], ST.roleplay];
  const modeText = j => j.kind === 'story' ? X.l.modeStory : j.kind === 'online' ? X.l.modeOnline : X.l.modeIdea;

  const jobItems = [
    ...jobs.game.map(g => ({ ...gameJob(g), game: true, idea: g.idea })),
    ...jobs.ideas.map(i => ({ slug: i.id, name: i.name, vehicles: i.vehicles, peds: i.peds, kind: 'idea', domain: i.domain, summary: i.summary, idea: i, group: i.group, games: i.games, activities: i.activities })),
  ];
  const bySlugJob = Object.fromEntries(jobItems.map(j => [j.slug, j]));
  jobItems.forEach((j, n) => {
    const [parent, grand] = jobParents(j);
    const fwRows = j.kind === 'idea' ? ['esx', 'qbcore', 'qbox'].map(k => {
      const names = k === 'esx' ? (j.idea.esx ? [{ name: j.idea.esx, label: 'Unemployed', grades: jobs.frameworks.esx.jobs[0].grades }] : []) : fwJobs(j.idea, k);
      const fw = jobs.frameworks[k];
      if (!names.length) return `| ${fw.name} | — | ${k === 'esx' ? X.l.esxNone : '—'} | |`;
      return names.map(x => `| ${fw.name} | <code>${x.name}</code>${x.type ? ` <code>${x.type}</code>` : ''} | ${esc(x.label)} | ${esc(x.grades.join(', '))} |`).join('\n');
    }).join('\n') : '';
    const related = [];
    if (j.kind === 'idea') for (const sl of j.games || []) related.push(`<a href="${sl}.html">${esc(bySlugJob[sl].name)}</a> (${modeText(bySlugJob[sl])})`);
    if (j.game && j.idea) related.push(`<a href="${j.idea}.html">${esc(bySlugJob[j.idea].name)}</a> (${X.l.modeIdea})`);
    const grp = j.group ? bySlug[j.group] : null;
    const facts = [[X.l.mode, esc(modeText(j))], j.domain ? [X.l.domain, `<a href="roleplay/${domainOf(j.domain)[0]}.html">${esc(ST[domainOf(j.domain)[1]])}</a>`] : null, j.place ? [O.f.place, esc(j.place)] : null,
      grp ? [X.l.linked, `<a href="../${grp.slug}.html">${esc(shortName(grp))}</a>`] : null].filter(Boolean);
    page(lang, `gta-v/groups/jobs/${j.slug}.md`, { title: j.name, parent, grand_parent: grand, nav_order: n + 1, nav_exclude: true }, `
# ${j.name}

${j.summary}

<dl class="dd-facts">
${facts.map(([k, v]) => row(k, v)).join('\n')}
</dl>
${j.kind === 'idea' ? `\n${X.l.ideaNote}\n\n## ${X.l.names}\n\n| ${X.l.framework} | ${O.c.job} | ${O.c.label} | ${O.c.grades} |\n|---|---|---|---|\n${fwRows}\n` : ''}${j.vehicles.length ? `\n## ${O.head.veh}\n\n${vehGrid(j.vehicles.map(sp => ({ s: sp })), '../../', '../../groups/')}\n` : ''}${j.peds.length ? `\n## ${O.f.ped}\n\n${vgrid(j.peds.map(m => pedCard(m).replace(/\.\.\/characters\//g, '../../characters/')))}\n` : ''}${j.activities ? `\n## ${X.l.activities}\n\n${j.activities.map(a => `- ${esc(a)}`).join('\n')}\n` : ''}${related.length ? `\n## ${X.l.related}\n\n${related.map(r => `- ${r}`).join('\n')}\n` : ''}
## ${O.head.src}

${j.game ? `- ${link2(j.source.url, j.source.label)}` : `- ${jobs.note}`}

${consulted}${note}
`);
  });

  // job lists: story, online, roleplay (domains), domain pages, frameworks reference
  const listJobs = (kind) => jobItems.filter(j => j.kind === kind);
  const jobsCards = [
    { slug: 'story-mode', key: 'story', n: listJobs('story').length }, { slug: 'gta-online', key: 'online', n: listJobs('online').length },
    { slug: 'roleplay', key: 'roleplay', n: listJobs('idea').length }, { slug: 'frameworks', key: 'frameworks', n: 3 },
  ];
  page(lang, 'gta-v/groups/jobs.md', { title: GT.jobs, parent: GT.groups, grand_parent: T.gtav, nav_order: 3, has_toc: false,
    cards: jobsCards.map(c => ({ title: ST[c.key], url: link(lang, `/gta-v/groups/jobs/${c.slug}.html`), ...(c.slug === 'roleplay' || c.slug === 'frameworks' ? { image: ART('v-jobs') } : repImage(c.slug)), badge: String(c.n) })) }, `
# ${GT.jobs}

${O.intro.jobs}${note}

{% include cards.html items=page.cards %}
`);
  const jobListPage = (slug, key, items) => page(lang, `gta-v/groups/jobs/${slug}.md`, { title: ST[key], parent: GT.jobs, grand_parent: GT.groups, nav_exclude: true, has_toc: false }, `
# ${ST[key]}

${vgrid(items.map(j => jobCard(j, j.summary)))}

${consulted}${note}
`);
  jobListPage('story-mode', 'story', listJobs('story'));
  jobListPage('gta-online', 'online', listJobs('online'));
  const workers = peds.filter(p => /^s_/.test(p.model) && p.name).sort((a, b) => a.name.localeCompare(b.name) || a.model.localeCompare(b.model));
  page(lang, 'gta-v/groups/jobs/roleplay.md', { title: ST.roleplay, parent: GT.jobs, grand_parent: GT.groups, nav_exclude: true, has_toc: false,
    cards: DOMAINS.map(([slug, key, id]) => ({ title: ST[key], url: link(lang, `/gta-v/groups/jobs/roleplay/${slug}.html`), ...repImage(slug), badge: String(jobs.ideas.filter(i => i.domain === id).length) })) }, `
# ${ST.roleplay}

${X.l.ideaList}${note}

{% include cards.html items=page.cards %}

## ${O.head.workers}

| ${O.c.model} | ${O.c.name} |
|---|---|
${workers.map(p => `| ${pedLink(p.model, '../../')} | ${esc(p.name)} |`).join('\n')}
`);
  for (const [slug, key, id] of DOMAINS) {
    page(lang, `gta-v/groups/jobs/roleplay/${slug}.md`, { title: ST[key], parent: ST.roleplay, grand_parent: GT.jobs, nav_exclude: true, has_toc: false }, `
# ${ST[key]}

${vgrid(jobItems.filter(j => j.domain === id).map(j => jobCard(j, j.summary)).map(h => h.replace(/href="([a-z-]+)\.html/g, 'href="../$1.html')))}

${consulted}${note}
`);
  }
  // reference table of the frameworks (links to the job pages)
  const fwBlock = ([key, f]) => {
    const links = ({ esx: ['[core]/es_extended/es_extended.sql'], qbcore: ['shared/jobs.lua', 'shared/gangs.lua'], qbox: ['shared/jobs.lua', 'shared/gangs.lua'] })[key].map(p => link2(`https://github.com/${f.repo}/blob/${f.commit}/${encodeURI(p)}`, p.split('/').pop())).join(', ');
    const jobRows = f.jobs.map(j => { const i = key === 'esx' ? jobs.ideas.find(x => x.esx === j.name) : ideasByName[key][j.name]; return `| ${i ? `<a href="${i.id}.html"><code>${j.name}</code></a>` : `<code>${j.name}</code>`} | ${esc(j.label)}${j.type ? ` <code>${j.type}</code>` : ''} | ${esc(j.grades.join(', '))} |`; }).join('\n');
    const gangRows = f.gangs.length ? `\n\n**${O.c.gangs}:** ${f.gangs.map(g => `<code>${g.name}</code> (${esc(g.label)})`).join(', ')}. ${esc(f.gangs[0].grades.join(', '))}.` : '';
    return `## ${f.name}\n\n${link2(`https://github.com/${f.repo}/tree/${f.commit}`, `${f.repo} @ ${f.commit}`)} (${f.date}): ${links}\n\n${f.note ? esc(f.note) + '\n\n' : ''}| ${O.c.job} | ${O.c.label} | ${O.c.grades} |\n|---|---|---|\n${jobRows}${gangRows}\n`;
  };
  page(lang, 'gta-v/groups/jobs/frameworks.md', { title: ST.frameworks, parent: GT.jobs, grand_parent: GT.groups, nav_exclude: true, has_toc: false }, `
# ${ST.frameworks}

${O.head.frameworks}${note}

${Object.entries(jobs.frameworks).map(fwBlock).join('\n')}
${consulted}
`);
};

// ---------- GTA VI: gangs, factions and jobs (official pages only) ----------
const VI_SECTIONS = [['groups', 'gangs', 'users', 'vi-gangs'], ['services', 'factions', 'flag', 'vi-factions'], ['jobs', 'jobs', 'tool', 'vi-jobs']];
module.exports.buildViGroups = function buildViGroups(lang, s, TITLE) {
  const { t } = s;
  const O = ORGS[lang] || ORGS.en, X = SUB[lang] || SUB.en;
  const note = lang === 'en' ? '' : `\n\n<small>${esc((FX[lang] || FX.en).englishNote)}</small>`;
  const consulted = sourcesLine(t, '2026-12-17');
  const L2 = O.titles.groups;
  const link2 = (url, label) => `<a href="${url}" target="_blank" rel="noopener">${esc(label)}</a>`;
  const entryCard = (it, glyph) => vcard({ id: it.id, media: glyphPicture(glyph, t.words.noImage), body: `${cardName(it.name, `${it.id}.html`)}<p class="vdesc">${esc(it.text.split('. ')[0])}.</p><dl class="vfields">${[
    (it.kind ? row(X.l.kind, esc(it.kind), it.kind) : ''), it.place ? row(O.f.place, esc(it.place), it.place) : ''].join('')}</dl>` });
  // category page of the section: three cards, the "left out" list; old anchors of the one-page version stay valid
  const left = VI_DATA.left_out.map(x => `- ${x}`).join('\n');
  page(lang, 'gta-vi/groups.md', { title: L2, parent: TITLE, nav_order: 4, has_children: true, has_toc: false,
    cards: VI_SECTIONS.map(([sec, key, , art]) => ({ title: O.titles[key], url: link(lang, `/gta-vi/groups/${key}.html`), image: ART(art), badge: String(VI_DATA.sections.find(x => x.id === sec).items.length) })) }, `
# ${L2}

<span id="groups-and-crime"></span><span id="law-enforcement-and-services-seen"></span><span id="jobs-businesses-and-activities-shown"></span>
${VI_DATA.intro}${note}

{% include cards.html items=page.cards %}

## Left out on purpose

${left}${note}

${consulted}
`);
  VI_SECTIONS.forEach(([sec, key, glyph], idx) => {
    const items = VI_DATA.sections.find(x => x.id === sec).items;
    page(lang, `gta-vi/groups/${key}.md`, { title: O.titles[key], parent: L2, grand_parent: TITLE, nav_order: idx + 1, has_toc: false }, `
# ${O.titles[key]}

${VI_DATA.heads[sec]}${note}

${vgrid(items.map(it => entryCard(it, glyph)))}

${consulted}
`);
    for (const it of items) {
      // Optional fields: a field that is absent is not shown. sources: [{ label, url }]; confidence: official | confirmed | single | unverified;
      // spoiler: true folds the text under a warning; vehicle (anchor in the GTA VI watercraft catalogue) and characters link to our pages.
      const sources = it.sources || [];
      const chars = it.characters ? it.characters.join(', ') : null;
      const conf = it.confidence ? X.l[{ official: 'confOfficial', confirmed: 'confConfirmed', single: 'confSingle', unverified: 'confUnverified' }[it.confidence]] : null;
      const facts = [[X.l.kind, esc(it.kind || '')], conf ? [X.l.confidence, esc(conf)] : null, it.place ? [O.f.place, esc(it.place)] : null, chars ? [X.l.chars, `<a href="../characters.html">${esc(chars)}</a>`] : null].filter(x => x && x[1]);
      const text = it.spoiler ? `<details class="dd-spoiler"><summary>${esc(X.l.spoiler)}</summary>\n\n${it.text}\n\n</details>` : it.text;
      page(lang, `gta-vi/groups/${it.id}.md`, { title: it.name, parent: O.titles[key], grand_parent: L2, nav_exclude: true }, `
# ${it.name}

${text}

<dl class="dd-facts">
${facts.map(([k, v]) => row(k, v)).join('\n')}
</dl>
${it.vehicle ? `\n- <a href="../vehicles/catalogue/watercraft.html#${it.vehicle}">${esc(it.vehicleName || it.vehicle)}</a>\n` : ''}
## ${O.head.src}

${sources.map(x => `- ${link2(x.url, x.label)}`).join('\n')}

${consulted}${note}
`);
    }
  });
};
