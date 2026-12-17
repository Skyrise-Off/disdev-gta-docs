// GTA VI: Missions (by chapter) and Weapons (by category). Facts: data/gta-vi-story.json, written from the research notes
// (docs/recherche/gta6: KeenGamer, Dork, GameLeap, shipmindlabs/gta6-companion). Texts of the facts are English; titles and labels are translated.
const { ART, esc } = require('../lib/data.js');
const { row, vcard, vgrid, glyphPicture, cardName } = require('../lib/html.js');
const { page, link, sourcesLine } = require('../lib/writer.js');
const FX = require('../i18n/fivem.js');
const SUB = require('../i18n/orgs-sub.js');
const ST = require('../i18n/gta-vi-story.js');
const DATA = require('../data/gta-vi-story.json');
const DEV = require('../data/gta-vi-dev.json');
const MORE = require('../data/gta-vi-more.json');

const CAT_KEY = { pistol: 'c_pistol', revolver: 'c_revolver', 'submachine gun': 'c_smg', shotgun: 'c_shotgun', 'assault rifle': 'c_ar', 'tactical rifle': 'c_tactical', 'small game rifle': 'c_small', 'sniper rifle': 'c_sniper', 'machine gun': 'c_mg', launcher: 'c_launcher', melee: 'c_melee', explosive: 'c_explosive' };
const CAT_SLUG = { pistol: 'pistols', revolver: 'revolvers', 'submachine gun': 'submachine-guns', shotgun: 'shotguns', 'assault rifle': 'assault-rifles', 'tactical rifle': 'tactical-rifles', 'small game rifle': 'small-game-rifles', 'sniper rifle': 'sniper-rifles', 'machine gun': 'machine-guns', launcher: 'launchers', melee: 'melee', explosive: 'explosives' };
const CONF = { two_sources: 'confConfirmed', one_source: 'confSingle', official: 'confOfficial' };

// "AN (also a hunting store)" -> code AN + rest. The rest is kept as the source wrote it (English note).
function obtainText(o, Y) {
  const m = o.match(/^(EAN|AN-unlock|AN|HUNT|ACT|WORLD|ULT|NA)\b\s*(.*)$/);
  if (!m) return esc(o);
  const label = { AN: 'Ammu-Nation', EAN: Y.eammu, 'AN-unlock': Y.unlock, HUNT: Y.hunt, ACT: Y.act, WORLD: Y.world, ULT: Y.ult, NA: Y.na }[m[1]];
  return esc(label) + (m[2] ? ` <small>${esc(m[2])}</small>` : '');
}

