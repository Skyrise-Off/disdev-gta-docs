// GTA VI: Missions (by chapter) and Weapons (by category). Facts: data/gta-vi-story.json, written from the research notes
// (docs/recherche/gta6: KeenGamer, Dork, GameLeap, shipmindlabs/gta6-companion). Texts of the facts are English; titles and labels are translated.
const fs = require('fs'), path = require('path');
const { ROOT, ART, esc } = require('../lib/data.js');
// Card picture of a chapter or a weapon category: its own picture when the file exists (docs/GTA-VI-IMAGES.md), else the shared one.
const ownArt = (name, fallback) => ART(fs.existsSync(path.join(ROOT, 'assets', 'images', 'cards', `${name}.webp`)) ? name : fallback);
const { row, vcard, vgrid, glyphPicture, cardName } = require('../lib/html.js');
const { page, link, sourcesLine } = require('../lib/writer.js');
const { scope, keyOf, englishNote } = require('../lib/tr.js');
const SUB = require('../i18n/orgs-sub.js');
const ST = require('../i18n/gta-vi-story.js');
const DATA = require('../data/gta-vi-story.json');
const DEV = require('../data/gta-vi-dev.json');
const MORE = require('../data/gta-vi-more.json');

const CAT_KEY = { pistol: 'c_pistol', revolver: 'c_revolver', 'submachine gun': 'c_smg', shotgun: 'c_shotgun', 'assault rifle': 'c_ar', 'tactical rifle': 'c_tactical', 'small game rifle': 'c_small', 'sniper rifle': 'c_sniper', 'machine gun': 'c_mg', launcher: 'c_launcher', melee: 'c_melee', explosive: 'c_explosive' };
const CAT_SLUG = { pistol: 'pistols', revolver: 'revolvers', 'submachine gun': 'submachine-guns', shotgun: 'shotguns', 'assault rifle': 'assault-rifles', 'tactical rifle': 'tactical-rifles', 'small game rifle': 'small-game-rifles', 'sniper rifle': 'sniper-rifles', 'machine gun': 'machine-guns', launcher: 'launchers', melee: 'melee', explosive: 'explosives' };
const CONF = { two_sources: 'confConfirmed', one_source: 'confSingle', official: 'confOfficial' };

// "AN (also a hunting store)" -> code AN + rest. The rest is kept as the source wrote it (English note).
function obtainText(o, Y, D) {
  const m = o.match(/^(EAN|AN-unlock|AN|HUNT|ACT|WORLD|ULT|NA)\b\s*(.*)$/);
  if (!m) return esc(o);
  const label = { AN: 'Ammu-Nation', EAN: Y.eammu, 'AN-unlock': Y.unlock, HUNT: Y.hunt, ACT: Y.act, WORLD: Y.world, ULT: Y.ult, NA: Y.na }[m[1]];
  const rest = m[2] ? D(`gta-vi-weapons.obtain.${keyOf(m[2])}`, m[2], 'detail after the place where the weapon is bought; HUNT = hunting store, keep the code') : '';
  return esc(label) + (rest ? ` <small>${esc(rest)}</small>` : '');
}