module.exports.buildViStory = function buildViStory(lang, s, TITLE) {
  const { t } = s;
  const Y = ST[lang] || ST.en, X = SUB[lang] || SUB.en;
  const note = lang === 'en' ? '' : `\n\n<small>${esc((FX[lang] || FX.en).englishNote)}</small>`;
  const consulted = sourcesLine(t, '2026-12-17');
  const ext = (url, label) => `<a href="${url}" target="_blank" rel="noopener">${esc(label)}</a>`;
  const srcList = ids => ids.map(id => `- ${ext(DATA.sources[id].url, DATA.sources[id].label)}`).join('\n');
  const conf = c => esc(X.l[CONF[c]] || '');

  // ----- Missions: category page of chapters, one page per chapter (a table, summaries folded)
  const chPages = DATA.chapters.map(c => ({ ...c, slug: `chapter-${c.n}` }));
  page(lang, 'gta-vi/missions.md', { title: Y.missions, parent: TITLE, nav_order: 5, has_children: true, has_toc: false,
    cards: chPages.map(c => ({ title: `${Y.chapter} ${c.n}: ${c.name}`, url: link(lang, `/gta-vi/missions/${c.slug}.html`), image: ART('vi-gameplay'), badge: String(c.missions.length) })) }, `
# ${Y.missions}

${DATA.missionsIntro}${note}

{% include cards.html items=page.cards %}

${consulted}
`);
  chPages.forEach(c => {
    const who = x => (x === 'both' ? Y.both : x);
    const rows = c.missions.map(m => `<section class="dd-mission"><p><strong>${m.order}. ${esc(m.name)}</strong></p><dl class="dd-facts">${[[Y.character, m.character && esc(who(m.character))], [Y.giver, m.giver && esc(m.giver)], [Y.place, m.location && esc(m.location)], [X.l.confidence, conf(m.confidence)]].filter(r => r[1]).map(([k, v]) => row(k, v)).join('')}</dl><details class="dd-spoiler"><summary>${esc(Y.summary)}</summary>${esc(m.summary)}</details></section>`).join('\n\n');
    page(lang, `gta-vi/missions/${c.slug}.md`, { title: `${Y.chapter} ${c.n}: ${c.name}`, parent: Y.missions, grand_parent: TITLE, nav_order: c.n, has_toc: false }, `
# ${Y.chapter} ${c.n}: ${esc(c.name)}

${esc(c.region)}.${note}

${rows}

## ${t.words.sources || 'Sources'}

${srcList(DATA.missionSources)}

${consulted}
`);
  });

  // ----- Weapons: category page, one page per category (a table)
  const cats = DATA.weaponCategories.map(c => ({ ...c, slug: CAT_SLUG[c.key], title: Y[CAT_KEY[c.key]] }));
  page(lang, 'gta-vi/weapons.md', { title: Y.weapons, parent: TITLE, nav_order: 6, has_children: true, has_toc: false,
    cards: cats.map(c => ({ title: c.title, url: link(lang, `/gta-vi/weapons/${c.slug}.html`), image: ART('vi-gameplay'), badge: String(c.weapons.length) })) }, `
# ${Y.weapons}

${DATA.weaponsIntro}${note}

${Y.unique}

{% include cards.html items=page.cards %}

${consulted}
`);
  cats.forEach((c, i) => page(lang, `gta-vi/weapons/${c.slug}.md`, { title: c.title, parent: Y.weapons, grand_parent: TITLE, nav_order: i + 1, has_toc: false }, `
# ${c.title}

| ${Y.weapon} | ${Y.obtain} | ${X.l.confidence} |
|---|---|---|
${c.weapons.map(w => `| **${esc(w.name)}**${w.manufacturer ? `<br><small>${Y.maker}: ${esc(w.manufacturer)}</small>` : ''} | ${obtainText(w.obtain, Y)} | ${conf(w.confidence)} |`).join('\n')}

## ${t.words.sources || 'Sources'}

${srcList(DATA.weaponSources)}

${consulted}${note}
`));
};
module.exports.buildViDev = function buildViDev(lang, s, TITLE) {
  const { t } = s;
  const Y = ST[lang] || ST.en, X = SUB[lang] || SUB.en;
  const note = lang === 'en' ? '' : `\n\n<small>${esc((FX[lang] || FX.en).englishNote)}</small>`;
  const ext = (url, label) => `<a href="${url}" target="_blank" rel="noopener">${esc(label)}</a>`;
  page(lang, 'gta-vi/developers.md', { title: Y.dev, parent: TITLE, nav_order: 7 }, `
# ${Y.dev}

${DEV.intro}${note}

${DEV.items.map(i => `## ${i.name}\n\n${i.text}\n\n**${X.l.confidence}:** ${esc(X.l[{ official: 'confOfficial', confirmed: 'confConfirmed', single: 'confSingle' }[i.confidence]])}\n\n${i.sources.map(id => `- ${ext(DEV.sources[id].url, DEV.sources[id].label)}`).join('\n')}\n`).join('\n')}
${sourcesLine(t, '2026-12-17')}
`);
};
// Appended to the Locations and Gameplay pages (English text, like the other long texts; the English note is added by the page).
const moreBlock = (heading, intro, groups) => {
  const ext = (url, label) => `<a href="${url}" target="_blank" rel="noopener">${esc(label)}</a>`;
  const used = new Set();
  const body = groups.map(([title, items]) => items.length ? `### ${title}\n\n${items.map(i => { i.sources.forEach(s => used.add(s)); return `- **${esc(i.name)}**: ${esc(i.text)}${i.unofficial ? ' (unofficial name)' : ''}`; }).join('\n')}\n` : '').join('\n');
  return `\n## ${heading}\n\n${intro}\n\n${body}\n${[...used].map(id => `- ${ext(MORE.sources[id].url, MORE.sources[id].label)}`).join('\n')}\n`;
};
module.exports.placesBlock = () => moreBlock('More places', 'Counties, towns, districts and buildings from the wiki gta.wiki and guides. Only entries confirmed by two sources or shown by Rockstar are kept; district names marked "unofficial name" come from the community, not from Rockstar.', [
  ['Counties', MORE.places.counties], ['Towns and areas', MORE.places.towns], ['Vice City districts', MORE.places.districts.map(d => ({ ...d, unofficial: !d.official }))], ['Notable places', MORE.places.buildings]]);
module.exports.playBlock = () => moreBlock('Activities and systems', 'Only facts confirmed by two sources or shown by Rockstar. Facts that rest on one source (most heists and strangers, the heat icons, the criminal profile) are left out for now.', [
  ['Heists and robberies', MORE.play.heists], ['Strangers and freaks', MORE.play.strangers], ['Side activities', MORE.play.side], ['Illegal operations', MORE.play.illegal], ['Game systems', MORE.play.systems]]);
module.exports.STORY_TITLES = lang => { const Y = ST[lang] || ST.en; return { missions: [Y.missions, Y.missionsCard], weapons: [Y.weapons, Y.weaponsCard], developers: [Y.dev, Y.devCard] }; };