module.exports.buildViStory = function buildViStory(lang, s, TITLE) {
  const { t } = s;
  const Y = ST[lang] || ST.en, X = SUB[lang] || SUB.en;
  let D = scope(lang);
  const newPage = () => { D = scope(lang); };
  const note = () => englishNote(lang, D.missing);
  const consulted = sourcesLine(t, '2026-12-17');
  const ext = (url, label) => `<a href="${url}" target="_blank" rel="noopener">${esc(label)}</a>`;
  const srcList = ids => ids.map(id => `- ${ext(DATA.sources[id].url, DATA.sources[id].label)}`).join('\n');
  const conf = c => esc(X.l[CONF[c]] || '');

  // ----- Missions: category page of chapters, one page per chapter (a table, summaries folded)
  const chPages = DATA.chapters.map(c => ({ ...c, slug: `chapter-${c.n}` }));
  newPage();
  const missionsIntro = D('gta-vi-missions.intro', DATA.missionsIntro);
  page(lang, 'gta-vi/missions.md', { title: Y.missions, parent: TITLE, nav_order: 5, has_children: true, has_toc: false,
    cards: chPages.map(c => ({ title: `${Y.chapter} ${c.n}: ${c.name}`, url: link(lang, `/gta-vi/missions/${c.slug}.html`), image: ownArt(`vi-chapter-${c.n}`, 'vi-missions'), badge: String(c.missions.length) })) }, `
# ${Y.missions}

${missionsIntro}

{% include cards.html items=page.cards %}

${consulted}${note()}
`);
  chPages.forEach(c => {
    newPage();
    const M = (m, field, hint) => D(`gta-vi-missions.m${c.n}-${m.order}.${field}`, m[field], hint);
    const who = m => (m.character === 'both' ? Y.both : M(m, 'character', 'who plays the mission; character names stay as in the game'));
    const rows = c.missions.map(m => `<section class="dd-mission"><p><strong>${m.order}. ${esc(m.name)}</strong></p><dl class="dd-facts">${[[Y.character, m.character && esc(who(m))], [Y.giver, m.giver && esc(M(m, 'giver', 'who gives the mission; character names stay as in the game'))], [Y.place, m.location && esc(M(m, 'location', 'where the mission takes place; place names stay as in the game'))], [X.l.confidence, conf(m.confidence)]].filter(r => r[1]).map(([k, v]) => row(k, v)).join('')}</dl><details class="dd-spoiler"><summary>${esc(Y.summary)}</summary>${esc(M(m, 'summary', 'summary of the mission (spoiler)'))}</details></section>`).join('\n\n');
    const region = D(`gta-vi-missions.chapter-${c.n}.region`, c.region, 'region of the chapter; place names stay as in the game');
    page(lang, `gta-vi/missions/${c.slug}.md`, { title: `${Y.chapter} ${c.n}: ${c.name}`, parent: Y.missions, grand_parent: TITLE, nav_order: c.n, has_toc: false }, `
# ${Y.chapter} ${c.n}: ${esc(c.name)}

${esc(region)}.

${rows}

## ${t.words.sources || 'Sources'}

${srcList(DATA.missionSources)}

${consulted}${note()}
`);
  });

  // ----- Weapons: category page, one page per category (a table)
  const cats = DATA.weaponCategories.map(c => ({ ...c, slug: CAT_SLUG[c.key], title: Y[CAT_KEY[c.key]] }));
  newPage();
  const weaponsIntro = D('gta-vi-weapons.intro', DATA.weaponsIntro);
  page(lang, 'gta-vi/weapons.md', { title: Y.weapons, parent: TITLE, nav_order: 6, has_children: true, has_toc: false,
    cards: cats.map(c => ({ title: c.title, url: link(lang, `/gta-vi/weapons/${c.slug}.html`), image: ownArt(`vi-weapons-${c.slug}`, 'vi-gameplay'), badge: String(c.weapons.length) })) }, `
# ${Y.weapons}

${weaponsIntro}

${Y.unique}

{% include cards.html items=page.cards %}

${consulted}${note()}
`);
  cats.forEach((c, i) => { newPage(); const rows = c.weapons.map(w => `| **${esc(w.name)}**${w.manufacturer ? `<br><small>${Y.maker}: ${esc(w.manufacturer)}</small>` : ''} | ${obtainText(w.obtain, Y, D)} | ${conf(w.confidence)} |`).join('\n'); page(lang, `gta-vi/weapons/${c.slug}.md`, { title: c.title, parent: Y.weapons, grand_parent: TITLE, nav_order: i + 1, has_toc: false }, `
# ${c.title}

| ${Y.weapon} | ${Y.obtain} | ${X.l.confidence} |
|---|---|---|
${rows}

## ${t.words.sources || 'Sources'}

${srcList(DATA.weaponSources)}

${consulted}${note()}
`); });
};
module.exports.buildViDev = function buildViDev(lang, s, TITLE) {
  const { t } = s;
  const Y = ST[lang] || ST.en, X = SUB[lang] || SUB.en;
  const D = scope(lang);
  const ext = (url, label) => `<a href="${url}" target="_blank" rel="noopener">${esc(label)}</a>`;
  const intro = D('gta-vi-dev.intro', DEV.intro);
  const items = DEV.items.map(i => ({ ...i, name: D(`gta-vi-dev.${i.id}.name`, i.name, 'heading of a fact for developers'), text: D(`gta-vi-dev.${i.id}.text`, i.text) }));
  page(lang, 'gta-vi/developers.md', { title: Y.dev, parent: TITLE, nav_order: 7 }, `
# ${Y.dev}

${intro}

${items.map(i => `## ${i.name}\n\n${i.text}\n\n**${X.l.confidence}:** ${esc(X.l[{ official: 'confOfficial', confirmed: 'confConfirmed', single: 'confSingle' }[i.confidence]])}\n\n${i.sources.map(id => `- ${ext(DEV.sources[id].url, DEV.sources[id].label)}`).join('\n')}\n`).join('\n')}
${sourcesLine(t, '2026-12-17')}${englishNote(lang, D.missing)}
`);
};
// Appended to the Locations and Gameplay pages. Texts in the page's language through D (a scope of lib/tr.js, keys gta-vi-more.*).
// Group: [key, English heading, items]; an item is keyed by its English name.
const moreBlock = (D, key, heading, intro, groups) => {
  const ext = (url, label) => `<a href="${url}" target="_blank" rel="noopener">${esc(label)}</a>`;
  const used = new Set();
  const unofficial = D('gta-vi-more.unofficial-name', 'unofficial name', 'marks a district name that comes from the community, not from Rockstar');
  const body = groups.map(([g, title, items]) => items.length ? `### ${D(`gta-vi-more.${g}.heading`, title, 'heading of a list')}\n\n${items.map(i => {
    i.sources.forEach(s => used.add(s));
    const k = `gta-vi-more.${g}.${keyOf(i.name)}`;
    return `- **${esc(D(`${k}.name`, i.name, 'name of a place or activity; official names stay as in the game'))}**: ${esc(D(`${k}.text`, i.text))}${i.unofficial ? ` (${unofficial})` : ''}`;
  }).join('\n')}\n` : '').join('\n');
  return `\n## ${D(`gta-vi-more.${key}.heading`, heading, 'heading of a section')}\n\n${D(`gta-vi-more.${key}.intro`, intro)}\n\n${body}\n${[...used].map(id => `- ${ext(MORE.sources[id].url, MORE.sources[id].label)}`).join('\n')}\n`;
};
module.exports.placesBlock = D => moreBlock(D, 'places', 'More places', 'Counties, towns, districts and buildings from the wiki gta.wiki and guides. Only entries confirmed by two sources or shown by Rockstar are kept; district names marked "unofficial name" come from the community, not from Rockstar.', [
  ['counties', 'Counties', MORE.places.counties], ['towns', 'Towns and areas', MORE.places.towns], ['districts', 'Vice City districts', MORE.places.districts.map(d => ({ ...d, unofficial: !d.official }))], ['buildings', 'Notable places', MORE.places.buildings]]);
module.exports.playBlock = D => moreBlock(D, 'play', 'Activities and systems', 'Only facts confirmed by two sources or shown by Rockstar. Facts that rest on one source (most heists and strangers, the heat icons, the criminal profile) are left out for now.', [
  ['heists', 'Heists and robberies', MORE.play.heists], ['strangers', 'Strangers and freaks', MORE.play.strangers], ['side', 'Side activities', MORE.play.side], ['illegal', 'Illegal operations', MORE.play.illegal], ['systems', 'Game systems', MORE.play.systems]]);
module.exports.STORY_TITLES = lang => { const Y = ST[lang] || ST.en; return { missions: [Y.missions, Y.missionsCard], weapons: [Y.weapons, Y.weaponsCard], developers: [Y.dev, Y.devCard] }; };
